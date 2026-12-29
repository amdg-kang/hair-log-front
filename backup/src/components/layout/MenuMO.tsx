/**
 * 모바일 전체 메뉴를 정의한다.
 *
 * 왼쪽에서 열리는 서랍이다. 처음에는 1단계 그룹과 2단계 메뉴를 보여주고,
 * 하위 메뉴가 있는 메뉴를 누르면 한 단계씩 넘겨 들어간다. 상단 막대의 프로필을 눌러 연다.
 */
import { useState } from "react";
import { Link } from "react-router";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { Logo } from "@/components/layout/Logo";
import type { MenuType } from "@/features/system/menu/menuType";
import { ROUTES } from "@/router/routes";
import { closeMenuMO, useLayoutStore } from "@/components/layout/layoutStore";
import {
  findMenu,
  findMenuChain,
  useMenuStore,
} from "@/components/layout/menuStore";
import {
  HOME_MENU_TAB_ID,
  HOME_MENU_TAB_TITLE,
  useMenuTabStore,
} from "@/components/layout/menuTabStore";

/** `MenuMO`의 props */
type MenuMOProps = {
  /** 하위 메뉴가 없는 메뉴를 눌렀을 때 */
  onClickMenu: (menu: MenuType) => void;
};

/** 메뉴 항목의 공통 클래스 */
const ITEM_CLASS =
  "flex h-11.5 w-full items-center gap-3 rounded-control px-3 text-left text-base";

/** 지금 화면의 메뉴이거나 그 상위 메뉴 */
const ACTIVE_CLASS = "bg-primary-soft font-semibold text-primary-ink";

/** 그 밖의 메뉴 */
const DEFAULT_CLASS = "text-text-muted hover:bg-surface-soft";

/**
 * 열린 전체 메뉴의 안쪽을 그린다. 들어간 단계는 여기서 기억하므로, 닫았다 열면 처음 단계부터 보인다.
 */
function MenuMOPanel({ onClickMenu }: MenuMOProps) {
  const menuList = useMenuStore((state) => state.menuList);
  const activeTabId = useMenuTabStore((state) => state.activeTabId);
  const activeChainIdList = findMenuChain(menuList, activeTabId ?? "").map(
    (menu) => menu.id,
  );
  const [drillIdList, setDrillIdList] = useState<string[]>([]);
  const drillMenuId = drillIdList.at(-1);
  const drillMenu = drillMenuId ? findMenu(menuList, drillMenuId) : undefined;
  const backMenuId = drillIdList.at(-2);
  const backLabel = backMenuId
    ? findMenu(menuList, backMenuId)?.label
    : "전체 메뉴";

  /**
   * 메뉴를 누르면 하위 메뉴가 있으면 한 단계 들어가고, 없으면 그 화면을 연다.
   *
   * @param menu 누른 메뉴
   */
  function handleClickItem(menu: MenuType) {
    const hasChildren = Boolean(menu.children?.length);

    // 하위 메뉴가 있으면 그 메뉴로 넘겨 들어감
    if (hasChildren) {
      setDrillIdList((idList) => [...idList, menu.id]);
      return;
    }

    onClickMenu(menu);
  }

  /**
   * 한 단계 뒤로 나온다.
   */
  function handleClickBack() {
    setDrillIdList((idList) => idList.slice(0, -1));
  }

  /**
   * 메뉴 항목 하나를 그린다.
   *
   * @param menu 메뉴
   * @returns 메뉴 버튼
   */
  function renderItem(menu: MenuType) {
    const isActive = activeChainIdList.includes(menu.id);
    const hasChildren = Boolean(menu.children?.length);

    return (
      <button
        key={menu.id}
        type="button"
        className={`${ITEM_CLASS} ${isActive ? ACTIVE_CLASS : DEFAULT_CLASS}`}
        onClick={() => handleClickItem(menu)}
      >
        {/* 아이콘이 지정된 메뉴만 아이콘을 그림 */}
        {menu.icon && <Icon name={menu.icon} size="lg" />}

        <span className="flex-1 truncate">{menu.label}</span>

        {/* 하위 메뉴가 있으면 넘겨 들어갈 수 있음을 화살표로 표시 */}
        {hasChildren && (
          <span className="text-text-subtle">
            <Icon name="chevron-right" />
          </span>
        )}
      </button>
    );
  }

  return (
    <div className="lg:hidden">
      {/* 뒤를 어둡게 덮어 뒤쪽 화면을 막음. 눌러도 닫히지 않고 닫기 버튼으로만 닫음 */}
      <div className="fixed inset-0 z-40 animate-fade-in bg-scrim" />

      <aside
        aria-label="전체 메뉴"
        className="fixed inset-y-0 left-0 z-50 flex w-4/5 max-w-80 flex-col rounded-r-3xl bg-surface shadow-layer"
      >
        <div className="flex items-center px-4 pt-4 pb-2.5">
          <Link to={ROUTES.HOME} aria-label={HOME_MENU_TAB_TITLE}>
            <Logo />
          </Link>
          <Button
            variant="ghost"
            icon="x"
            aria-label="메뉴 닫기"
            className="ml-auto"
            onClick={closeMenuMO}
          />
        </div>

        <nav className="min-h-0 flex-1 overflow-y-auto px-2.5 pb-3">
          {drillMenu ? (
            // 들어간 단계: 뒤로 가기, 지금 메뉴 이름, 하위 메뉴
            <>
              <button
                type="button"
                className="flex items-center gap-1.5 px-1.5 py-2 text-sm font-semibold text-text-muted"
                onClick={handleClickBack}
              >
                <Icon name="chevron-left" />
                {backLabel}
              </button>
              <b className="block px-2.5 pt-1 pb-2.5 text-xl font-bold">
                {drillMenu.label}
              </b>
              {drillMenu.children?.map((child) => renderItem(child))}
            </>
          ) : (
            // 처음 단계: 1단계 그룹 제목과 2단계 메뉴
            <>
              {/* 홈은 메뉴 데이터에 없으므로 직접 둠. 이미 홈이면 주소가 바뀌지 않아도 닫히게 함 */}
              <Link
                to={ROUTES.HOME}
                className={`${ITEM_CLASS} ${activeTabId === HOME_MENU_TAB_ID ? ACTIVE_CLASS : DEFAULT_CLASS}`}
                onClick={closeMenuMO}
              >
                <Icon name="house" size="lg" />
                {HOME_MENU_TAB_TITLE}
              </Link>

              {menuList.map((menu) =>
                // 하위 메뉴가 있는 1단계는 그룹 제목 아래에 2단계 메뉴를 둠
                menu.children?.length ? (
                  <section key={menu.id} className="mt-2.5">
                    <h2 className="px-3 pt-2 pb-1.5 text-xs font-semibold tracking-wide text-text-subtle">
                      {menu.label}
                    </h2>
                    {menu.children.map((child) => renderItem(child))}
                  </section>
                ) : (
                  renderItem(menu)
                ),
              )}
            </>
          )}
        </nav>
      </aside>
    </div>
  );
}

/**
 * 모바일 전체 메뉴를 그린다. 닫혀 있으면 그리지 않는다.
 */
export function MenuMO({ onClickMenu }: MenuMOProps) {
  const isMenuMOOpen = useLayoutStore((state) => state.isMenuMOOpen);

  // 닫혀 있으면 그리지 않음. 다시 열면 안쪽을 새로 만들어 처음 단계부터 보임
  if (!isMenuMOOpen) return null;

  return <MenuMOPanel onClickMenu={onClickMenu} />;
}
