/**
 * PC 상단 막대 아래의 열린 메뉴 탭을 정의한다.
 *
 * 탭을 누르면 그 탭에서 마지막으로 보던 화면으로 간다. 우클릭하면 왼쪽 탭 닫기, 오른쪽 탭 닫기, 전체 닫기가 뜬다.
 * 홈(대시보드) 탭은 맨 앞에 고정되고 닫을 수 없다.
 * 탭 줄은 스크롤바 없이 마우스로 끌어 가로로 스크롤한다. 탭이 줄을 넘치면 좌우 화살표로 이전·다음 탭으로 옮긴다.
 */
import { useEffect, useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";
import { useNavigate } from "react-router";
import { Icon } from "@/components/common/Icon";
import { findMenu, useMenuStore } from "@/components/layout/menuStore";
import {
  closeAllMenuTabs,
  closeLeftMenuTabs,
  closeRightMenuTabs,
  closeMenuTab,
  HOME_MENU_TAB_ID,
  HOME_MENU_TAB_TITLE,
  selectMenuTab,
  useMenuTabStore,
} from "@/components/layout/menuTabStore";
import type { MenuTabType } from "@/components/layout/menuTabStore";

/** 끌기로 볼 마우스 이동 거리(px). 이보다 적게 움직이면 탭 누르기로 봄 */
const TAB_DRAG_THRESHOLD = 5;

/** 탭 줄을 마우스로 끄는 중의 상태 */
type TabDragType = {
  /** 누르기 시작한 마우스의 가로 위치(px) */
  startX: number;

  /** 누르기 시작할 때 탭 줄의 가로 스크롤 위치(px) */
  startScrollLeft: number;

  /** 끌기로 본 거리만큼 움직였는지 여부 */
  isDragging: boolean;
};

/** 우클릭 메뉴를 띄운 위치와 대상 탭 */
type TabMenuType = {
  /** 우클릭한 탭의 id */
  tabId: string;

  /** 마우스의 가로 위치(px) */
  x: number;

  /** 마우스의 세로 위치(px) */
  y: number;
};

/** `TabContextMenu`의 props */
type TabContextMenuProps = {
  /** 우클릭 메뉴를 띄운 위치와 대상 탭 */
  tabMenu: TabMenuType;

  /** 메뉴를 닫을 때 */
  onClose: () => void;

  /**
   * 닫기를 골랐을 때. 지금 탭이 닫혔으면 이동할 탭을 넘김
   *
   * @param nextTab 이동할 탭. 지금 탭이 남았으면 `undefined`
   */
  onCloseTab: (nextTab: MenuTabType | undefined) => void;
};

/**
 * 탭을 우클릭했을 때 뜨는 메뉴를 그린다. 바깥을 누르거나 Esc를 누르면 닫힌다.
 */
function TabContextMenu({ tabMenu, onClose, onCloseTab }: TabContextMenuProps) {
  useEffect(() => {
    /**
     * Esc를 누르면 메뉴를 닫는다.
     *
     * @param event 키보드 이벤트
     * @param event.key 누른 키
     */
    function handleKeyDownDocument(event: KeyboardEvent) {
      // Esc가 아닌 키는 무시
      if (event.key !== "Escape") return;

      onClose();
    }

    document.addEventListener("mousedown", onClose);
    document.addEventListener("keydown", handleKeyDownDocument);

    return () => {
      document.removeEventListener("mousedown", onClose);
      document.removeEventListener("keydown", handleKeyDownDocument);
    };
  }, [onClose]);

  /** 우클릭 메뉴의 항목 */
  const itemList = [
    { label: "왼쪽 탭 닫기", close: closeLeftMenuTabs },
    { label: "오른쪽 탭 닫기", close: closeRightMenuTabs },
    { label: "전체 닫기", close: closeAllMenuTabs },
  ];

  return (
    <ul
      role="menu"
      className="fixed z-50 min-w-36 rounded-xl border border-border bg-surface p-1 shadow-layer"
      style={{ left: tabMenu.x, top: tabMenu.y }}
      // 메뉴 안을 누를 때는 바깥 누르기로 보지 않음
      onMouseDown={(event) => event.stopPropagation()}
    >
      {itemList.map((item) => (
        <li key={item.label}>
          <button
            type="button"
            role="menuitem"
            className="w-full rounded-lg px-3 py-2 text-left text-sm text-text-muted hover:bg-surface-soft hover:text-text"
            onClick={() => {
              const nextTab = item.close(tabMenu.tabId);
              onClose();
              onCloseTab(nextTab);
            }}
          >
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

/**
 * 열린 메뉴 탭을 그린다. 모바일에서는 그리지 않는다.
 */
export function MenuTabPC() {
  const navigate = useNavigate();
  const menuList = useMenuStore((state) => state.menuList);
  const tabList = useMenuTabStore((state) => state.tabList);
  const activeTabId = useMenuTabStore((state) => state.activeTabId);
  const [tabMenu, setTabMenu] = useState<TabMenuType | null>(null);
  const [isTabOverflow, setIsTabOverflow] = useState(false);
  const activeTabRef = useRef<HTMLDivElement>(null);
  const tabScrollRef = useRef<HTMLDivElement>(null);
  const tabDragRef = useRef<TabDragType | null>(null);
  const isTabDraggedRef = useRef(false);

  /** 그릴 탭. 메뉴가 없는 탭(지워진 메뉴)은 화면 틀이 닫으므로 뺌 */
  const visibleTabList = tabList.filter(
    (tab) =>
      tab.tabId === HOME_MENU_TAB_ID || findMenu(menuList, tab.tabId) != null,
  );

  const activeTabIndex = visibleTabList.findIndex(
    (tab) => tab.tabId === activeTabId,
  );

  /** 왼쪽 화살표로 옮겨 갈 탭. 맨 앞 탭이면 `undefined` */
  const prevTab = visibleTabList[activeTabIndex - 1];

  /** 오른쪽 화살표로 옮겨 갈 탭. 맨 뒤 탭이면 `undefined` */
  const nextTab = visibleTabList[activeTabIndex + 1];

  useEffect(() => {
    // 지금 탭이 가려져 있으면 보이도록 가로로 스크롤
    activeTabRef.current?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  }, [activeTabId]);

  useEffect(() => {
    const tabScroll = tabScrollRef.current;

    // 탭 줄을 그리기 전에는 잴 것이 없음
    if (!tabScroll) return;

    // 창 폭이 바뀌거나 탭이 열리고 닫힐 때 탭이 줄을 넘치는지 다시 잼. 관찰을 시작하면 한 번 바로 불림
    const observer = new ResizeObserver(() =>
      setIsTabOverflow(tabScroll.scrollWidth > tabScroll.clientWidth),
    );
    observer.observe(tabScroll);

    return () => observer.disconnect();
  }, [tabList, menuList]);

  /**
   * 탭으로 옮긴다. 그 탭에서 마지막으로 보던 화면과 넘겨받은 값으로 연다.
   *
   * @param tab 옮겨 갈 탭
   * @param tab.tabId 탭 id
   * @param tab.path 마지막으로 보던 주소
   * @param tab.state 넘겨받은 값
   */
  function moveToTab(tab: MenuTabType) {
    selectMenuTab(tab.tabId);
    navigate(tab.path, { state: tab.state });
  }

  /**
   * 탭을 누르면 그 탭으로 옮긴다.
   *
   * @param tab 누른 탭
   */
  function handleClickTab(tab: MenuTabType) {
    // 이미 보고 있는 탭이면 옮길 것이 없음
    if (tab.tabId === activeTabId) return;

    moveToTab(tab);
  }

  /**
   * 탭을 닫은 뒤, 지금 탭이 닫혔으면 다른 탭으로 옮긴다.
   *
   * @param nextTab 이동할 탭. 지금 탭이 남았으면 `undefined`
   */
  function handleCloseTab(nextTab: MenuTabType | undefined) {
    // 지금 탭이 남았으면 화면을 옮기지 않음
    if (!nextTab) return;

    moveToTab(nextTab);
  }

  /**
   * 탭의 닫기(×)를 누르면 그 탭을 닫는다.
   *
   * @param tab 닫을 탭
   * @param event 마우스 이벤트. 탭 누르기로 번지지 않게 막음
   */
  function handleClose(tab: MenuTabType, event: MouseEvent) {
    event.stopPropagation();
    handleCloseTab(closeMenuTab(tab.tabId));
  }

  /**
   * 탭을 우클릭하면 브라우저 메뉴 대신 탭 메뉴를 띄운다.
   *
   * @param tab 우클릭한 탭
   * @param event 마우스 이벤트. 메뉴 위치에 씀
   */
  function handleContextMenuTab(tab: MenuTabType, event: MouseEvent) {
    event.preventDefault();
    setTabMenu({ tabId: tab.tabId, x: event.clientX, y: event.clientY });
  }

  /**
   * 우클릭 메뉴를 닫는다.
   */
  function closeTabMenu() {
    setTabMenu(null);
  }

  /**
   * 왼쪽 화살표를 누르면 이전 탭으로 옮긴다.
   */
  function handleClickPrevTab() {
    // 맨 앞 탭이면 옮길 탭이 없음 (버튼이 비활성이지만 타입을 좁히려고 검사)
    if (!prevTab) return;

    moveToTab(prevTab);
  }

  /**
   * 오른쪽 화살표를 누르면 다음 탭으로 옮긴다.
   */
  function handleClickNextTab() {
    // 맨 뒤 탭이면 옮길 탭이 없음 (버튼이 비활성이지만 타입을 좁히려고 검사)
    if (!nextTab) return;

    moveToTab(nextTab);
  }

  /**
   * 탭 줄을 마우스 왼쪽 버튼으로 누르면 끌기를 준비한다.
   *
   * @param event 포인터 이벤트
   * @param event.pointerType 마우스·터치·펜 구분
   * @param event.button 누른 버튼
   * @param event.clientX 마우스의 가로 위치
   * @param event.currentTarget 탭 줄
   */
  function handlePointerDownTabScroll(event: PointerEvent<HTMLDivElement>) {
    isTabDraggedRef.current = false;

    // 터치는 브라우저가 밀어서 스크롤하고, 오른쪽 버튼은 우클릭 메뉴에 씀
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    tabDragRef.current = {
      startX: event.clientX,
      startScrollLeft: event.currentTarget.scrollLeft,
      isDragging: false,
    };
  }

  /**
   * 누른 채 움직이면 움직인 만큼 탭 줄을 가로로 스크롤한다.
   *
   * @param event 포인터 이벤트
   * @param event.clientX 마우스의 가로 위치
   * @param event.pointerId 포인터 id
   * @param event.currentTarget 탭 줄
   */
  function handlePointerMoveTabScroll(event: PointerEvent<HTMLDivElement>) {
    const tabDrag = tabDragRef.current;

    // 누르지 않고 움직이는 중이면 할 일이 없음
    if (!tabDrag) return;

    const moveX = event.clientX - tabDrag.startX;

    // 조금 움직인 것은 탭 누르기로 봄
    if (!tabDrag.isDragging && Math.abs(moveX) < TAB_DRAG_THRESHOLD) return;

    // 끌기를 시작할 때 마우스를 탭 줄에 묶어, 줄 밖으로 나가도 계속 끌리고 뗄 때 탭이 눌리지 않게 함
    if (!tabDrag.isDragging) {
      tabDrag.isDragging = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    event.currentTarget.scrollLeft = tabDrag.startScrollLeft - moveX;
  }

  /**
   * 마우스를 떼면 끌기를 끝낸다.
   */
  function handlePointerUpTabScroll() {
    isTabDraggedRef.current = tabDragRef.current?.isDragging ?? false;
    tabDragRef.current = null;
  }

  /**
   * 끈 뒤에 따라오는 누르기는 탭과 닫기(×)로 보내지 않는다.
   *
   * @param event 마우스 이벤트
   */
  function handleClickCaptureTabScroll(event: MouseEvent) {
    // 끌지 않고 누른 것이면 탭 누르기 그대로 둠
    if (!isTabDraggedRef.current) return;

    isTabDraggedRef.current = false;
    event.stopPropagation();
  }

  return (
    <>
      {/* 스크롤해도 Header 바로 아래(Header 높이 h-17)에 붙어 있음. 바탕은 Header와 같음 */}
      <div className="sticky top-17 z-10 -mx-7 hidden bg-bg px-7 pb-4 lg:block">
        <div className="flex items-center gap-2 rounded-control border border-border bg-surface p-1 shadow-surface">
          {/* 탭이 줄을 넘칠 때만 이전 탭 화살표를 둠 */}
          {isTabOverflow && (
            <button
              type="button"
              aria-label="이전 탭"
              title="이전 탭"
              disabled={!prevTab}
              className="grid size-8 shrink-0 place-items-center rounded-lg text-text-muted hover:bg-surface-soft hover:text-text disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-text-muted"
              onClick={handleClickPrevTab}
            >
              <Icon name="chevron-left" />
            </button>
          )}

          {/* 스크롤바는 숨기고 마우스로 끌어 스크롤함 */}
          <div
            ref={tabScrollRef}
            className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            onPointerDown={handlePointerDownTabScroll}
            onPointerMove={handlePointerMoveTabScroll}
            onPointerUp={handlePointerUpTabScroll}
            onPointerCancel={handlePointerUpTabScroll}
            onClickCapture={handleClickCaptureTabScroll}
          >
            {visibleTabList.map((tab) => {
              const isHome = tab.tabId === HOME_MENU_TAB_ID;
              const menu = isHome ? undefined : findMenu(menuList, tab.tabId);
              const isActive = tab.tabId === activeTabId;
              const title = menu?.label ?? HOME_MENU_TAB_TITLE;

              return (
                <div
                  key={tab.tabId}
                  ref={isActive ? activeTabRef : undefined}
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={0}
                  className={`group flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-3 text-sm whitespace-nowrap select-none ${isActive ? "bg-primary-soft font-semibold text-primary-ink" : "text-text-muted hover:bg-surface-soft hover:text-text"}`}
                  onClick={() => handleClickTab(tab)}
                  onKeyDown={(event) => {
                    // Enter로도 탭을 옮길 수 있게 함
                    if (event.key === "Enter") handleClickTab(tab);
                  }}
                  onContextMenu={(event) => handleContextMenuTab(tab, event)}
                >
                  {/* 홈 탭은 이름 대신 홈 아이콘만 두어 고정 탭임을 드러냄. 이름은 마우스를 올리면 보임 */}
                  {isHome ? (
                    <span title={title} aria-label={title} className="flex">
                      <Icon name="house" />
                    </span>
                  ) : (
                    title
                  )}

                  {/* 홈 탭은 닫을 수 없음 */}
                  {!isHome && (
                    <button
                      type="button"
                      aria-label={`${title} 탭 닫기`}
                      className={`-mr-1 grid size-5 place-items-center rounded ${isActive ? "text-primary-ink/70 hover:bg-primary-soft-hover hover:text-primary-ink" : "text-text-subtle hover:bg-surface-strong hover:text-text"}`}
                      onClick={(event) => handleClose(tab, event)}
                    >
                      <Icon name="x" size="xs" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* 탭이 줄을 넘칠 때만 다음 탭 화살표를 둠 */}
          {isTabOverflow && (
            <button
              type="button"
              aria-label="다음 탭"
              title="다음 탭"
              disabled={!nextTab}
              className="grid size-8 shrink-0 place-items-center rounded-lg text-text-muted hover:bg-surface-soft hover:text-text disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-text-muted"
              onClick={handleClickNextTab}
            >
              <Icon name="chevron-right" />
            </button>
          )}

          <button
            type="button"
            className="shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold text-text-muted hover:bg-surface-soft hover:text-text"
            onClick={() => handleCloseTab(closeAllMenuTabs())}
          >
            전체 닫기
          </button>
        </div>
      </div>

      {/* 우클릭한 탭이 있을 때만 메뉴를 띄움. 띠(z-10) 안에 두면 z-index가 띠 안에서만 견주어져 Header에 가릴 수 있으므로 밖에 둠 */}
      {tabMenu && (
        <TabContextMenu
          tabMenu={tabMenu}
          onClose={closeTabMenu}
          onCloseTab={handleCloseTab}
        />
      )}
    </>
  );
}
