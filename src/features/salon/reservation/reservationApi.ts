/**
 * 예약 API 함수를 제공한다.
 */
import type { ApiResponseType } from "@/api/axios";
import type {
  ReservationFilterType,
  ReservationType,
} from "@/features/salon/reservation/reservationType";
import { RESERVATION_LIST } from "@/temp/data/reservation";
import { STORE } from "@/temp/data/store";
import { toTempResponse } from "@/temp/tempUtil";

/**
 * 기간의 예약 목록을 조회한다. 취소한 예약은 빠진다.
 *
 * @param filter 조회조건
 * @param filter.startDt 예약일의 시작 (`yyyyMMdd`)
 * @param filter.endDt 예약일의 끝 (`yyyyMMdd`)
 * @returns 공통 응답. `data`는 예약일, 시작 시각 순 예약 목록
 */
export async function getReservationList({
  startDt,
  endDt,
}: ReservationFilterType): Promise<ApiResponseType<ReservationType[]>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  const reservationList = RESERVATION_LIST.filter(
    ({ reservationDt = "", statusCd }) =>
      reservationDt >= startDt &&
      reservationDt <= endDt &&
      statusCd !== "CANCELED",
  );

  return toTempResponse(
    reservationList.toSorted((a, b) =>
      `${a.reservationDt}${a.startTm}`.localeCompare(
        `${b.reservationDt}${b.startTm}`,
      ),
    ),
  );
}

/**
 * 예약을 등록한다.
 *
 * @param reservation 등록할 예약. 번호와 상태는 서버가 정함
 * @returns 공통 응답. `data`는 등록한 예약
 */
export async function addReservation(
  reservation: ReservationType,
): Promise<ApiResponseType<ReservationType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  const reservationNoList = RESERVATION_LIST.map((item) =>
    Number(item.reservationNo),
  );
  const addedReservation: ReservationType = {
    ...reservation,
    reservationNo: Math.max(0, ...reservationNoList) + 1,
    serviceNm: findServiceNm(reservation.serviceCd),
    statusCd: "CONFIRMED",
  };

  RESERVATION_LIST.push(addedReservation);

  return toTempResponse(addedReservation);
}

/**
 * 예약을 수정한다. 확정 상태인 예약만 수정할 수 있다.
 *
 * @param reservation 수정할 예약
 * @returns 공통 응답. `data`는 수정한 예약
 */
export async function updateReservation(
  reservation: ReservationType,
): Promise<ApiResponseType<ReservationType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  return toTempResponse(
    updateTempReservation(reservation.reservationNo, {
      ...reservation,
      serviceNm: findServiceNm(reservation.serviceCd),
    }),
  );
}

/**
 * 예약을 취소한다. 확정 상태인 예약만 취소할 수 있다.
 *
 * @param reservationNo 취소할 예약 번호
 * @returns 공통 응답. `data`는 취소한 예약
 */
export async function cancelReservation(
  reservationNo?: number,
): Promise<ApiResponseType<ReservationType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  return toTempResponse(
    updateTempReservation(reservationNo, { statusCd: "CANCELED" }),
  );
}

/**
 * 목업 예약의 값을 바꾼다. 화면이 받아 둔 값이 함께 바뀌지 않게 새 객체로 바꿔 넣는다.
 *
 * @param reservationNo 바꿀 예약 번호
 * @param values 바꿀 값
 * @returns 바꾼 예약
 */
function updateTempReservation(
  reservationNo: number | undefined,
  values: ReservationType,
): ReservationType {
  const index = RESERVATION_LIST.findIndex(
    (item) => item.reservationNo === reservationNo,
  );
  const updatedReservation = { ...RESERVATION_LIST[index], ...values };

  // 목록에 있는 예약만 바꿈
  if (index >= 0) RESERVATION_LIST[index] = updatedReservation;

  return updatedReservation;
}

/**
 * 목업 매장에서 시술 이름을 찾는다.
 *
 * @param serviceCd 시술 코드
 * @returns 시술 이름. 없으면 `undefined`
 */
function findServiceNm(serviceCd?: string) {
  return STORE.serviceList?.find((service) => service.serviceCd === serviceCd)
    ?.serviceNm;
}
