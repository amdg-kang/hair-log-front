/**
 * Icon 가이드의 대신 그릴 것(fallback) 예제를 정의한다.
 */
// @guide-start
import { Icon } from "@/components/common/Icon";
// @guide-end

// @guide-start
/** 서버에서 받은 메뉴 목록. 아이콘이 없거나 잘못된 이름이 섞여 있음 */
const MENU_LIST = [
  { menuNm: "사용자 관리", icon: "users" },
  { menuNm: "공지사항", icon: "" },
  { menuNm: "통계", icon: "chart-typo" },
];
// @guide-end

/**
 * 아이콘 이름이 없거나 잘못되면 메뉴 이름의 첫 글자를 대신 그린다.
 */
export function IconFallbackExample() {
  return (
    // @guide-start
    <ul className="flex flex-col gap-2 text-sm">
      {MENU_LIST.map((menu) => (
        <li key={menu.menuNm} className="flex items-center gap-2">
          <span className="inline-flex size-7 items-center justify-center rounded-lg bg-primary-soft text-xs font-bold text-primary-ink">
            <Icon name={menu.icon} fallback={menu.menuNm.charAt(0)} />
          </span>
          {menu.menuNm}
        </li>
      ))}
    </ul>
    // @guide-end
  );
}
