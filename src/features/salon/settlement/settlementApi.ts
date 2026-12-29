/**
 * 개인 정산 API 함수를 제공한다.
 */
import type { ApiResponseType } from "@/api/axios";
import type { SettlementType } from "@/features/salon/settlement/settlementType";
import { SETTLEMENT } from "@/temp/data/settlement";
import { toTempResponse } from "@/temp/tempUtil";

/**
 * 로그인한 디자이너의 이번 달 정산을 조회한다.
 *
 * @returns 공통 응답. `data`는 이번 달 정산
 */
export async function getSettlement(): Promise<
  ApiResponseType<SettlementType>
> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  return toTempResponse(SETTLEMENT);
}
