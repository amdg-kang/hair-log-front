/**
 * PC 왼쪽 메뉴의 메뉴 트리를 정의한다.
 *
 * 그룹 하나의 메뉴를 2단계부터 그린다. 2단계는 아이콘 메뉴(한 번에 하나만 펼침), 3~5단계는 하위 메뉴(여러 개 펼침)다.
 */
import { useState } from "react";
import type { ReactNode } from "react";
import { Badge } from "@/components/common/Badge";
import { Icon } from "@/components/common/Icon";
import { MenuItemPC } from "@/components/layout/MenuItemPC";
import type { MenuType } from "@/features/system/menu/menuType";
import { findMenuChain, useMenuStore } from "@/components/layout/menuStore";
import { useMenuTabStore } from "@/components/layout/menuTabStore";

/** `MenuTreePC`의 props */
type MenuTreePCProps = {
  /** 그릴 2단계 메뉴 목록 */
  menuList: MenuType[];

  /** 하위 메뉴가 없는 메뉴를 눌렀을 때 */
  onClickMenu: (menu: MenuType) => void;
};

/** 3~5단계 메뉴의 공통 클래스 */
const LOWER_ITEM_CLASS =
  "flex h-9 w-full items-center gap-2 rounded-lg px-2.5 text-left text-sm whitespace-nowrap transition-colors";

/** 지금 화면의 메뉴 */
const ACTIVE_CLASS = "bg-primary-soft font-semibold text-primary-ink";

/** 지금 화면의 메뉴를 품은 상위 메뉴 */
const ANCESTOR_CLASS = "font-semibold text-text hover:bg-surface-soft";

/** 그 밖의 메뉴 */
const DEFAULT_CLASS = "text-text-muted hover:bg-surface-soft hover:text-text";

/**
 * 메뉴 트리를 그린다. 지금 화면의 메뉴는 강조하고, 그 상위 메뉴는 펼쳐 둔다.
 */
export function MenuTreePC({ menuList, onClickMenu }: MenuTreePCProps) {
  const allMenuList = useMenuStore((state) => state.menuList);
  const activeTabId = useMenuTabStore((state) => state.activeTabId);
  const activeChain = findMenuChain(allMenuList, activeTabId ?? "");
  const activeChainIdList = activeChain.map((menu) => menu.id);

  // 지금 화면까지의 2단계, 3~4단계 메뉴는 펼친 채로 시작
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
   * 하위 메뉴가 있는 메뉴를 펼치거나 접는다. 2단계는 하나만, 3~4단계는 여러 개를 펼친다.
   *
   * @param menuId 메뉴 id
   * @param menuDepth 메뉴의 단계
   */
  function toggleMenu(menuId: string, menuDepth: number) {
    // 2단계는 한 번에 하나만 펼침
    if (menuDepth === 2) {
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
   * 3~5단계 메뉴의 강조 클래스를 고른다.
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
   * 메뉴 하나와 그 하위 메뉴를 그린다. 하위 메뉴는 펼쳤을 때만 보인다.
   *
   * @param menu 메뉴
   * @param menuDepth 메뉴의 단계
   * @returns 메뉴
   */
  function renderMenu(menu: MenuType, menuDepth: number): ReactNode {
    const childList = menu.children ?? [];
    const hasChildren = childList.length > 0;
    const isUpper = menuDepth === 2;
    const isOpen = isUpper
      ? openUpperId === menu.id
      : openLowerIdList.includes(menu.id);

    /**
     * 하위 메뉴가 있으면 펼치고 접기만 하고, 없으면 그 메뉴의 화면을 연다.
     */
    function handleClick() {
      // 하위 메뉴가 있는 메뉴는 열 화면이 없음
      if (hasChildren) {
        toggleMenu(menu.id, menuDepth);
        return;
      }

      onClickMenu(menu);
    }

    // 하위 메뉴가 있는 메뉴만 펼침 화살표
    const arrow = hasChildren && (
      <span className={`ml-auto transition ${isOpen ? "rotate-90" : ""}`}>
        <Icon name="chevron-right" size="sm" />
      </span>
    );

    return (
      <div key={menu.id}>
        {isUpper ? (
          <MenuItemPC
            label={menu.label}
            icon={menu.icon}
            active={menu.id === activeTabId}
            onClick={handleClick}
          >
            {arrow}

            {/* 건수가 있는 메뉴만 배지 */}
            {menu.count && (
              <Badge color="primary" className="ml-auto">
                {menu.count}
              </Badge>
            )}
          </MenuItemPC>
        ) : (
          <button
            type="button"
            className={`${LOWER_ITEM_CLASS} ${getStateClass(menu.id)}`}
            onClick={handleClick}
          >
            {menu.icon && <Icon name={menu.icon} />}
            <span className="truncate">{menu.label}</span>
            {arrow}
          </button>
        )}

        {/* 하위 메뉴가 있는 메뉴만 펼침 영역. 접으면 높이 0으로 숨기고 Tab으로 가지 않음 */}
        {hasChildren && (
          <div
            className={`collapsible ${isOpen ? "collapsible-open" : ""}`}
            inert={!isOpen}
          >
            <div>
              {/* 한 단계마다 세로선 안쪽으로 들여 씀 */}
              <div
                className={`border-l border-border pl-3 ${isUpper ? "my-0.5 ml-6" : "ml-3"}`}
              >
                {childList.map((child) => renderMenu(child, menuDepth + 1))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return menuList.map((menu) => renderMenu(menu, 2));
}
