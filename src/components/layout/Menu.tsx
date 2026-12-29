/**
 * 메뉴를 정의한다. PC는 화면 왼쪽, 모바일은 화면 아래에 붙는 하단 탭바다.
 *
 * 지금 화면이 속한 그룹의 메뉴를 담는다. 홈은 메뉴 데이터에 없으므로 디자이너 메뉴의 맨 앞에 직접 둔다.
 * 모바일에는 짧은 이름(`labelMO`)이 있는 메뉴만 둔다. 나머지는 화면 맨 아래의 링크(`MenuLink`)로 간다.
 */
import { Link, useNavigate } from "react-router";
import { Logo } from "@/components/layout/Logo";
import { MenuItem } from "@/components/layout/MenuItem";
import type { MenuType } from "@/features/system/menu/menuType";
import { ROUTES } from "@/router/routes";
import {
  canUseHome,
  findActiveGroup,
  findShortcutMenuList,
  isDesignerMenu,
  useMenuStore,
} from "@/components/layout/menuStore";
import {
  HOME_MENU_TAB_ID,
  HOME_MENU_TAB_TITLE,
  useMenuTabStore,
} from "@/components/layout/menuTabStore";

/** `Menu`의 props */
type MenuProps = {
  /** 메뉴를 눌렀을 때 */
  onClickMenu: (menu: MenuType) => void;
};

/**
 * 메뉴를 그린다.
 */
export function Menu({ onClickMenu }: MenuProps) {
  const navigate = useNavigate();
  const menuList = useMenuStore((state) => state.menuList);
  const activeTabId = useMenuTabStore((state) => state.activeTabId);
  const activeGroup = findActiveGroup(menuList, activeTabId);
  const isDesignerGroup = isDesignerMenu(activeGroup);
  const shortcutMenuList = findShortcutMenuList(menuList, activeGroup);

  /**
   * 홈으로 간다.
   */
  function handleClickHome() {
    navigate(ROUTES.HOME);
  }

  return (
    <aside
      // 모바일은 화면 아래의 역할 버튼(RoleSwitch) 위에 빈틈없이 붙임. PC는 역할 버튼을 뺀 높이를 채움
      className="fixed inset-x-0 bottom-role z-30 border-t border-border bg-surface lg:sticky lg:inset-auto lg:top-0 lg:z-auto lg:flex lg:h-[calc(100dvh-var(--spacing-role))] lg:w-54.5 lg:shrink-0 lg:flex-col lg:border-t-0 lg:border-r"
    >
      <Link
        to={ROUTES.HOME}
        aria-label={HOME_MENU_TAB_TITLE}
        className="hidden px-5.75 pt-7 lg:block"
      >
        <Logo />
      </Link>

      <nav
        aria-label="주 메뉴"
        className="flex h-16.75 px-1.25 lg:mt-10 lg:h-auto lg:min-h-0 lg:flex-1 lg:flex-col lg:gap-1.75 lg:overflow-y-auto lg:px-4.25 lg:pb-3"
      >
        <h2 className="mb-3 hidden px-3.75 text-xs font-bold tracking-widest text-text-subtle lg:block">
          {activeGroup?.label}
        </h2>

        {/* 홈은 디자이너 메뉴의 맨 앞에만 둠 */}
        {isDesignerGroup && (
          <MenuItem
            label={HOME_MENU_TAB_TITLE}
            labelMO="홈"
            icon="house"
            active={activeTabId === HOME_MENU_TAB_ID}
            onClick={handleClickHome}
          />
        )}

        {activeGroup?.children?.map((menu) => (
          <MenuItem
            key={menu.id}
            label={menu.label}
            labelMO={menu.labelMO}
            icon={menu.icon}
            count={menu.count}
            active={menu.id === activeTabId}
            onClick={() => onClickMenu(menu)}
          />
        ))}

        {/* 디자이너 메뉴로 돌아가는 바로가기. 다른 그룹에서만 메뉴 뒤에 두고, 디자이너 메뉴가 없는 본사 관리자에게는 두지 않음 */}
        {!isDesignerGroup && canUseHome(menuList) && (
          <MenuItem
            label="디자이너 화면"
            labelMO="디자이너"
            icon="arrow-left"
            onClick={handleClickHome}
          />
        )}
      </nav>

      {/* 다른 그룹으로 가는 바로가기. 모바일은 화면 맨 아래의 링크로 감 */}
      {shortcutMenuList.length > 0 && (
        <div className="mx-4.25 hidden border-t border-border py-2 lg:block">
          {shortcutMenuList.map((menu) => (
            <MenuItem
              key={menu.id}
              label={menu.label}
              icon={menu.icon}
              onClick={() => onClickMenu(menu)}
            />
          ))}
        </div>
      )}
    </aside>
  );
}
