/**
 * 메뉴 API 함수를 제공한다.
 */
import type { ApiResponseType } from "@/api/axios";
import { useRoleStore } from "@/components/layout/roleStore";
import type { MenuType } from "@/features/system/menu/menuType";
import { MENU_LIST } from "@/temp/data/menu";
import { ROLE_URL_LIST } from "@/temp/data/role";
import { toTempResponse } from "@/temp/tempUtil";

/**
 * 로그인한 사용자가 쓸 수 있는 메뉴 트리를 조회한다.
 *
 * 사용자는 서버가 로그인 정보로 알아내므로 조회조건이 없다.
 * 지금은 백엔드가 없어 목업을 공통 응답 모양으로 감싸 돌려준다.
 *
 * @returns 공통 응답. `data`는 메뉴 트리
 */
export async function getUserMenuList(): Promise<ApiResponseType<MenuType[]>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  return toTempResponse(filterTempMenuList());
}

/**
 * 목업 메뉴에서 지금 역할이 쓸 수 있는 메뉴만 남긴다. 남는 메뉴가 없는 그룹은 뺀다.
 *
 * @returns 메뉴 트리
 */
function filterTempMenuList(): MenuType[] {
  const urlList = ROLE_URL_LIST[useRoleStore.getState().roleCd];

  return MENU_LIST.map((group) => ({
    ...group,
    children: group.children?.filter((menu) =>
      menu.screens?.some((screen) =>
        urlList.some((url) => screen.url.startsWith(url)),
      ),
    ),
  })).filter((group) => group.children?.length);
}
