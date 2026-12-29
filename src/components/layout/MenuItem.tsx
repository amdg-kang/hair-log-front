/**
 * 메뉴(`Menu`)의 메뉴 하나를 정의한다.
 *
 * PC는 아이콘과 이름을 옆으로 놓은 한 줄, 모바일은 아이콘 아래에 이름을 둔 탭이다.
 */
import { Badge } from "@/components/common/Badge";
import { Icon } from "@/components/common/Icon";

/** `MenuItem`의 props */
type MenuItemProps = {
  /** 메뉴 이름 */
  label: string;

  /** 모바일 하단 탭바에 쓸 짧은 이름. 없으면 모바일에서는 그리지 않음 */
  labelMO?: string;

  /** Lucide 아이콘 이름. 있는 메뉴만 그림 */
  icon?: string;

  /** 이름 옆에 보여줄 건수. PC에서만 보임 */
  count?: number;

  /** 지금 화면의 메뉴인지 여부 */
  active?: boolean;

  /** 눌렀을 때 */
  onClick: () => void;
};

/**
 * 메뉴 하나를 그린다. 지금 화면의 메뉴는 PC에서는 기본 강조색으로 채우고, 모바일에서는 글자색으로 구분한다.
 */
export function MenuItem({
  label,
  labelMO,
  icon,
  count,
  active = false,
  onClick,
}: MenuItemProps) {
  const stateClass = active
    ? "font-bold text-primary lg:bg-primary lg:text-white"
    : "text-text-muted lg:font-semibold lg:hover:bg-surface-soft lg:hover:text-text";

  // 짧은 이름이 없는 메뉴는 하단 탭바에 두지 않음
  const displayClass = labelMO ? "flex" : "hidden lg:flex";

  return (
    <button
      type="button"
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={`${displayClass} min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-control text-xs whitespace-nowrap transition-colors lg:h-12.5 lg:w-full lg:flex-none lg:flex-row lg:justify-start lg:gap-3 lg:pr-3 lg:pl-4 lg:text-body ${stateClass}`}
      onClick={onClick}
    >
      {icon && (
        <Icon name={icon} size="lg" strokeWidth={active ? 2.5 : undefined} />
      )}
      <span className="lg:hidden">{labelMO}</span>
      <span className="hidden truncate lg:inline">{label}</span>

      {/* 건수가 있는 메뉴만 배지. Badge에 hidden을 주면 Badge의 display와 겹쳐 숨겨지지 않으므로 감싸서 숨김 */}
      {count !== undefined && count > 0 && (
        <span className="ml-auto hidden lg:inline-flex">
          <Badge color="primary">{count}</Badge>
        </span>
      )}
    </button>
  );
}
