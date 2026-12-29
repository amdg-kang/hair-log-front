/**
 * 모든 화면이 공유하는 화면 틀 컴포넌트를 정의한다.
 *
 * PC는 왼쪽 메뉴 | 상단 막대·열린 메뉴 탭·화면, 모바일은 상단 막대·화면·맨 위로 버튼·하단 탭바로 배치한다.
 * 탭마다 화면을 따로 그려 두고 지금 탭만 보여준다. 숨긴 탭의 화면은 상태(입력값 포함)가 그대로 남는다.
 */
import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { parsePath, useLocation, useNavigate } from "react-router";
import type { Location } from "react-router";
import { BottomMO } from "@/components/layout/BottomMO";
import { Header } from "@/components/layout/Header";
import { LeftPC } from "@/components/layout/LeftPC";
import { MenuMO } from "@/components/layout/MenuMO";
import { MenuSearch } from "@/components/layout/MenuSearch";
import { MenuTabPC } from "@/components/layout/MenuTabPC";
import { ScrollTopMO } from "@/components/layout/ScrollTopMO";
import type { MenuType } from "@/features/system/menu/menuType";
import { ROUTES } from "@/router/routes";
import { closeAllLayer } from "@/components/common/layerModal/layerModalStore";
import { closeMenuMO, closeMenuSearch } from "@/components/layout/layoutStore";
import { useDevice } from "@/hooks/useDevice";
import {
  findMenu,
  findMenuScreen,
  findPrimaryScreen,
  findScreenMenu,
  useMenuStore,
} from "@/components/layout/menuStore";
import {
  closeMenuTab,
  HOME_MENU_TAB_ID,
  openMenuTab,
  resetMenuTab,
  selectMenuTab,
  setMenuTabScrollY,
  useMenuTabStore,
} from "@/components/layout/menuTabStore";

/** `Layout`의 props */
type LayoutProps = {
  /**
   * 주소에 맞는 화면을 그린다. 탭마다 자기 주소로 부른다.
   *
   * @param location 그릴 화면의 주소
   * @returns 화면
   */
  renderScreen: (location: Location) => ReactNode;
};

/** `TabScreen`의 props */
type TabScreenProps = {
  /** 지금 보이는 탭인지 여부 */
  active: boolean;

  /** 이 탭에서 마지막으로 연 주소 */
  path: string;

  /** 이 탭의 화면이 넘겨받은 값 */
  state: unknown;

  /** 주소에 맞는 화면을 그리는 함수 */
  renderScreen: (location: Location) => ReactNode;
};

/**
 * 탭에 저장된 주소와 넘겨받은 값으로 라우터의 주소 객체를 만든다.
 *
 * @param path 주소 (예: `/system/user/detail`)
 * @param state 넘겨받은 값
 * @returns 라우터의 주소 객체
 */
function toLocation(path: string, state: unknown): Location {
  return {
    pathname: "/",
    search: "",
    hash: "",
    key: "default",
    ...parsePath(path),
    state,
  };
}

/**
 * 탭 하나의 화면을 그린다.
 *
 * 지금 탭이면 브라우저 주소를 따르고, 숨긴 탭이면 마지막 주소를 유지한다.
 * 숨긴 탭도 자기 주소로 그리므로 화면 안의 `useLocation()`은 그 탭의 주소와 넘겨받은 값을 돌려준다.
 */
function TabScreen({ active, path, state, renderScreen }: TabScreenProps) {
  const currentLocation = useLocation();
  const [location, setLocation] = useState<Location>(() =>
    active ? currentLocation : toLocation(path, state),
  );

  // 지금 탭에서 화면이 바뀌면 따라감. 그리는 중에 state를 맞추는 React 권장 방식
  if (active && location !== currentLocation) setLocation(currentLocation);

  return renderScreen(location);
}

/**
 * 주소가 속한 탭의 id를 찾는다.
 *
 * 누른 메뉴·탭 → 지금 탭 → 그 주소를 가진 첫 번째 메뉴 순으로 본다.
 * 같은 URL이 여러 메뉴에 있을 때 누른 메뉴를 고르고, 같은 메뉴 안의 화면 이동은 지금 탭에 남기기 위해서다.
 *
 * @param menuList 메뉴 트리
 * @param pathname 바뀐 주소
 * @returns 탭 id. 메뉴에 없는 주소(404)면 `null`
 */
function findTabId(menuList: MenuType[], pathname: string) {
  // 홈은 메뉴 데이터에 없으므로 따로 처리
  if (pathname === ROUTES.HOME) return HOME_MENU_TAB_ID;

  const { selectedTabId, activeTabId } = useMenuTabStore.getState();
  const candidateIdList = [selectedTabId, activeTabId].filter(
    (tabId) => tabId !== null,
  );

  for (const tabId of candidateIdList) {
    const menu = findMenu(menuList, tabId);

    // 이 탭의 메뉴에 이 주소의 화면이 있으면 이 탭
    if (menu && findMenuScreen(menu, pathname)) return tabId;
  }

  return findScreenMenu(menuList, pathname)?.menu.id ?? null;
}

/**
 * 화면 틀을 그리고, 주소가 바뀔 때마다 그 주소의 탭을 연다.
 */
export function Layout({ renderScreen }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const menuList = useMenuStore((state) => state.menuList);
  const tabList = useMenuTabStore((state) => state.tabList);
  const activeTabId = useMenuTabStore((state) => state.activeTabId);

  const lastScrollYRef = useRef(0);
  const { isMobile } = useDevice();

  // 주소가 바뀐 그 순간의 화면 모드로 탭을 엶. 화면 모드가 바뀔 때마다 탭 정리가 다시 돌지 않도록 effect의 의존성에 넣지 않고 Effect Event로 읽음
  const openCurrentMenuTab = useEffectEvent(
    (tabId: string | null, path: string, state: unknown) => {
      openMenuTab(tabId, path, state, isMobile);
    },
  );

  useEffect(() => {
    // 스크롤 위치는 화면 틀이 탭마다 정하므로 브라우저가 되돌리지 않게 함
    history.scrollRestoration = "manual";

    /**
     * 스크롤할 때마다 위치를 적어 둔다. 주소가 바뀌어 화면 내용이 바뀌면 브라우저가 위치를 줄일 수 있어, 바뀌기 전 위치를 따로 남긴다.
     */
    function handleScrollWindow() {
      lastScrollYRef.current = window.scrollY;
    }

    window.addEventListener("scroll", handleScrollWindow, { passive: true });

    return () => window.removeEventListener("scroll", handleScrollWindow);
  }, []);

  // 주소가 바뀌면 그 주소의 탭을 열고, 이전 화면에 떠 있던 창과 메뉴를 닫음. 화면을 그리기 전에 처리해 깜빡임이 없게 함
  useLayoutEffect(() => {
    const { menuList: currentMenuList } = useMenuStore.getState();
    const { activeTabId: leavingTabId } = useMenuTabStore.getState();
    const tabId = findTabId(currentMenuList, location.pathname);
    const path = `${location.pathname}${location.search}`;
    const isTabChanged = tabId !== leavingTabId;

    // 다른 탭으로 옮기면 떠나는 탭의 스크롤 위치를 적어 둠. 돌아왔을 때 되돌리기 위해서
    if (isTabChanged && leavingTabId !== null) {
      setMenuTabScrollY(leavingTabId, lastScrollYRef.current);
    }

    openCurrentMenuTab(tabId, path, location.state ?? null);
    closeAllLayer();
    closeMenuMO();
    closeMenuSearch();

    // 다른 탭으로 옮겼으면 그 탭에서 보던 위치로, 같은 탭 안의 화면 이동이면 맨 위로. 메뉴를 누른 탭은 위치가 지워져 맨 위로 감
    const tab = useMenuTabStore
      .getState()
      .tabList.find((openTab) => openTab.tabId === tabId);
    const scrollY = isTabChanged && tab ? tab.scrollY : 0;

    // 지금 탭이 바뀐 화면이 그려진 뒤에 스크롤해야 페이지 높이에 막히지 않음. 그리기 전에 실행되므로 깜빡이지 않음
    requestAnimationFrame(() => window.scrollTo(0, scrollY));
  }, [location]);

  useEffect(() => {
    // 새로고침 사이에 메뉴가 지워졌거나 권한이 빠진 메뉴의 탭은 닫음
    for (const tab of useMenuTabStore.getState().tabList) {
      const isKnownTab =
        tab.tabId === HOME_MENU_TAB_ID || findMenu(menuList, tab.tabId);

      // 메뉴에 있는 탭은 그대로 둠
      if (isKnownTab) continue;

      closeMenuTab(tab.tabId);
    }
  }, [menuList]);

  /**
   * 메뉴를 누르면 그 메뉴의 대표 화면을 연다. 이미 열린 탭이면 화면을 처음부터 다시 그린다.
   *
   * @param menu 누른 메뉴
   */
  function handleClickMenu(menu: MenuType) {
    const screen = findPrimaryScreen(menu);

    // 하위 메뉴가 있는 메뉴(그룹)는 열 화면이 없음
    if (!screen) return;

    resetMenuTab(menu.id);
    selectMenuTab(menu.id);
    navigate(screen.url);
  }

  return (
    <div className="min-h-dvh lg:flex">
      <LeftPC onClickMenu={handleClickMenu} />

      <div className="mx-auto flex w-full max-w-380 min-w-0 flex-col px-4 pb-28 lg:px-7 lg:pb-12">
        <Header />
        <MenuTabPC />

        <main className="flex-1">
          {/* 탭마다 화면을 그려 두고 지금 탭만 보여줌. 메뉴를 다시 누르면 version이 바뀌어 처음부터 다시 그림 */}
          {tabList.map((tab) => {
            const isActive = tab.tabId === activeTabId;

            return (
              <div key={`${tab.tabId}:${tab.version}`} hidden={!isActive}>
                <TabScreen
                  active={isActive}
                  path={tab.path}
                  state={tab.state}
                  renderScreen={renderScreen}
                />
              </div>
            );
          })}

          {/* 메뉴에 없는 주소(404)는 탭을 만들지 않고 따로 그림 */}
          {activeTabId === null && renderScreen(location)}
        </main>
      </div>

      <ScrollTopMO />
      <BottomMO />
      <MenuMO onClickMenu={handleClickMenu} />
      <MenuSearch onClickMenu={handleClickMenu} />
    </div>
  );
}
