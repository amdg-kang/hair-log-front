/**
 * 빠른 이동 창을 정의한다.
 *
 * 메뉴 이름으로 메뉴를 찾아 그 화면으로 바로 간다. Ctrl K(맥은 ⌘ K)로 열고 닫는다.
 * 화면이 있는 메뉴(하위 메뉴가 없는 메뉴)만 찾는다.
 */
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import type { MenuType } from "@/features/system/menu/menuType";
import {
  closeMenuSearch,
  openMenuSearch,
  useLayoutStore,
} from "@/components/layout/layoutStore";
import { useMenuStore } from "@/components/layout/menuStore";

/** `MenuSearch`의 props */
type MenuSearchProps = {
  /** 찾은 메뉴를 골랐을 때 */
  onClickMenu: (menu: MenuType) => void;
};

/** 찾을 수 있는 메뉴 하나 */
type SearchItemType = {
  /** 메뉴 */
  menu: MenuType;

  /** 1단계부터 이 메뉴의 상위 메뉴까지의 이름. 어디에 있는 메뉴인지 보여줌 */
  parentLabelList: string[];
};

/**
 * 메뉴 트리를 펼쳐 화면이 있는 메뉴만 모은다.
 *
 * @param menuList 메뉴 트리
 * @param parentLabelList `menuList`의 상위 메뉴 이름들
 * @returns 찾을 수 있는 메뉴 목록
 * - `menu`: 메뉴
 * - `parentLabelList`: 상위 메뉴 이름들
 */
function buildSearchItemList(
  menuList: MenuType[],
  parentLabelList: string[] = [],
): SearchItemType[] {
  return menuList.flatMap((menu) => {
    // 하위 메뉴가 있으면 그 안의 메뉴를 모음
    if (menu.children?.length) {
      return buildSearchItemList(menu.children, [
        ...parentLabelList,
        menu.label,
      ]);
    }

    return [{ menu, parentLabelList }];
  });
}

/**
 * 검색어가 메뉴 이름이나 상위 메뉴 이름에 들어 있는 메뉴만 남긴다. 대소문자는 구분하지 않는다.
 *
 * @param itemList 찾을 수 있는 메뉴 목록
 * @param itemList[].menu 메뉴
 * @param itemList[].parentLabelList 상위 메뉴 이름들
 * @param keyword 검색어
 * @returns 검색어에 맞는 메뉴 목록. 검색어가 없으면 전체
 */
function filterSearchItemList(itemList: SearchItemType[], keyword: string) {
  const lowerKeyword = keyword.trim().toLowerCase();

  // 검색어가 없으면 모든 메뉴를 보여줌
  if (!lowerKeyword) return itemList;

  return itemList.filter((item) => {
    const labelText = [...item.parentLabelList, item.menu.label].join(" ");

    return labelText.toLowerCase().includes(lowerKeyword);
  });
}

/**
 * 열린 빠른 이동 창의 안쪽을 그린다. 검색어는 여기서 기억하므로, 닫았다 열면 빈 칸부터 시작한다.
 */
function MenuSearchPanel({ onClickMenu }: MenuSearchProps) {
  const menuList = useMenuStore((state) => state.menuList);
  const [keyword, setKeyword] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItemRef = useRef<HTMLButtonElement>(null);
  const itemList = filterSearchItemList(buildSearchItemList(menuList), keyword);

  useEffect(() => {
    // 키보드로 고른 항목이 목록 밖에 있으면 보이도록 스크롤
    activeItemRef.current?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  /**
   * 메뉴를 고르면 창을 닫고 그 화면으로 간다.
   *
   * @param item 고른 메뉴
   * @param item.menu 메뉴
   */
  function selectItem(item: SearchItemType) {
    closeMenuSearch();
    onClickMenu(item.menu);
  }

  /**
   * 검색어가 바뀌면 첫 항목을 고른 상태로 돌린다.
   *
   * @param nextKeyword 바뀐 검색어
   */
  function handleChangeKeyword(nextKeyword: string) {
    setKeyword(nextKeyword);
    setActiveIndex(0);
  }

  /**
   * ↑↓로 항목을 고르고, Enter로 연다.
   *
   * @param event 키보드 이벤트
   * @param event.key 누른 키
   */
  function handleKeyDownInput(event: KeyboardEvent<HTMLInputElement>) {
    switch (event.key) {
      // 아래 항목. 마지막에서 멈춤
      case "ArrowDown":
        event.preventDefault();
        setActiveIndex((index) => Math.min(index + 1, itemList.length - 1));
        break;

      // 위 항목. 첫 항목에서 멈춤
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex((index) => Math.max(index - 1, 0));
        break;

      // 고른 항목 열기. 찾은 메뉴가 없으면 아무것도 하지 않음
      case "Enter": {
        const item = itemList[activeIndex];
        if (item) selectItem(item);
        break;
      }
    }
  }

  return (
    // 뒤를 어둡게 덮어 뒤쪽 화면을 막음. 눌러도 닫히지 않고 닫기 버튼으로만 닫음
    <div className="fixed inset-0 z-50 flex animate-fade-in justify-center bg-scrim px-4 pt-24">
      <div
        role="dialog"
        aria-label="빠른 이동"
        className="flex h-fit max-h-140 w-full max-w-xl animate-pop flex-col overflow-hidden rounded-layer bg-surface shadow-layer"
      >
        <div className="flex items-center gap-2.5 border-b border-border pr-2 pl-4">
          <span className="text-text-subtle">
            <Icon name="search" size="lg" />
          </span>
          <input
            autoFocus
            value={keyword}
            placeholder="메뉴 이름으로 찾기"
            aria-label="메뉴 이름으로 찾기"
            className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none"
            onChange={(event) => handleChangeKeyword(event.target.value)}
            onKeyDown={handleKeyDownInput}
          />
          <Button
            variant="ghost"
            icon="x"
            aria-label="빠른 이동 닫기"
            onClick={closeMenuSearch}
          />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-2">
          {/* 찾은 메뉴가 없으면 안내만 */}
          {itemList.length === 0 && (
            <p className="py-10 text-center text-sm text-text-subtle">
              찾는 메뉴가 없어요.
            </p>
          )}

          {itemList.map((item, i) => {
            const isActive = i === activeIndex;

            return (
              <button
                key={item.menu.id}
                ref={isActive ? activeItemRef : undefined}
                type="button"
                className={`flex w-full flex-col items-start rounded-control px-3 py-2 text-left ${isActive ? "bg-primary-soft" : ""}`}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => selectItem(item)}
              >
                <b
                  className={`text-sm ${isActive ? "text-primary-ink" : "text-text"}`}
                >
                  {item.menu.label}
                </b>
                <span className="text-xs text-text-subtle">
                  {item.parentLabelList.join(" › ")}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex gap-4 border-t border-border px-4 py-2.5 text-xs text-text-subtle">
          <span>↑↓ 이동</span>
          <span>Enter 열기</span>
          <span>ESC 닫기</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 빠른 이동 창을 그린다. 닫혀 있으면 그리지 않고 Ctrl K만 지켜본다.
 */
export function MenuSearch({ onClickMenu }: MenuSearchProps) {
  const isMenuSearchOpen = useLayoutStore((state) => state.isMenuSearchOpen);

  useEffect(() => {
    /**
     * Ctrl K(맥은 ⌘ K)를 누르면 창을 열고 닫는다.
     *
     * @param event 키보드 이벤트
     * @param event.key 누른 키
     * @param event.ctrlKey Ctrl을 함께 눌렀는지
     * @param event.metaKey ⌘를 함께 눌렀는지
     */
    function handleKeyDownWindow(event: globalThis.KeyboardEvent) {
      const isShortcut =
        (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";

      // 단축키가 아니면 무시
      if (!isShortcut) return;

      // 브라우저의 기본 동작(주소창 검색 등)을 막음
      event.preventDefault();

      // 열려 있으면 닫고, 닫혀 있으면 엶
      if (useLayoutStore.getState().isMenuSearchOpen) {
        closeMenuSearch();
      } else {
        openMenuSearch();
      }
    }

    window.addEventListener("keydown", handleKeyDownWindow);

    return () => window.removeEventListener("keydown", handleKeyDownWindow);
  }, []);

  // 닫혀 있으면 그리지 않음. 다시 열면 안쪽을 새로 만들어 빈 검색어부터 시작
  if (!isMenuSearchOpen) return null;

  return <MenuSearchPanel onClickMenu={onClickMenu} />;
}
