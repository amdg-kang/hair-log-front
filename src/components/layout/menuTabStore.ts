/**
 * 열린 메뉴 탭의 상태와, 탭을 열고 닫는 함수를 제공한다.
 *
 * 탭은 메뉴 하나에 하나이고, 탭 id는 메뉴 id와 같다. 홈(대시보드)은 메뉴가 아니므로 `HOME_MENU_TAB_ID`를 쓴다.
 * 탭 목록(탭 id, 주소, 넘겨받은 값)은 sessionStorage에 저장해 새로고침해도 되살린다.
 * 주소를 직접 입력하거나 링크로 들어오면(새로고침이 아니면) 저장된 탭을 버린다.
 */
import { create } from "zustand";

/** 홈(대시보드) 탭의 id. 홈은 메뉴 데이터에 없으므로 메뉴 id 대신 이 값을 씀 */
export const HOME_MENU_TAB_ID = "home";

/** 홈(대시보드) 탭의 이름 */
export const HOME_MENU_TAB_TITLE = "대시보드";

/** 탭 목록을 저장하는 sessionStorage 키 */
const TAB_LIST_KEY = "aws.tabList";

/** 열린 탭 하나 */
export type MenuTabType = {
  /** 탭 id. 메뉴 id와 같음. 홈 탭은 `HOME_MENU_TAB_ID` */
  tabId: string;

  /** 이 탭에서 마지막으로 연 주소 (예: `/system/user/detail`) */
  path: string;

  /** 이 탭의 화면이 넘겨받은 값. `navigate(url, { state })`의 `state` */
  state: unknown;

  /** 화면을 새로 그린 횟수. 메뉴를 다시 누르면 늘려 화면을 처음부터 다시 그림 */
  version: number;

  /** 저장하지 않은 변경이 있는지 여부. 탭을 닫거나 메뉴를 다시 누를 때 확인 창을 띄울 자리 */
  isDirty: boolean;

  /**
   * 이 탭을 떠날 때의 세로 스크롤 위치(px).
   *
   * 모든 탭이 페이지의 스크롤 하나를 같이 쓰므로, 탭으로 돌아왔을 때 되돌리려고 적어 둠. 새로고침 뒤에는 되살리지 않음
   */
  scrollY: number;
};

/** sessionStorage에 저장하는 탭 하나. 새로고침 뒤에 되살릴 값만 둠 */
type SavedTabType = Pick<MenuTabType, "tabId" | "path" | "state">;

/** 열린 탭의 상태 */
type MenuTabState = {
  /** 열린 탭 목록. 홈 탭이 항상 맨 앞 */
  tabList: MenuTabType[];

  /** 지금 보고 있는 탭의 id. 메뉴에 없는 주소(404)면 `null` */
  activeTabId: string | null;

  /** 메뉴나 탭을 눌러 곧 열릴 탭의 id. 같은 URL이 여러 메뉴에 있을 때 누른 메뉴를 고르는 데 씀 */
  selectedTabId: string | null;
};

/**
 * 새 탭을 만든다.
 *
 * @param tabId 탭 id
 * @param path 주소
 * @param state 넘겨받은 값
 * @returns 새 탭
 * - `tabId`: 탭 id
 * - `path`: 주소
 * - `state`: 넘겨받은 값
 * - `version`: 0
 * - `isDirty`: `false`
 * - `scrollY`: 0
 */
function buildTab(tabId: string, path: string, state: unknown): MenuTabType {
  return { tabId, path, state, version: 0, isDirty: false, scrollY: 0 };
}

/**
 * 새로고침이면 저장된 탭 목록을 되살린다. 아니면 홈 탭만 둔다.
 *
 * @returns 처음 탭 목록. 홈 탭이 맨 앞
 */
function buildInitialTabList(): MenuTabType[] {
  const homeTab = buildTab(HOME_MENU_TAB_ID, "/", null);

  // 저장 공간을 쓸 수 없거나 저장된 값이 깨졌어도 앱은 열리게 함
  try {
    const navigation = performance.getEntriesByType("navigation")[0] as
      PerformanceNavigationTiming | undefined;

    // 새로고침이 아님(주소 직접 입력, 링크, 북마크). 그 주소의 탭만 열리도록 저장된 탭을 버림
    if (navigation?.type !== "reload") return [homeTab];

    const savedList: unknown = JSON.parse(
      sessionStorage.getItem(TAB_LIST_KEY) ?? "[]",
    );

    // 저장된 값이 목록이 아니면 처음부터 시작
    if (!Array.isArray(savedList)) return [homeTab];

    const tabList = (savedList as SavedTabType[])
      .filter((saved) => saved.tabId !== HOME_MENU_TAB_ID)
      .map((saved) => buildTab(saved.tabId, saved.path, saved.state));

    return [homeTab, ...tabList];
  } catch {
    return [homeTab];
  }
}

/** 열린 탭의 상태. 화면 틀이 읽음 */
export const useMenuTabStore = create<MenuTabState>(() => ({
  tabList: buildInitialTabList(),
  activeTabId: null,
  selectedTabId: null,
}));

// 탭 목록이 바뀔 때마다 저장. 새로고침 뒤에 되살릴 값만 저장함
useMenuTabStore.subscribe((tabState) => {
  const savedList: SavedTabType[] = tabState.tabList.map((tab) => ({
    tabId: tab.tabId,
    path: tab.path,
    state: tab.state,
  }));

  sessionStorage.setItem(TAB_LIST_KEY, JSON.stringify(savedList));
});

/**
 * 다음에 바뀌는 주소를 이 탭의 것으로 정한다. 메뉴나 탭을 누른 뒤 이동하기 바로 전에 부른다.
 *
 * @param tabId 누른 메뉴 또는 탭의 id
 */
export function selectMenuTab(tabId: string) {
  useMenuTabStore.setState({ selectedTabId: tabId });
}

/**
 * 주소가 바뀌었을 때 그 주소를 가진 탭을 지금 탭으로 연다. 없으면 새로 만든다.
 *
 * @param tabId 열 탭의 id. 메뉴에 없는 주소(404)면 `null`
 * @param path 바뀐 주소
 * @param state 넘겨받은 값
 * @param isMobile 모바일 화면 여부. 모바일은 지금 탭과 홈 탭만 남김
 */
export function openMenuTab(
  tabId: string | null,
  path: string,
  state: unknown,
  isMobile: boolean,
) {
  // 메뉴에 없는 주소. 어느 탭도 아닌 화면(404)을 보여 줌
  if (tabId === null) {
    useMenuTabStore.setState({ activeTabId: null, selectedTabId: null });
    return;
  }

  const { tabList } = useMenuTabStore.getState();
  const hasTab = tabList.some((tab) => tab.tabId === tabId);

  // 처음 여는 메뉴면 맨 뒤에 탭을 붙이고, 이미 있으면 그 탭의 주소와 넘겨받은 값만 바꿈
  const nextTabList = hasTab
    ? tabList.map((tab) =>
        tab.tabId === tabId ? { ...tab, path, state } : tab,
      )
    : [...tabList, buildTab(tabId, path, state)];

  // 모바일은 탭이 없으므로 지금 화면 하나만 남김. 홈 탭은 항상 둠
  const visibleTabList = isMobile
    ? nextTabList.filter(
        (tab) => tab.tabId === tabId || tab.tabId === HOME_MENU_TAB_ID,
      )
    : nextTabList;

  useMenuTabStore.setState({
    tabList: visibleTabList,
    activeTabId: tabId,
    selectedTabId: null,
  });
}

/**
 * 탭의 화면을 처음부터 다시 그리게 한다. 메뉴를 다시 눌렀을 때 부른다.
 *
 * 새로 그린 화면이 맨 위부터 보이도록 스크롤 위치도 지운다. 열려 있지 않은 탭이면 아무것도 하지 않는다.
 *
 * @param tabId 다시 그릴 탭의 id
 */
export function resetMenuTab(tabId: string) {
  // TODO: 변경이 있는 탭(isDirty)이면 확인 창을 띄움. 문구와 정책은 첫 등록 화면에서 정함
  useMenuTabStore.setState(({ tabList }) => ({
    tabList: tabList.map((tab) =>
      tab.tabId === tabId
        ? { ...tab, version: tab.version + 1, isDirty: false, scrollY: 0 }
        : tab,
    ),
  }));
}

/**
 * 탭을 떠날 때의 스크롤 위치를 적어 둔다. 화면 틀이 다른 탭으로 옮기기 바로 전에 부른다.
 *
 * @param tabId 떠나는 탭의 id
 * @param scrollY 세로 스크롤 위치(px)
 */
export function setMenuTabScrollY(tabId: string, scrollY: number) {
  useMenuTabStore.setState(({ tabList }) => ({
    tabList: tabList.map((tab) =>
      tab.tabId === tabId ? { ...tab, scrollY } : tab,
    ),
  }));
}

/**
 * 지금 탭에 저장하지 않은 변경이 있는지 표시한다. 입력 화면이 값을 바꾸거나 저장했을 때 부른다.
 *
 * @param isDirty 저장하지 않은 변경이 있는지 여부
 */
export function setActiveMenuTabDirty(isDirty: boolean) {
  useMenuTabStore.setState(({ tabList, activeTabId }) => ({
    tabList: tabList.map((tab) =>
      tab.tabId === activeTabId ? { ...tab, isDirty } : tab,
    ),
  }));
}

/**
 * 탭 목록에서 남길 탭만 남긴다. 지금 탭이 닫히면 다음에 보여 줄 탭을 돌려준다.
 *
 * 홈 탭은 항상 남긴다.
 *
 * @param keepTabIdList 남길 탭 id 목록
 * @returns 지금 탭이 닫혔으면 이동할 탭, 지금 탭이 남았으면 `undefined`
 */
function filterTabList(keepTabIdList: string[]) {
  // TODO: 닫히는 탭 중 변경이 있는 탭(isDirty)이 있으면 확인 창을 띄움. 문구와 정책은 첫 등록 화면에서 정함
  const { tabList, activeTabId } = useMenuTabStore.getState();
  const nextTabList = tabList.filter(
    (tab) =>
      tab.tabId === HOME_MENU_TAB_ID || keepTabIdList.includes(tab.tabId),
  );

  useMenuTabStore.setState({ tabList: nextTabList });

  const isActiveKept = nextTabList.some((tab) => tab.tabId === activeTabId);

  // 지금 탭이 남았으면 화면을 옮기지 않음
  if (isActiveKept) return undefined;

  // 지금 탭이 닫힘. 원래 자리의 왼쪽에 남은 탭 중 가장 가까운 탭으로 옮김
  const activeIndex = tabList.findIndex((tab) => tab.tabId === activeTabId);
  const leftTabList = tabList
    .slice(0, activeIndex)
    .filter((tab) => nextTabList.includes(tab));

  return leftTabList.at(-1) ?? nextTabList[0];
}

/**
 * 탭 하나를 닫는다.
 *
 * @param tabId 닫을 탭의 id
 * @returns 지금 탭을 닫았으면 이동할 탭, 아니면 `undefined`
 */
export function closeMenuTab(tabId: string) {
  const { tabList } = useMenuTabStore.getState();
  const keepTabIdList = tabList
    .map((tab) => tab.tabId)
    .filter((id) => id !== tabId);

  return filterTabList(keepTabIdList);
}

/**
 * 이 탭의 왼쪽 탭을 모두 닫는다. 홈 탭은 닫지 않는다.
 *
 * @param tabId 기준 탭의 id
 * @returns 지금 탭을 닫았으면 이동할 탭, 아니면 `undefined`
 */
export function closeLeftMenuTabs(tabId: string) {
  const { tabList } = useMenuTabStore.getState();
  const index = tabList.findIndex((tab) => tab.tabId === tabId);
  const keepTabIdList = tabList.slice(index).map((tab) => tab.tabId);

  return filterTabList(keepTabIdList);
}

/**
 * 이 탭의 오른쪽 탭을 모두 닫는다.
 *
 * @param tabId 기준 탭의 id
 * @returns 지금 탭을 닫았으면 이동할 탭, 아니면 `undefined`
 */
export function closeRightMenuTabs(tabId: string) {
  const { tabList } = useMenuTabStore.getState();
  const index = tabList.findIndex((tab) => tab.tabId === tabId);
  const keepTabIdList = tabList.slice(0, index + 1).map((tab) => tab.tabId);

  return filterTabList(keepTabIdList);
}

/**
 * 홈 탭만 남기고 모두 닫는다.
 *
 * @returns 지금 탭을 닫았으면 이동할 탭(홈 탭), 아니면 `undefined`
 */
export function closeAllMenuTabs() {
  return filterTabList([]);
}
