/**
 * 사용자의 역할 상태와, 역할을 고르고 되살리는 함수를 제공한다.
 *
 * 로그인 기능이 생기기 전까지는 화면 맨 아래의 역할 버튼(`RoleSwitch`)으로 역할을 고른다.
 * 고른 역할은 sessionStorage에 저장해 새로고침해도 유지한다.
 */
import { create } from "zustand";

/** 역할 코드. `HQ` 본사 관리자, `OWNER` 원장, `DESIGNER` 디자이너, `CUSTOMER` 고객 */
export type RoleCdType = "HQ" | "OWNER" | "DESIGNER" | "CUSTOMER";

/** 역할 코드별 이름 */
export const ROLE_NM: Record<RoleCdType, string> = {
  HQ: "본사 관리자",
  OWNER: "원장",
  DESIGNER: "디자이너",
  CUSTOMER: "고객",
};

/** 고른 역할이 없을 때의 역할 */
const DEFAULT_ROLE_CD: RoleCdType = "OWNER";

/** 고른 역할을 저장하는 sessionStorage 키 */
const ROLE_KEY = "aws.role";

/** 역할의 상태 */
type RoleState = {
  /** 지금 역할 */
  roleCd: RoleCdType;
};

/**
 * 저장해 둔 역할을 읽는다.
 *
 * @returns 역할 코드. 저장한 값이 없거나 모르는 값이면 원장
 */
function getSavedRoleCd(): RoleCdType {
  const savedRoleCd = sessionStorage.getItem(ROLE_KEY) ?? "";

  // 저장된 값이 바뀌었거나 깨졌어도 앱은 열리게 함
  if (!Object.hasOwn(ROLE_NM, savedRoleCd)) return DEFAULT_ROLE_CD;

  return savedRoleCd as RoleCdType;
}

/** 역할의 상태. 화면 틀과 라우터가 읽음 */
export const useRoleStore = create<RoleState>(() => ({
  roleCd: getSavedRoleCd(),
}));

/**
 * 역할을 고르고 저장한다. 메뉴는 바뀌지 않으므로 이어서 `loadMenuList()`를 부른다.
 *
 * @param roleCd 고른 역할
 */
export function selectRole(roleCd: RoleCdType) {
  sessionStorage.setItem(ROLE_KEY, roleCd);
  useRoleStore.setState({ roleCd });
}

/**
 * 저장된 역할을 다시 읽는다. 기기 전환의 미리보기 프레임에서 바꾼 역할을 바깥 앱이 따라갈 때 쓴다.
 */
export function restoreRole() {
  useRoleStore.setState({ roleCd: getSavedRoleCd() });
}
