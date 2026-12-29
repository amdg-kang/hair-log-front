/**
 * 매장 관리 API 함수를 제공한다.
 */
import type { ApiResponseType } from "@/api/axios";
import type {
  ServiceType,
  StoreDayType,
  StoreType,
} from "@/features/management/store/storeType";
import { getDaySalesAmt } from "@/features/salon/settlement/settlementUtil";
import { RESERVATION_LIST } from "@/temp/data/reservation";
import { SETTLEMENT } from "@/temp/data/settlement";
import { STORE } from "@/temp/data/store";
import { toTempResponse } from "@/temp/tempUtil";
import { today } from "@/utils/dateUtil";

/**
 * 로그인한 디자이너가 속한 매장을 조회한다.
 *
 * @returns 공통 응답. `data`는 매장의 영업시간, 휴무일, 시술 목록
 */
export async function getStore(): Promise<ApiResponseType<StoreType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  return toTempResponse(STORE);
}

/**
 * 매장의 하루 현황을 조회한다.
 *
 * @param baseDt 날짜 (`yyyyMMdd`)
 * @returns 공통 응답. `data`는 그 날의 매출과 예약 건수
 */
export async function getStoreDay(
  baseDt: string,
): Promise<ApiResponseType<StoreDayType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  const reservationList = RESERVATION_LIST.filter(
    ({ reservationDt, statusCd }) =>
      reservationDt === baseDt && statusCd !== "CANCELED",
  );

  return toTempResponse({
    baseDt,

    // 목업 정산에는 오늘 매출만 있음
    salesAmt: baseDt === today() ? getDaySalesAmt(SETTLEMENT) : 0,

    reservationCnt: reservationList.length,
    naverCnt: reservationList.filter(({ sourceCd }) => sourceCd === "NAVER")
      .length,
    completeCnt: reservationList.filter(({ statusCd }) => statusCd === "DONE")
      .length,
  });
}

/**
 * 매장의 시술 목록을 수정한다. 이미 완료한 시술의 매출은 바뀌지 않는다.
 *
 * @param serviceList 수정한 시술 목록 전체
 * @returns 공통 응답. `data`는 수정한 매장
 */
export async function updateServiceList(
  serviceList: ServiceType[],
): Promise<ApiResponseType<StoreType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  STORE.serviceList = serviceList;

  return toTempResponse(STORE);
}

/**
 * 매장 휴무일을 추가한다.
 *
 * @param closedDt 휴무일 (`yyyyMMdd`)
 * @returns 공통 응답. `data`는 수정한 매장. 휴무일은 날짜순
 */
export async function addClosedDt(
  closedDt: string,
): Promise<ApiResponseType<StoreType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  STORE.closedDtList = [...(STORE.closedDtList ?? []), closedDt].toSorted();

  return toTempResponse(STORE);
}

/**
 * 매장 휴무일을 삭제한다.
 *
 * @param closedDt 휴무일 (`yyyyMMdd`)
 * @returns 공통 응답. `data`는 수정한 매장
 */
export async function deleteClosedDt(
  closedDt: string,
): Promise<ApiResponseType<StoreType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  STORE.closedDtList = STORE.closedDtList?.filter((item) => item !== closedDt);

  return toTempResponse(STORE);
}
