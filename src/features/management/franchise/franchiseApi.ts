/**
 * 가맹점 관리 API 함수를 제공한다.
 */
import type { ApiResponseType } from "@/api/axios";
import type { FranchiseType } from "@/features/management/franchise/franchiseType";
import { FRANCHISE } from "@/temp/data/franchise";
import { toTempResponse } from "@/temp/tempUtil";

/**
 * 전체 가맹점 현황을 조회한다.
 *
 * @returns 공통 응답. `data`는 가맹점 현황
 */
export async function getFranchise(): Promise<ApiResponseType<FranchiseType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  return toTempResponse(FRANCHISE);
}

/**
 * 가맹점을 네이버 업체와 연결한다.
 *
 * @param storeCd 연결할 매장 코드
 * @returns 공통 응답. `data`는 바뀐 가맹점 현황
 */
export async function connectFranchiseStore(
  storeCd?: string,
): Promise<ApiResponseType<FranchiseType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  completeTempStore(storeCd);

  return toTempResponse(FRANCHISE);
}

/**
 * 실패한 예약 변경 요청을 네이버로 다시 보낸다.
 *
 * @param syncNo 다시 보낼 요청 번호
 * @returns 공통 응답. `data`는 바뀐 가맹점 현황
 */
export async function retryFranchiseSync(
  syncNo?: number,
): Promise<ApiResponseType<FranchiseType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  const sync = FRANCHISE.syncList?.find((item) => item.syncNo === syncNo);

  // 목록에 있는 요청만 바꿈
  if (sync) {
    sync.completeYn = "Y";
    completeTempStore(sync.storeCd);
  }

  return toTempResponse(FRANCHISE);
}

/**
 * 목업 가맹점의 연동 상태를 연결 완료로 바꾼다.
 *
 * @param storeCd 매장 코드
 */
function completeTempStore(storeCd?: string) {
  const store = FRANCHISE.storeList?.find((item) => item.storeCd === storeCd);

  // 목록에 있는 매장만 바꿈
  if (store) store.statusCd = "DONE";
}
