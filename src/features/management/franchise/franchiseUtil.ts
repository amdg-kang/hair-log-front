/**
 * 가맹점의 상태에 맞는 표시를 고르고, 매장 이름을 줄이는 함수를 제공한다.
 */
import type { BadgeColorType } from "@/components/common/Badge";
import type { FranchiseStatusCdType } from "@/features/management/franchise/franchiseType";

/** 연동 상태 하나를 보여줄 방법 */
type FranchiseStatusInfoType = {
  /** 상태 이름 */
  label: string;

  /** 배지 색 */
  color: BadgeColorType;
};

/** 연동 상태 코드별 이름과 배지 색 */
export const FRANCHISE_STATUS: Record<
  FranchiseStatusCdType,
  FranchiseStatusInfoType
> = {
  DONE: { label: "연결 완료", color: "success" },
  RETRY: { label: "재처리 필요", color: "primary" },
  WAIT: { label: "연결 대기", color: "primary" },
};

/**
 * 매장 이름에서 상호를 빼고 지점 이름만 남긴다.
 *
 * @param storeNm 매장 이름
 * @returns 지점 이름 (예: `헤어로그 잠실점` → `잠실점`)
 */
export function getBranchNm(storeNm = "") {
  return storeNm.split(" ").at(-1) ?? "";
}
