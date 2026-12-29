/**
 * 예약 업무의 타입을 정의한다.
 */

/** 예약 상태 코드. `CONFIRMED` 예약 확정, `PROGRESS` 시술 중, `DONE` 시술 완료, `CANCELED` 예약 취소 */
export type ReservationStatusCdType =
  "CONFIRMED" | "PROGRESS" | "DONE" | "CANCELED";

/** 예약 경로 코드. `NAVER` 네이버, `PHONE` 전화, `VISIT` 현장 */
export type ReservationSourceCdType = "NAVER" | "PHONE" | "VISIT";

/** 예약 한 건 */
export type ReservationType = {
  /** 예약 번호 */
  reservationNo?: number;

  /** 고객 이름 */
  customerNm?: string;

  /** 시술 코드 */
  serviceCd?: string;

  /** 시술 이름 (예: `전체 염색`) */
  serviceNm?: string;

  /** 고객이 원하는 스타일 이름 (예: `애쉬 브라운`). 정하지 않은 예약은 없음 */
  styleNm?: string;

  /** 예약일 (`yyyyMMdd`) */
  reservationDt?: string;

  /** 시작 시각 (`HHmm`) */
  startTm?: string;

  /** 소요 시간 (분) */
  takeMin?: number;

  /** 예약 경로 코드 */
  sourceCd?: ReservationSourceCdType;

  /** 상태 코드 */
  statusCd?: ReservationStatusCdType;

  /** 고객이 헤어 기록에서 다음 방문으로 잡은 예약이면 그 기록의 예약 번호 */
  prevReservationNo?: number;
};

/** 예약 목록의 조회조건 */
export type ReservationFilterType = {
  /** 예약일의 시작 (`yyyyMMdd`) */
  startDt: string;

  /** 예약일의 끝 (`yyyyMMdd`). 이 날도 포함 */
  endDt: string;
};

/** 예약 캘린더 화면이 넘겨받는 값. 메뉴로 열면 없음 */
export type ReservationCalendarStateType = {
  /** 처음 보여줄 날짜 (`yyyyMMdd`) */
  reservationDt?: string;

  /** 등록 패널을 열어 둘지 여부 */
  addYn?: "Y" | "N";
};
