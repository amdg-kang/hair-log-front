/**
 * 가맹점 관리 업무의 타입을 정의한다.
 */

/** 네이버 연동 상태 코드. `DONE` 연결 완료, `RETRY` 재처리 필요, `WAIT` 연결 대기 */
export type FranchiseStatusCdType = "DONE" | "RETRY" | "WAIT";

/** 가맹점 하나 */
export type FranchiseStoreType = {
  /** 매장 코드 (예: `HL-001`) */
  storeCd?: string;

  /** 매장 이름 (예: `헤어로그 잠실점`) */
  storeNm?: string;

  /** 매장이 있는 지역 (예: `송파구`) */
  areaNm?: string;

  /** 네이버 업체 코드 (예: `N-001`). 연결 대기이면 연결할 업체 */
  naverStoreCd?: string;

  /** 네이버 연동 상태 코드 */
  statusCd?: FranchiseStatusCdType;

  /** 네이버에 올린 예약 상품 수 */
  productCnt?: number;

  /** 시술 메뉴 수 */
  serviceCnt?: number;

  /** 이번 달 사진 전송량 (GB) */
  photoSize?: number;
};

/** 네이버로 보내는 예약 변경 요청 하나 */
export type FranchiseSyncType = {
  /** 요청 번호 */
  syncNo?: number;

  /** 매장 코드 */
  storeCd?: string;

  /** 매장 이름 */
  storeNm?: string;

  /** 변경한 예약 건수 */
  changeCnt?: number;

  /** 네이버에 반영했는지 여부 */
  completeYn?: "Y" | "N";
};

/** 본사가 보는 전체 가맹점 현황 */
export type FranchiseType = {
  /** 목표 매장 수 */
  targetStoreCnt?: number;

  /** 가맹점 목록 */
  storeList?: FranchiseStoreType[];

  /** 한 번 실패한 예약 변경 요청 목록 */
  syncList?: FranchiseSyncType[];
};
