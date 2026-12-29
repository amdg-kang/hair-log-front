/**
 * 고객 상담 API 함수를 제공한다.
 */
import type { ApiResponseType } from "@/api/axios";
import type { ConsultType } from "@/features/salon/consult/consultType";
import { isColorService } from "@/features/salon/consult/consultUtil";
import { CONSULT_LIST, DEFAULT_CONSULT } from "@/temp/data/consult";
import { RESERVATION_LIST } from "@/temp/data/reservation";
import { toTempResponse } from "@/temp/tempUtil";
import { today } from "@/utils/dateUtil";

/** 목업에서 시술마다 다시 방문하기를 권하는 기간 (일). 없는 시술은 `DEFAULT_CONSULT`의 값 */
const TEMP_REVISIT_DAY: Record<string, number> = {
  FULL_COLOR: 42,
  ROOT_COLOR: 42,
  VOLUME_MAGIC: 90,
};

/**
 * 예약의 상담 기록을 조회한다.
 *
 * @param reservationNo 예약 번호. 없으면 오늘 아직 상담하지 않은 첫 예약
 * @returns 공통 응답. `data`는 상담 기록. 예약이 없거나 취소됐으면 빈 객체
 */
export async function getConsult(
  reservationNo?: number,
): Promise<ApiResponseType<ConsultType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  const reservation = reservationNo
    ? RESERVATION_LIST.find((item) => item.reservationNo === reservationNo)
    : findTempNextReservation();

  // 고를 예약이 없거나 그 사이 취소됨
  if (!reservation || reservation.statusCd === "CANCELED") {
    return toTempResponse({});
  }

  const consult = CONSULT_LIST.find(
    (item) => item.reservationNo === reservation.reservationNo,
  );
  const serviceRevisitDay =
    TEMP_REVISIT_DAY[reservation.serviceCd ?? ""] ?? DEFAULT_CONSULT.revisitDay;

  // 상담한 뒤 예약의 시술을 바꿨으면 전에 고른 기간이 맞지 않으므로 새 시술의 기간을 씀
  const isSameService = consult?.serviceCd === reservation.serviceCd;
  const revisitDay = isSameService ? consult?.revisitDay : undefined;

  // 이름, 시술, 상태처럼 예약에 있는 값은 예약의 지금 값을 씀
  return toTempResponse({
    ...DEFAULT_CONSULT,
    ...consult,
    ...reservation,
    revisitDay: revisitDay ?? serviceRevisitDay,
    styleNm: reservation.styleNm ?? DEFAULT_CONSULT.styleNm,
  });
}

/**
 * 상담 기록을 저장한다. 희망 컬러는 예약의 스타일 이름에도 반영한다.
 *
 * @param consult 저장할 상담 기록
 * @returns 공통 응답. `data`는 저장한 상담 기록
 */
export async function saveConsult(
  consult: ConsultType,
): Promise<ApiResponseType<ConsultType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움. 입력하는 동안 불리므로 loading: false를 줌
  const { reservationNo, styleNm } = consult;
  const index = CONSULT_LIST.findIndex(
    (item) => item.reservationNo === reservationNo,
  );
  const reservation = RESERVATION_LIST.find(
    (item) => item.reservationNo === reservationNo,
  );

  // 처음 저장하는 상담이면 새로 넣고, 이미 있으면 바꿈
  if (index < 0) CONSULT_LIST.push(consult);
  else CONSULT_LIST[index] = consult;

  // 스타일 이름은 염색에만 있음
  if (reservation && isColorService(reservation.serviceCd)) {
    reservation.styleNm = styleNm;
  }

  return toTempResponse(consult);
}

/**
 * 목업에서 오늘 아직 상담하지 않은 첫 예약을 찾는다.
 *
 * @returns 예약. 없으면 `undefined`
 */
function findTempNextReservation() {
  return RESERVATION_LIST.filter(
    ({ reservationDt, statusCd }) =>
      reservationDt === today() && statusCd === "CONFIRMED",
  ).toSorted((a, b) => (a.startTm ?? "").localeCompare(b.startTm ?? ""))[0];
}
