/**
 * PC 왼쪽 메뉴의 메뉴 트리를 정의한다.
 *
 * 1단계는 그룹 제목(누르면 접고 폄), 2단계는 아이콘 메뉴(한 번에 하나만 펼침), 3~5단계는 하위 메뉴(여러 개 펼침)다.
 * 접힌 왼쪽 메뉴의 옆 패널도 이 트리로 3단계부터 그린다.
 * 검색어를 넘기면 이름이 맞는 메뉴를 상위 메뉴(1단계 그룹 포함)와 함께 모두 펼쳐 그린다.
 */
import { useState } from "react";
import type { ReactNode } from "react";
import { Icon } from "@/components/common/Icon";
import type { MenuType } from "@/features/system/menu/menuType";
import { findMenuChain, useMenuStore } from "@/components/layout/menuStore";
import { useMenuTabStore } from "@/components/layout/menuTabStore";

/** `MenuTreePC`의 props */
type MenuTreePCProps = {
  /** 그릴 메뉴 목록 */
  menuList: MenuType[];

  /** `menuList`가 있는 단계. 기본 1. 옆 패널은 3부터 그림 */
  depth?: number;

  /** 메뉴 찾기 검색어. 있으면 이름이 맞는 메뉴와 그 상위 메뉴만 모두 펼쳐 그림 */
  keyword?: string;

  /** 하위 메뉴가 없는 메뉴를 눌렀을 때 */
  onClickMenu: (menu: MenuType) => void;
};

/** 1~2단계 메뉴의 공통 클래스 */
const UPPER_ITEM_CLASS =
  "flex h-10 w-full items-center gap-3 rounded-control px-2.5 text-left text-sm font-medium whitespace-nowrap transition-colors";

/** 3~5단계 메뉴의 공통 클래스 */
const LOWER_ITEM_CLASS =
  "flex h-8.5 w-full items-center gap-2 rounded-lg px-2.5 text-left text-sm whitespace-nowrap transition-colors";

/** 지금 화면의 메뉴 */
const ACTIVE_CLASS = "bg-primary-soft font-semibold text-primary-ink";

/** 지금 화면의 메뉴를 품은 상위 메뉴 */
const ANCESTOR_CLASS = "font-semibold text-text hover:bg-surface-soft";

/** 그 밖의 메뉴 */
const DEFAULT_CLASS = "text-text-muted hover:bg-surface-soft hover:text-text";

/**
 * 이름에 검색어가 들어 있는 메뉴만 남긴다. 트리 구조는 그대로 둔다.
 *
 * 맞는 메뉴는 하위 메뉴까지 모두 남기고, 하위에 맞는 메뉴가 있는 메뉴는 그 하위만 품은 채로 남긴다.
 * 대소문자는 구분하지 않는다.
 *
 * @param menuList 메뉴 트리
 * @param lowerKeyword 소문자로 바꾼 검색어
 * @returns 걸러 낸 메뉴 트리
 */
function filterMenuTree(
  menuList: MenuType[],
  lowerKeyword: string,
): MenuType[] {
  return menuList.flatMap((menu) => {
    // 이름이 맞으면 하위 메뉴까지 모두 보여줌
    if (menu.label.toLowerCase().includes(lowerKeyword)) return [menu];

    const childList = filterMenuTree(menu.children ?? [], lowerKeyword);

    // 하위에 맞는 메뉴가 있으면 어디에 있는지 보이도록 상위 메뉴로 남김
    if (childList.length > 0) return [{ ...menu, children: childList }];

    return [];
  });
}

/**
 * 메뉴 트리를 그린다. 지금 화면의 메뉴는 강조하고, 그 상위 메뉴는 펼쳐 둔다.
 */
export function MenuTreePC({
  menuList,
  depth = 1,
  keyword = "",
  onClickMenu,
}: MenuTreePCProps) {
  const lowerKeyword = keyword.trim().toLowerCase();
  const isFiltering = lowerKeyword !== "";
  const visibleMenuList = isFiltering
    ? filterMenuTree(menuList, lowerKeyword)
    : menuList;
  const allMenuList = useMenuStore((state) => state.menuList);
  const activeTabId = useMenuTabStore((state) => state.activeTabId);
  const activeChain = findMenuChain(allMenuList, activeTabId ?? "");
  const activeChainIdList = activeChain.map((menu) => menu.id);

  // 지금 화면까지의 2단계, 3~4단계 메뉴는 펼친 채로 시작
  const [collapsedGroupIdList, setCollapsedGroupIdList] = useState<string[]>(
    [],
  );
  const [openUpperId, setOpenUpperId] = useState<string | null>(
    activeChain[1]?.id ?? null,
  );
  const [openLowerIdList, setOpenLowerIdList] = useState(
    activeChainIdList.slice(2, -1),
  );
  const [prevActiveTabId, setPrevActiveTabId] = useState(activeTabId);

  // 지금 화면이 바뀌면 그 메뉴가 보이도록 상위 메뉴를 펼침. 그리는 중에 state를 맞추는 React 권장 방식
  if (activeTabId !== prevActiveTabId) {
    setPrevActiveTabId(activeTabId);

    // 메뉴에 있는 화면일 때만 펼침. 홈과 404는 펼칠 메뉴가 없음
    if (activeChain[1]) setOpenUpperId(activeChain[1].id);

    const lowerIdList = activeChainIdList.slice(2, -1);
    setOpenLowerIdList((idList) => [...new Set([...idList, ...lowerIdList])]);
  }

  /**
   * 1단계 그룹을 접거나 편다.
   *
   * @param menuId 그룹 메뉴의 id
   */
  function toggleGroup(menuId: string) {
    setCollapsedGroupIdList((idList) =>
      idList.includes(menuId)
        ? idList.filter((id) => id !== menuId)
        : [...idList, menuId],
    );
  }

  /**
   * 하위 메뉴가 있는 메뉴를 펼치거나 접는다. 2단계는 하나만, 3~4단계는 여러 개를 펼친다.
   *
   * @param menuId 메뉴 id
   * @param menuDepth 메뉴의 단계
   */
  function toggleMenu(menuId: string, menuDepth: number) {
    // 2단계는 한 번에 하나만 펼침
    if (menuDepth <= 2) {
      setOpenUpperId((openId) => (openId === menuId ? null : menuId));
      return;
    }

    setOpenLowerIdList((idList) =>
      idList.includes(menuId)
        ? idList.filter((id) => id !== menuId)
        : [...idList, menuId],
    );
  }

  /**
   * 메뉴의 강조 클래스를 고른다.
   *
   * @param menuId 메뉴 id
   * @returns 지금 화면의 메뉴, 그 상위 메뉴, 그 밖의 메뉴에 맞는 클래스
   */
  function getStateClass(menuId: string) {
    // 지금 화면의 메뉴
    if (menuId === activeTabId) return ACTIVE_CLASS;

    // 지금 화면의 메뉴를 품은 상위 메뉴
    if (activeChainIdList.includes(menuId)) return ANCESTOR_CLASS;

    return DEFAULT_CLASS;
  }

  /**
   * 1단계 그룹 하나를 그린다. 제목을 누르면 접고 편다.
   *
   * @param menu 그룹 메뉴
   * @param childList 그룹의 하위 메뉴
   * @returns 그룹
   */
  function renderGroup(menu: MenuType, childList: MenuType[]): ReactNode {
    // 찾는 중에는 맞는 메뉴가 보이도록 모든 그룹을 폄
    const isCollapsed = !isFiltering && collapsedGroupIdList.includes(menu.id);

    // 지금 화면이 든 그룹은 제목을 강조색으로
    const isActiveGroup = activeChainIdList.includes(menu.id);

    return (
      // 그룹 사이는 선으로 나눔. 접힌 레일의 그룹 구분선과 같은 방식
      <section
        key={menu.id}
        className="mt-2.5 not-first:border-t not-first:border-border not-first:pt-2.5"
      >
        <button
          type="button"
          className={`group flex w-full items-center px-2.5 pt-2 pb-1.5 text-xs font-bold tracking-wide ${isActiveGroup ? "text-primary-ink" : "text-text"}`}
          onClick={() => toggleGroup(menu.id)}
        >
          {menu.label}

          {/* 접은 그룹은 화살표가 항상 보이고, 펼친 그룹은 마우스를 올렸을 때만 보임 */}
          <span
            className={`ml-auto transition ${isCollapsed ? "-rotate-90" : "opacity-0 group-hover:opacity-100"}`}
          >
            <Icon name="chevron-down" size="sm" />
          </span>
        </button>

        {/* 접은 그룹은 하위 메뉴를 높이 0으로 숨김. 숨긴 메뉴는 Tab으로 가지 않음 */}
        <div
          className={`collapsible ${isCollapsed ? "" : "collapsible-open"}`}
          inert={isCollapsed}
        >
          <div>{childList.map((child) => renderMenu(child, 2))}</div>
        </div>
      </section>
    );
  }

  /**
   * 메뉴 하나와 그 하위 메뉴를 그린다. 하위 메뉴는 펼쳤을 때만 보인다.
   *
   * @param menu 메뉴
   * @param menuDepth 메뉴의 단계
   * @returns 메뉴
   */
  function renderMenu(menu: MenuType, menuDepth: number): ReactNode {
    const childList = menu.children ?? [];
    const hasChildren = childList.length > 0;

    // 하위 메뉴가 있는 1단계는 그룹 제목으로 그림
    if (menuDepth === 1 && hasChildren) return renderGroup(menu, childList);

    const isUpper = menuDepth <= 2;
    const isOpenByUser = isUpper
      ? openUpperId === menu.id
      : openLowerIdList.includes(menu.id);

    // 찾는 중에는 맞는 메뉴가 보이도록 모든 메뉴를 폄
    const isOpen = isFiltering || isOpenByUser;
    const itemClass = isUpper ? UPPER_ITEM_CLASS : LOWER_ITEM_CLASS;

    return (
      <div key={menu.id}>
        <button
          type="button"
          className={`${itemClass} ${getStateClass(menu.id)}`}
          // 하위 메뉴가 있으면 펼치고 접기만 함. 없으면 그 메뉴의 화면을 엶
          onClick={() =>
            hasChildren ? toggleMenu(menu.id, menuDepth) : onClickMenu(menu)
          }
        >
          {/* 아이콘이 지정된 메뉴만 아이콘을 그림 */}
          {menu.icon && <Icon name={menu.icon} size="lg" />}

          <span className="truncate">{menu.label}</span>

          {/* 하위 메뉴가 있는 메뉴만 펼침 화살표 */}
          {hasChildren && (
            <span
              className={`ml-auto text-text-subtle transition ${isOpen ? "rotate-90" : ""}`}
            >
              <Icon name="chevron-right" size="sm" />
            </span>
          )}
        </button>

        {/* 하위 메뉴가 있는 메뉴만 펼침 영역. 접으면 높이 0으로 숨기고 Tab으로 가지 않음 */}
        {hasChildren && (
          <div
            className={`collapsible ${isOpen ? "collapsible-open" : ""}`}
            inert={!isOpen}
          >
            <div>
              {/* 한 단계마다 세로선 안쪽으로 들여 씀 */}
              <div
                className={`border-l border-border pl-3 ${isUpper ? "my-0.5 ml-5" : "ml-3"}`}
              >
                {childList.map((child) => renderMenu(child, menuDepth + 1))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 찾는 중인데 맞는 메뉴가 없으면 안내만
  if (isFiltering && visibleMenuList.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-text-subtle">
        찾는 메뉴가 없어요.
      </p>
    );
  }

  return <div>{visibleMenuList.map((menu) => renderMenu(menu, depth))}</div>;
}
