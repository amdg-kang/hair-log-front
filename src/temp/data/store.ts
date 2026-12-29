/**
 * 백엔드가 생기기 전에 쓰는 목업 매장을 제공한다. 백엔드가 연결되면 지운다.
 */
import type { StoreType } from "@/features/management/store/storeType";
import { DESIGNER } from "@/temp/data/designer";

/** 목업 매장 */
export const STORE: StoreType = {
  storeNm: DESIGNER.shopNm,
  areaNm: "서울 송파구",
  naverConnectYn: "Y",
  useYn: "Y",
  openTm: "1000",
  closeTm: "2000",
  closedDtList: [],
  serviceList: [
    {
      serviceCd: "FULL_COLOR",
      serviceNm: "전체 염색",
      serviceAmt: 150000,
      takeMin: 90,
    },
    {
      serviceCd: "ROOT_COLOR",
      serviceNm: "뿌리 염색",
      serviceAmt: 80000,
      takeMin: 60,
    },
    {
      serviceCd: "LAYERED_CUT",
      serviceNm: "레이어드 컷",
      serviceAmt: 45000,
      takeMin: 30,
    },
    {
      serviceCd: "VOLUME_MAGIC",
      serviceNm: "볼륨 매직",
      serviceAmt: 200000,
      takeMin: 120,
    },
    {
      serviceCd: "SCALP_CARE",
      serviceNm: "두피 케어",
      serviceAmt: 70000,
      takeMin: 60,
    },
  ],
};
