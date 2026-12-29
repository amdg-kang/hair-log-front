/**
 * 모바일 화면 아래에 붙는 하단 탭바를 정의한다.
 *
 * 홈, 빠른 이동, 전체 메뉴를 둔다. 특정 업무 메뉴는 사용자마다 권한이 달라 두지 않는다.
 */
import { Link } from "react-router";
import { Icon } from "@/components/common/Icon";
import { ROUTES } from "@/router/routes";
import { openMenuMO, openMenuSearch } from "@/components/layout/layoutStore";
import {
  HOME_MENU_TAB_ID,
  HOME_MENU_TAB_TITLE,
  useMenuTabStore,
} from "@/components/layout/menuTabStore";

/** 하단 탭바 항목의 공통 클래스 */
const ITEM_CLASS =
  "flex w-20 flex-col items-center gap-0.5 text-xs font-medium";

/**
 * 하단 탭바를 그린다. PC에서는 그리지 않는다.
 */
export function BottomMO() {
  const activeTabId = useMenuTabStore((state) => state.activeTabId);
  const isHomeActive = activeTabId === HOME_MENU_TAB_ID;

  return (
    <nav
      aria-label="하단 메뉴"
      // 화면 아래와 좌우에 빈틈없이 붙임. 홈 막대가 있는 기기는 그 높이만큼 아래를 띄움
      className="fixed inset-x-0 bottom-0 z-30 flex h-[calc(4rem+env(safe-area-inset-bottom))] items-center justify-around border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] shadow-layer backdrop-blur-md lg:hidden"
    >
      <Link
        to={ROUTES.HOME}
        className={`${ITEM_CLASS} ${isHomeActive ? "text-primary" : "text-text-muted"}`}
      >
        <Icon name="house" size="lg" />
        {HOME_MENU_TAB_TITLE}
      </Link>

      {/* 가운데의 둥근 버튼: 빠른 이동 */}
      <button
        type="button"
        aria-label="빠른 이동"
        className="-mt-6 grid size-13 place-items-center rounded-2xl bg-primary text-white shadow-primary"
        onClick={openMenuSearch}
      >
        <Icon name="search" size="lg" />
      </button>

      <button
        type="button"
        className={`${ITEM_CLASS} text-text-muted`}
        onClick={openMenuMO}
      >
        <Icon name="layout-list" size="lg" />
        전체 메뉴
      </button>
    </nav>
  );
}
