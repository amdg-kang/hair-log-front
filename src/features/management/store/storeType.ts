/**
 * 매장 관리 업무의 타입을 정의한다.
 */

/** 매장에서 하는 시술 하나 */
export type ServiceType = {
  /** 시술 코드 */
  serviceCd?: string;

  /** 시술 이름 (예: `전체 염색`) */
  serviceNm?: string;

  /** 시술 금액 (원) */
  serviceAmt?: number;

  /** 기본 소요 시간 (분) */
  takeMin?: number;
};

/** 매장 */
export type StoreType = {
  /** 매장 이름 */
  storeNm?: string;

  /** 매장이 있는 지역 (예: `서울 송파구`) */
  areaNm?: string;

  /** 네이버 예약과 연동했는지 여부 */
  naverConnectYn?: "Y" | "N";

  /** 운영 중인 매장인지 여부 */
  useYn?: "Y" | "N";

  /** 영업 시작 시각 (`HHmm`) */
  openTm?: string;

  /** 영업 종료 시각 (`HHmm`) */
  closeTm?: string;

  /** 휴무일 목록 (`yyyyMMdd`) */
  closedDtList?: string[];

  /** 시술 목록 */
  serviceList?: ServiceType[];
};

/** 매장의 하루 현황. 취소한 예약은 세지 않음 */
export type StoreDayType = {
  /** 날짜 (`yyyyMMdd`) */
  baseDt?: string;

  /** 시술을 완료한 매출 (원) */
  salesAmt?: number;

  /** 예약 건수 */
  reservationCnt?: number;

  /** 예약 중 네이버로 들어온 건수 */
  naverCnt?: number;

  /** 예약 중 시술을 완료한 건수 */
  completeCnt?: number;
};
