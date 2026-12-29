/**
 * 개인 정산의 금액과 비율을 계산하는 함수를 제공한다.
 */
import type { SettlementType } from "@/features/salon/settlement/settlementType";

/**
 * 이번 달 목표 매출의 달성률을 구한다. 목표를 다 채우기 전에 100%로 보이지 않게 소수는 버린다.
 *
 * @param settlement 개인 정산
 * @param settlement.monthSalesAmt 이번 달 매출 (원)
 * @param settlement.targetSalesAmt 이번 달 목표 매출 (원)
 * @returns 달성률 (%). 목표를 넘으면 100보다 큼
 */
export function getTargetRate({
  monthSalesAmt = 0,
  targetSalesAmt = 0,
}: SettlementType) {
  // 목표를 정하지 않았으면 나눌 수 없음
  if (targetSalesAmt === 0) return 0;

  return Math.floor((monthSalesAmt / targetSalesAmt) * 100);
}

/**
 * 오늘 매출을 구한다. 기존 매출과 오늘 완료한 시술의 매출을 더한다.
 *
 * @param settlement 개인 정산
 * @param settlement.prevSalesAmt 기존 매출 (원)
 * @param settlement.serviceSalesList 오늘 완료한 시술별 매출
 * @returns 오늘 매출 (원)
 */
export function getDaySalesAmt({
  prevSalesAmt = 0,
  serviceSalesList = [],
}: SettlementType) {
  return serviceSalesList.reduce(
    (sum, { salesAmt = 0 }) => sum + salesAmt,
    prevSalesAmt,
  );
}

/**
 * 이번 달 예상 수당을 구한다.
 *
 * @param settlement 개인 정산
 * @param settlement.monthSalesAmt 이번 달 매출 (원)
 * @param settlement.commissionRate 매출 중 수당의 비율 (%)
 * @returns 예상 수당 (원)
 */
export function getCommissionAmt({
  monthSalesAmt = 0,
  commissionRate = 0,
}: SettlementType) {
  return Math.round((monthSalesAmt * commissionRate) / 100);
}
