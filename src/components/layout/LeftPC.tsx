/**
 * PC 왼쪽 메뉴를 정의한다.
 *
 * 로고, 접기 버튼, 메뉴 찾기 칸, 메뉴, 내 정보를 담는다. 대시보드는 메뉴가 아니므로 로고를 눌러 간다.
 * 펼치면 메뉴 트리(`MenuTreePC`)를, 접으면 아이콘 레일을 그리고, 레일 아이콘을 누르면 옆에 하위 메뉴 패널이 뜬다.
 */
import { useEffect, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { Link } from "react-router";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { Logo } from "@/components/layout/Logo";
import { MenuTreePC } from "@/components/layout/MenuTreePC";
import type { MenuType } from "@/features/system/menu/menuType";
import { ROUTES } from "@/router/routes";
import {
  openMenuSearch,
  toggleLeftCollapsed,
  useLayoutStore,
} from "@/components/layout/layoutStore";
import { findMenuChain, useMenuStore } from "@/components/layout/menuStore";
import {
  HOME_MENU_TAB_TITLE,
  useMenuTabStore,
} from "@/components/layout/menuTabStore";

/** `LeftPC`의 props */
type LeftPCProps = {
  /** 하위 메뉴가 없는 메뉴를 눌렀을 때 */
  onClickMenu: (menu: MenuType) => void;
};

/** 옆 패널에 띄운 메뉴 */
type FlyoutType = {
  /** 옆 패널에 하위 메뉴를 보여줄 메뉴 */
  menu: MenuType;

  /** 패널의 위쪽 위치(px). 누른 레일 아이콘의 높이에 맞춤 */
  top: number;
};

/** 메뉴 찾기 칸에 입력을 멈추고 트리를 걸러 낼 때까지 기다리는 시간(ms). 글자마다 트리가 바뀌지 않게 함 */
const FILTER_DELAY_MS = 250;

/** 레일 아이콘 버튼의 공통 클래스 */
const RAIL_BUTTON_CLASS =
  "mx-auto grid size-11 place-items-center rounded-control transition-colors";

/** 지금 화면의 메뉴이거나 그 상위 메뉴인 레일 아이콘 */
const RAIL_ACTIVE_CLASS = "bg-primary-soft text-primary";

/** 그 밖의 레일 아이콘 */
const RAIL_DEFAULT_CLASS =
  "text-text-muted hover:bg-surface-soft hover:text-text";

/**
 * PC 왼쪽 메뉴를 그린다.
 */
export function LeftPC({ onClickMenu }: LeftPCProps) {
  const isLeftCollapsed = useLayoutStore((state) => state.isLeftCollapsed);
  const menuList = useMenuStore((state) => state.menuList);
  const activeTabId = useMenuTabStore((state) => state.activeTabId);
  const activeChainIdList = findMenuChain(menuList, activeTabId ?? "").map(
    (menu) => menu.id,
  );
  const [flyout, setFlyout] = useState<FlyoutType | null>(null);
  const [keyword, setKeyword] = useState("");
  const [filterKeyword, setFilterKeyword] = useState("");
  const [prevActiveTabId, setPrevActiveTabId] = useState(activeTabId);

  // 화면을 옮기면 옆 패널을 닫음. 그리는 중에 state를 맞추는 React 권장 방식
  if (activeTabId !== prevActiveTabId) {
    setPrevActiveTabId(activeTabId);
    setFlyout(null);
  }

  useEffect(() => {
    // 입력을 멈추고 잠시 뒤에 트리를 걸러 냄. 그 전에 또 입력하면 앞의 것은 취소
    const timer = window.setTimeout(
      () => setFilterKeyword(keyword),
      FILTER_DELAY_MS,
    );

    return () => window.clearTimeout(timer);
  }, [keyword]);

  useEffect(() => {
    // 옆 패널이 닫혀 있으면 지켜볼 것이 없음
    if (!flyout) return;

    /**
     * 패널과 레일 밖을 누르면 패널을 닫는다.
     *
     * @param event 마우스 이벤트
     * @param event.target 누른 요소
     */
    function handleMouseDownDocument(event: globalThis.MouseEvent) {
      const target = event.target as Element;
      const isInside = target.closest("[data-left-pc]") !== null;

      // 패널이나 레일 안을 누르면 그대로 둠. 레일 아이콘을 다시 누르는 경우는 그 버튼이 처리함
      if (isInside) return;

      setFlyout(null);
    }

    /**
     * Esc를 누르면 패널을 닫는다.
     *
     * @param event 키보드 이벤트
     * @param event.key 누른 키
     */
    function handleKeyDownDocument(event: globalThis.KeyboardEvent) {
      // Esc가 아닌 키는 무시
      if (event.key !== "Escape") return;

      setFlyout(null);
    }

    document.addEventListener("mousedown", handleMouseDownDocument);
    document.addEventListener("keydown", handleKeyDownDocument);

    return () => {
      document.removeEventListener("mousedown", handleMouseDownDocument);
      document.removeEventListener("keydown", handleKeyDownDocument);
    };
  }, [flyout]);

  /**
   * 메뉴를 접거나 편다. 떠 있던 옆 패널은 닫는다.
   */
  function handleClickCollapse() {
    setFlyout(null);
    toggleLeftCollapsed();
  }

  /**
   * 레일 아이콘을 누르면 하위 메뉴가 있는 메뉴는 옆 패널을 열고, 없는 메뉴는 그 화면을 연다.
   *
   * @param menu 누른 메뉴
   * @param event 마우스 이벤트. 패널 위치를 누른 아이콘에 맞추는 데 씀
   */
  function handleClickRail(menu: MenuType, event: MouseEvent<HTMLElement>) {
    const hasChildren = Boolean(menu.children?.length);

    // 하위 메뉴가 없으면 바로 그 화면을 엶
    if (!hasChildren) {
      onClickMenu(menu);
      return;
    }

    // 같은 아이콘을 다시 누르면 닫음
    if (flyout?.menu.id === menu.id) {
      setFlyout(null);
      return;
    }

    const { top } = event.currentTarget.getBoundingClientRect();
    setFlyout({ menu, top });
  }

  /**
   * 옆 패널에서 메뉴를 누르면 패널을 닫고 그 화면을 연다.
   *
   * @param menu 누른 메뉴
   */
  function handleClickFlyoutMenu(menu: MenuType) {
    setFlyout(null);
    onClickMenu(menu);
  }

  /**
   * 메뉴 찾기 칸에서 Esc를 누르면 검색어를 지운다.
   *
   * @param event 키보드 이벤트
   * @param event.key 누른 키
   */
  function handleKeyDownKeyword(event: KeyboardEvent<HTMLInputElement>) {
    // Esc가 아닌 키는 입력으로 둠
    if (event.key !== "Escape") return;

    resetKeyword();
  }

  /**
   * 트리에서 메뉴를 누르면 검색어를 지우고 그 화면을 연다. 걸러 낸 트리를 원래대로 돌리기 위해서다.
   *
   * @param menu 누른 메뉴
   */
  function handleClickTreeMenu(menu: MenuType) {
    resetKeyword();
    onClickMenu(menu);
  }

  /**
   * 검색어를 지우고 트리를 바로 원래대로 돌린다. 지울 때는 기다리지 않는다.
   */
  function resetKeyword() {
    setKeyword("");
    setFilterKeyword("");
  }

  /**
   * 레일 아이콘 하나를 그린다.
   *
   * @param menu 메뉴
   * @returns 레일 아이콘 버튼
   */
  function renderRailButton(menu: MenuType) {
    const isActive = activeChainIdList.includes(menu.id);
    const isOpen = flyout?.menu.id === menu.id;

    return (
      <button
        key={menu.id}
        type="button"
        title={menu.label}
        aria-label={menu.label}
        className={`${RAIL_BUTTON_CLASS} ${isActive ? RAIL_ACTIVE_CLASS : RAIL_DEFAULT_CLASS} ${isOpen ? "bg-surface-soft" : ""}`}
        onClick={(event) => handleClickRail(menu, event)}
      >
        {/* 아이콘이 없는 메뉴는 메뉴 이름의 첫 글자로 대신함 */}
        <Icon
          name={menu.icon}
          size="lg"
          fallback={
            <span className="text-sm font-bold">{menu.label.charAt(0)}</span>
          }
        />
      </button>
    );
  }

  const flyoutParentLabel = flyout
    ? findMenuChain(menuList, flyout.menu.id).at(-2)?.label
    : undefined;

  return (
    <aside
      data-left-pc
      // 접고 펼 때 폭이 부드럽게 바뀜
      className={`sticky top-0 hidden h-dvh shrink-0 py-3.5 pl-3.5 transition-all duration-200 ease-out lg:block ${isLeftCollapsed ? "w-20" : "w-67"}`}
    >
      {/* 폭이 바뀌는 동안 넘치는 내용은 잘라 냄 */}
      <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-surface">
        {/* 펼치면 로고 줄 오른쪽 끝에 접기 버튼. 접으면 로고를 숨기고 펼치기 버튼만 둠 */}
        <div
          className={`flex items-center pt-4 pb-2.5 ${isLeftCollapsed ? "justify-center" : "px-4"}`}
        >
          {!isLeftCollapsed && (
            <Link to={ROUTES.HOME} aria-label={HOME_MENU_TAB_TITLE}>
              <Logo />
            </Link>
          )}
          <Button
            variant="line"
            size="sm"
            icon={isLeftCollapsed ? "chevron-right" : "chevron-left"}
            aria-label={isLeftCollapsed ? "메뉴 펼치기" : "메뉴 접기"}
            title={isLeftCollapsed ? "메뉴 펼치기" : "메뉴 접기"}
            className={isLeftCollapsed ? "" : "ml-auto"}
            onClick={handleClickCollapse}
          />
        </div>

        {/* 접으면 빠른 이동 아이콘만. 펴면 메뉴 찾기 칸(입력하면 트리를 걸러 냄)과 빠른 이동(Ctrl K) */}
        {isLeftCollapsed ? (
          <button
            type="button"
            aria-label="빠른 이동"
            title="빠른 이동 (Ctrl K)"
            className={`${RAIL_BUTTON_CLASS} mt-1.5 mb-1 border border-border bg-surface-soft text-text-subtle hover:border-border-strong`}
            onClick={openMenuSearch}
          >
            <Icon name="search" />
          </button>
        ) : (
          <div className="mx-3.5 mt-1.5 mb-1 flex h-9.5 items-center gap-2 rounded-control border border-border bg-surface-soft pr-1.5 pl-3 text-sm text-text-subtle focus-within:border-primary hover:border-border-strong">
            <Icon name="search" />
            <input
              value={keyword}
              placeholder="메뉴 찾기"
              aria-label="메뉴 찾기"
              className="min-w-0 flex-1 bg-transparent text-text outline-none placeholder:text-text-subtle"
              onChange={(event) => setKeyword(event.target.value)}
              onKeyDown={handleKeyDownKeyword}
            />

            {/* 검색어가 있으면 지우기 버튼, 없으면 빠른 이동 창을 여는 단축키 표시 */}
            {keyword ? (
              <Button
                variant="ghost"
                size="xs"
                icon="x"
                aria-label="검색어 지우기"
                onClick={resetKeyword}
              />
            ) : (
              <button
                type="button"
                title="빠른 이동 (Ctrl K)"
                className="rounded-md border border-border bg-surface px-1.5 py-0.5 text-xs font-semibold hover:border-border-strong hover:text-text-muted"
                onClick={openMenuSearch}
              >
                Ctrl K
              </button>
            )}
          </div>
        )}

        <nav
          aria-label="주 메뉴"
          className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-2.5 pt-1 pb-3"
        >
          {isLeftCollapsed ? (
            // 접힘: 2단계 메뉴를 아이콘으로. 1단계 그룹 사이는 선으로 나눔
            <div className="flex flex-col gap-1">
              {menuList.map((menu) =>
                // 하위 메뉴가 있는 1단계는 그룹. 선 다음에 2단계 메뉴를 아이콘으로 둠
                menu.children?.length ? (
                  <div key={menu.id} className="flex flex-col gap-1">
                    <hr className="mx-auto my-1.5 w-8 border-border" />
                    {menu.children.map((child) => renderRailButton(child))}
                  </div>
                ) : (
                  renderRailButton(menu)
                ),
              )}
            </div>
          ) : (
            // 펼침: 메뉴 트리. 검색어가 있으면 맞는 메뉴만
            <MenuTreePC
              menuList={menuList}
              keyword={filterKeyword}
              onClickMenu={handleClickTreeMenu}
            />
          )}
        </nav>

        {/* 내 정보. 로그인 기능이 생기면 채움. 접으면 얼굴 표시만 */}
        <div
          className={`mx-3.5 mb-3.5 flex items-center gap-2.5 border-t border-border pt-3 ${isLeftCollapsed ? "justify-center" : ""}`}
        >
          <span className="grid size-8.5 shrink-0 place-items-center rounded-full bg-primary-soft text-sm font-bold text-primary-ink">
            관
          </span>
          {!isLeftCollapsed && (
            <>
              <span className="min-w-0 flex-1 leading-tight">
                <b className="block truncate text-sm">관리자</b>
                <span className="text-xs text-text-subtle">로그인 전</span>
              </span>
              <Button
                variant="ghost"
                size="sm"
                icon="log-out"
                aria-label="로그아웃"
              />
            </>
          )}
        </div>
      </div>

      {/* 접힌 메뉴의 옆 패널. 누른 레일 아이콘 높이에 맞춰 띄움 */}
      {isLeftCollapsed && flyout && (
        <div
          className="fixed left-23 z-30 w-60 rounded-2xl border border-border bg-surface p-2 shadow-layer"
          style={{ top: Math.max(12, flyout.top - 10) }}
        >
          <div className="mb-1 border-b border-border px-2.5 pt-1 pb-2">
            <small className="block text-xs text-text-subtle">
              {flyoutParentLabel}
            </small>
            <b className="text-sm">{flyout.menu.label}</b>
          </div>
          <MenuTreePC
            menuList={flyout.menu.children ?? []}
            depth={3}
            onClickMenu={handleClickFlyoutMenu}
          />
        </div>
      )}
    </aside>
  );
}
