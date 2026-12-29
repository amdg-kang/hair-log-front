/**
 * 백엔드가 생기기 전에 쓰는 목업 가맹점 현황을 제공한다. 백엔드가 연결되면 지운다.
 */
import type { FranchiseType } from "@/features/management/franchise/franchiseType";
import { DESIGNER } from "@/temp/data/designer";

/** 목업 가맹점 현황 */
export const FRANCHISE: FranchiseType = {
  targetStoreCnt: 15,
  storeList: [
    {
      storeCd: "HL-001",
      storeNm: DESIGNER.shopNm,
      areaNm: "송파구",
      naverStoreCd: "N-001",
      statusCd: "DONE",
      productCnt: 1,
      serviceCnt: 5,
      photoSize: 7.4,
    },
    {
      storeCd: "HL-002",
      storeNm: "헤어로그 잠실점",
      areaNm: "송파구",
      naverStoreCd: "N-002",
      statusCd: "RETRY",
      productCnt: 1,
      serviceCnt: 5,
      photoSize: 3.2,
    },
    {
      storeCd: "HL-003",
      storeNm: "헤어로그 강동점",
      areaNm: "강동구",
      naverStoreCd: "N-003",
      statusCd: "WAIT",
      productCnt: 1,
      serviceCnt: 5,
      photoSize: 1.8,
    },
  ],
  syncList: [
    {
      syncNo: 1,
      storeCd: "HL-002",
      storeNm: "헤어로그 잠실점",
      changeCnt: 1,
      completeYn: "N",
    },
  ],
};
