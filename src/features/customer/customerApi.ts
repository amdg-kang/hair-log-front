/**
 * 고객 화면의 API 함수를 제공한다. 약제 배합, 상담 메모, 다른 고객의 예약은 돌려주지 않는다.
 */
import type { ApiResponseType } from "@/api/axios";
import type {
  HairLogType,
  NextReservationType,
  StartTmFilterType,
  StartTmType,
} from "@/features/customer/customerType";
import { getConsult } from "@/features/salon/consult/consultApi";
import {
  getRevisitDt,
  getStyleText,
} from "@/features/salon/consult/consultUtil";
import {
  addReservation,
  getReservationList,
} from "@/features/salon/reservation/reservationApi";
import type { ReservationType } from "@/features/salon/reservation/reservationType";
import { getStartTmList } from "@/features/salon/reservation/reservationUtil";
import { DESIGNER } from "@/temp/data/designer";
import { RESERVATION_LIST } from "@/temp/data/reservation";
import { STORE } from "@/temp/data/store";
import { toTempResponse } from "@/temp/tempUtil";
import { today } from "@/utils/dateUtil";

/** 목업에서 다시 방문하기를 권하는 기간(일)마다 권하는 시술 코드 */
const TEMP_REVISIT_SERVICE_CD: Record<number, string> = {
  28: "LAYERED_CUT",
  42: "ROOT_COLOR",
  90: "VOLUME_MAGIC",
};

/**
 * 고객의 헤어 기록을 조회한다.
 *
 * @param reservationNo 기록을 볼 예약 번호
 * @returns 공통 응답. `data`는 헤어 기록. 예약이 없거나 취소됐으면 빈 객체
 */
export async function getHairLog(
  reservationNo: number,
): Promise<ApiResponseType<HairLogType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  const { data: consult } = await getConsult(reservationNo);

  // 예약이 없거나 그 사이 취소됨
  if (consult.reservationNo === undefined) return toTempResponse({});

  const { revisitDay = 0 } = consult;
  const revisitDt = getRevisitDt(consult);

  return toTempResponse({
    reservationNo,
    customerNm: consult.customerNm,
    reservationDt: consult.reservationDt,
    styleNm: getStyleText(consult),
    dryMemo: consult.dryMemo,
    essenceMemo: consult.essenceMemo,
    shampooMemo: consult.shampooMemo,
    designerNm: DESIGNER.designerNm,
    storeNm: STORE.storeNm,
    closedDtList: STORE.closedDtList,
    revisitDay,

    // 오래된 기록이면 권하는 날이 이미 지났을 수 있음
    revisitDt: revisitDt < today() ? today() : revisitDt,

    revisitService: findTempService(TEMP_REVISIT_SERVICE_CD[revisitDay]),
    nextReservation: findTempNextReservation(reservationNo),
  });
}

/**
 * 고른 날의 시작 시각을 조회한다. 누가 예약했는지는 알려주지 않고 예약할 수 있는지만 알려준다.
 *
 * @param filter 조회조건
 * @param filter.reservationDt 예약일 (`yyyyMMdd`)
 * @param filter.takeMin 소요 시간 (분)
 * @returns 공통 응답. `data`는 영업시간 안의 시작 시각 목록. 휴무일이면 빈 배열
 */
export async function getReservationTmList({
  reservationDt,
  takeMin,
}: StartTmFilterType): Promise<ApiResponseType<StartTmType[]>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  const { data: reservationList } = await getReservationList({
    startDt: reservationDt,
    endDt: reservationDt,
  });
  const reservation: ReservationType = { reservationDt, takeMin };
  const openTmList = getStartTmList({
    store: STORE,
    reservationList: [],
    reservation,
  });
  const usableTmList = getStartTmList({
    store: STORE,
    reservationList,
    reservation,
  });

  // 오늘은 이미 지난 시각을 예약할 수 없음. 지금 시각을 `HHmm`으로 바꿔 견줌
  const nowTm = new Date().toTimeString().slice(0, 5).replace(":", "");
  const minTm = reservationDt === today() ? nowTm : "";

  return toTempResponse(
    openTmList.map((startTm) => ({
      startTm,
      useYn: usableTmList.includes(startTm) && startTm > minTm ? "Y" : "N",
    })),
  );
}

/**
 * 다음 방문을 예약한다. 시술은 헤어 기록에서 권한 시술이다. 이미 예약했으면 새로 만들지 않는다.
 *
 * @param reservation 예약할 값
 * @param reservation.prevReservationNo 헤어 기록의 예약 번호
 * @param reservation.reservationDt 예약일 (`yyyyMMdd`)
 * @param reservation.startTm 시작 시각 (`HHmm`)
 * @returns 공통 응답. `data`는 예약을 담은 헤어 기록
 */
export async function addNextReservation({
  prevReservationNo = 0,
  reservationDt,
  startTm,
}: ReservationType): Promise<ApiResponseType<HairLogType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  const { data: hairLog } = await getHairLog(prevReservationNo);

  // 버튼을 두 번 눌러도 예약이 하나만 생기게 함
  if (hairLog.nextReservation) return toTempResponse(hairLog);

  await addReservation({
    prevReservationNo,
    customerNm: hairLog.customerNm,
    serviceCd: hairLog.revisitService?.serviceCd,
    takeMin: hairLog.revisitService?.takeMin,
    reservationDt,
    startTm,
    sourceCd: "NAVER",
  });

  return getHairLog(prevReservationNo);
}

/**
 * 목업 매장에서 시술을 찾는다.
 *
 * @param serviceCd 시술 코드
 * @returns 시술. 없으면 `undefined`
 */
function findTempService(serviceCd?: string) {
  return STORE.serviceList?.find((service) => service.serviceCd === serviceCd);
}

/**
 * 목업에서 헤어 기록에 이어 잡은 다음 방문 예약을 찾는다. 취소한 예약은 뺀다.
 *
 * @param prevReservationNo 헤어 기록의 예약 번호
 * @returns 다음 방문 예약. 없으면 `undefined`
 */
function findTempNextReservation(
  prevReservationNo: number,
): NextReservationType | undefined {
  const reservation = RESERVATION_LIST.find(
    (item) =>
      item.prevReservationNo === prevReservationNo &&
      item.statusCd !== "CANCELED",
  );

  // 아직 예약하지 않음
  if (!reservation) return undefined;

  return {
    reservationNo: reservation.reservationNo,
    serviceNm: reservation.serviceNm,
    reservationDt: reservation.reservationDt,
    startTm: reservation.startTm,
    takeMin: reservation.takeMin,
    serviceAmt: findTempService(reservation.serviceCd)?.serviceAmt,
  };
}
