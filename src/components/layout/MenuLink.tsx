/**
 * 모바일 화면 맨 아래에 두는 메뉴 링크를 정의한다.
 *
 * 하단 탭바에 없는 메뉴(짧은 이름이 없는 메뉴, 다른 그룹의 메뉴)로 가는 길이다.
 */
import type { MenuType } from "@/features/system/menu/menuType";
import {
  findActiveGroup,
  findShortcutMenuList,
  useMenuStore,
} from "@/components/layout/menuStore";
import { useMenuTabStore } from "@/components/layout/menuTabStore";

/** `MenuLink`의 props */
type MenuLinkProps = {
  /** 메뉴를 눌렀을 때 */
  onClickMenu: (menu: MenuType) => void;
};

/**
 * 메뉴 링크를 그린다. PC에서는 왼쪽 메뉴에 모두 있어 그리지 않는다.
 */
export function MenuLink({ onClickMenu }: MenuLinkProps) {
  const menuList = useMenuStore((state) => state.menuList);
  const activeTabId = useMenuTabStore((state) => state.activeTabId);
  const activeGroup = findActiveGroup(menuList, activeTabId);
  const hiddenMenuList =
    activeGroup?.children?.filter((menu) => !menu.labelMO) ?? [];
  const linkMenuList = [
    ...hiddenMenuList,
    ...findShortcutMenuList(menuList, activeGroup),
  ];

  // 하단 탭바에 모든 메뉴가 있으면 둘 링크가 없음
  if (linkMenuList.length === 0) return null;

  return (
    <nav aria-label="그 밖의 메뉴" className="mt-4 flex gap-4 lg:hidden">
      {linkMenuList.map((menu) => (
        <button
          key={menu.id}
          type="button"
          className="min-h-9.5 text-xs text-text-muted underline underline-offset-3"
          onClick={() => onClickMenu(menu)}
        >
          {menu.label}
        </button>
      ))}
    </nav>
  );
}
