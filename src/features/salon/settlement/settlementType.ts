/**
 * 개인 정산 업무의 타입을 정의한다.
 */

/** 하루 동안 완료한 시술 하나의 매출. 같은 시술은 합침 */
export type ServiceSalesType = {
  /** 시술 코드 */
  serviceCd?: string;

  /** 시술 이름 (예: `전체 염색`) */
  serviceNm?: string;

  /** 매출 (원) */
  salesAmt?: number;
};

/** 기간별 고객 재방문율 */
export type RevisitRateType = {
  /** 첫 방문부터 센 기간 (일) */
  revisitDay?: number;

  /** 그 기간 안에 다시 방문한 고객의 비율 (%) */
  revisitRate?: number;
};

/** 디자이너 한 명의 한 달 정산 */
export type SettlementType = {
  /** 이번 달 매출 (원) */
  monthSalesAmt?: number;

  /** 이번 달 목표 매출 (원) */
  targetSalesAmt?: number;

  /** 오늘 매출 중 시술별로 나누지 않은 기존 매출 (원) */
  prevSalesAmt?: number;

  /** 오늘 완료한 시술별 매출 */
  serviceSalesList?: ServiceSalesType[];

  /** 매출 중 수당의 비율 (%) */
  commissionRate?: number;

  /** 기간별 고객 재방문율 */
  revisitRateList?: RevisitRateType[];

  /** 이 디자이너를 지명한 예약의 비율 (%) */
  designateRate?: number;

  /** 처음 온 고객의 비율 (%) */
  newCustomerRate?: number;
};
