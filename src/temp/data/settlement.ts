/**
 * 백엔드가 생기기 전에 쓰는 목업 개인 정산을 제공한다. 백엔드가 연결되면 지운다.
 */
import type { SettlementType } from "@/features/salon/settlement/settlementType";

/** 목업 개인 정산. 시술을 완료하면 이번 달 매출과 시술별 매출이 늘어남 */
export const SETTLEMENT: SettlementType = {
  monthSalesAmt: 8640000,
  targetSalesAmt: 12000000,
  prevSalesAmt: 480000,
  serviceSalesList: [],
  commissionRate: 40,
  revisitRateList: [
    { revisitDay: 30, revisitRate: 41 },
    { revisitDay: 60, revisitRate: 68 },
    { revisitDay: 90, revisitRate: 79 },
  ],
  designateRate: 82,
  newCustomerRate: 24,
};
