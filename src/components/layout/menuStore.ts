/**
 * 사용자가 쓸 수 있는 메뉴 트리의 상태와, 이를 서버에서 받아 넣는 `loadMenuList()`, 메뉴에서 찾는 함수를 제공한다.
 *
 * 메뉴는 라우터와 화면 틀의 여러 부품이 함께 쓰고, 앱을 쓰는 동안 거의 바뀌지 않으므로 store에 받아 둔다.
 * 찾는 함수는 메뉴 트리를 인자로 받는다. 컴포넌트는 `useMenuStore`로 메뉴를 읽어 넘기므로 메뉴가 바뀌면 다시 그려진다.
 */
import { create } from "zustand";
import { getUserMenuList } from "@/features/system/menu/menuApi";
import type { MenuType, ScreenType } from "@/features/system/menu/menuType";

/** 메뉴 트리의 최대 깊이 */
export const MAX_MENU_DEPTH = 5;

/** URL로 찾은 화면과 그 화면이 속한 메뉴 */
export type ScreenMenuType = {
  /** 화면이 속한 메뉴 */
  menu: MenuType;

  /** 찾은 화면 */
  screen: ScreenType;
};

/** 메뉴의 상태 */
type MenuState = {
  /** 메뉴 트리. 받기 전에는 빈 배열 */
  menuList: MenuType[];

  /** 메뉴 받기를 끝냈는지 여부. 조회에 실패해도 `true` */
  isLoaded: boolean;
};

/** 메뉴의 상태. 라우터와 화면 틀이 읽음 */
export const useMenuStore = create<MenuState>(() => ({
  menuList: [],
  isLoaded: false,
}));

/**
 * 최대 깊이를 넘는 메뉴를 버린다. 버린 메뉴는 콘솔에 에러로 남긴다.
 *
 * 예외를 던지면 앱 전체가 멈추므로, 넘는 메뉴만 빼고 나머지는 쓴다.
 *
 * @param menuList 메뉴 트리
 * @param depth `menuList`가 있는 단계 (1부터)
 * @returns 최대 깊이까지만 남긴 메뉴 트리
 */
function filterMenuDepth(menuList: MenuType[], depth: number): MenuType[] {
  return menuList.map((menu) => {
    // 하위 메뉴가 없으면 더 볼 것이 없음
    if (!menu.children) return menu;

    // 하위 메뉴가 최대 깊이를 넘음. 하위를 모두 버림
    if (depth >= MAX_MENU_DEPTH) {
      console.error(
        `[menuStore] 메뉴는 ${MAX_MENU_DEPTH}단계까지입니다. "${menu.label}" 아래 메뉴를 표시하지 않습니다.`,
      );
      return { ...menu, children: undefined };
    }

    return { ...menu, children: filterMenuDepth(menu.children, depth + 1) };
  });
}

/**
 * 서버에서 메뉴 트리를 받아 store에 넣는다.
 *
 * 앱이 시작할 때 부르고, 메뉴를 바꾼 화면은 저장한 뒤 다시 부른다.
 * 조회에 실패하면 공통 에러 처리가 알림을 띄우고, 이전에 받은 메뉴는 그대로 둔다.
 *
 * @throws {ApiStopError} 조회에 실패했을 때. 공통 에러 처리가 알림을 띄운 뒤 던짐
 */
export async function loadMenuList() {
  try {
    const response = await getUserMenuList();
    useMenuStore.setState({ menuList: filterMenuDepth(response.data, 1) });
  } finally {
    // 실패해도 받기를 끝낸 것으로 처리. 처음 조회가 실패해도 라우터가 홈과 404는 그릴 수 있음
    useMenuStore.setState({ isLoaded: true });
  }
}

/**
 * 메뉴 id로 1단계부터 그 메뉴까지의 메뉴를 차례로 찾는다. 경로 표시와 메뉴 강조에 쓴다.
 *
 * @param menuList 메뉴 트리
 * @param menuId 찾을 메뉴 id
 * @returns 1단계 메뉴부터 찾은 메뉴까지의 배열. 없으면 빈 배열
 */
export function findMenuChain(
  menuList: MenuType[],
  menuId: string,
): MenuType[] {
  for (const menu of menuList) {
    // 찾는 메뉴면 여기서 끝
    if (menu.id === menuId) return [menu];

    // 하위 메뉴가 있으면 그 안에서 찾고, 찾으면 앞에 지금 메뉴를 붙임
    if (menu.children) {
      const childChain = findMenuChain(menu.children, menuId);
      if (childChain.length > 0) return [menu, ...childChain];
    }
  }

  return [];
}

/**
 * 메뉴 id로 메뉴를 찾는다.
 *
 * @param menuList 메뉴 트리
 * @param menuId 찾을 메뉴 id
 * @returns 찾은 메뉴. 없으면 `undefined`
 */
export function findMenu(menuList: MenuType[], menuId: string) {
  return findMenuChain(menuList, menuId).at(-1);
}

/**
 * 메뉴에 연결된 화면 중 URL이 같은 화면을 찾는다.
 *
 * @param menu 메뉴
 * @param menu.screens 메뉴에 연결된 화면
 * @param url 찾을 화면 주소 (예: `/system/user/list`)
 * @returns 찾은 화면. 없으면 `undefined`
 */
export function findMenuScreen(menu: MenuType, url: string) {
  return menu.screens?.find((screen) => screen.url === url);
}

/**
 * URL로 화면과 그 화면이 속한 메뉴를 찾는다. 같은 URL이 여러 메뉴에 있으면 첫 번째 메뉴를 고른다.
 *
 * @param menuList 메뉴 트리
 * @param url 찾을 화면 주소 (예: `/system/user/list`)
 * @returns 찾은 화면과 메뉴. 없으면 `undefined`
 * - `menu`: 화면이 속한 메뉴
 * - `screen`: 찾은 화면
 */
export function findScreenMenu(
  menuList: MenuType[],
  url: string,
): ScreenMenuType | undefined {
  for (const menu of menuList) {
    const screen = findMenuScreen(menu, url);

    // 이 메뉴의 화면이면 여기서 끝
    if (screen) return { menu, screen };

    // 하위 메뉴가 있으면 그 안에서 찾음
    if (menu.children) {
      const found = findScreenMenu(menu.children, url);
      if (found) return found;
    }
  }

  return undefined;
}

/**
 * 메뉴를 눌렀을 때 열 대표 화면을 찾는다.
 *
 * 대표 화면(`primary: "Y"`)이 없으면 첫 번째 화면을, 여러 개면 그중 첫 번째를 고른다.
 *
 * @param menu 메뉴
 * @param menu.screens 메뉴에 연결된 화면
 * @returns 대표 화면. 화면이 없는 메뉴(하위 메뉴가 있는 메뉴)면 `undefined`
 */
export function findPrimaryScreen(menu: MenuType) {
  const primaryScreen = menu.screens?.find((screen) => screen.primary === "Y");

  return primaryScreen ?? menu.screens?.[0];
}
