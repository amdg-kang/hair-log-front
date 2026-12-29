/**
 * 공통 배지(`Badge`)를 정의한다.
 *
 * 상태, 등급, 구분처럼 짧은 값을 색이 있는 둥근 알약 모양으로 보여준다.
 * 값과 색의 짝(활성 → `success`)은 업무마다 다르므로 업무 화면에서 정한다.
 */
import type { ComponentProps } from "react";
import { Icon } from "@/components/common/Icon";

/**
 * 배지 색.
 *
 * - `primary`: 기본 강조색. 건수, 안내, 시스템 역할
 * - `success`: 활성, 실시간
 * - `warning`: 탈퇴 예정
 * - `danger`: 정지
 * - `gray`: 휴면, 숨김
 * - `violet`, `sky`: 뜻 없이 구분만 하는 색. 등급
 */
export type BadgeColorType =
  "primary" | "success" | "warning" | "danger" | "gray" | "violet" | "sky";

/** `Badge`의 props. 그 밖의 `<span>` 속성도 그대로 받음 */
type BadgeProps = Omit<ComponentProps<"span">, "color"> & {
  /** 색. 기본 `primary` */
  color?: BadgeColorType;

  /** 글자 앞에 작은 점을 두는지 여부. 기본 `false` */
  dot?: boolean;

  /**
   * 글자 앞에 둘 Lucide 아이콘 이름 (예: `plus`).
   *
   * 글자 없이 아이콘만 두면 둥근 원이 되고, `aria-label` 필수
   */
  icon?: string;
};

/** 모든 배지에 공통인 클래스 */
const BASE_CLASS =
  "inline-flex shrink-0 items-center justify-center gap-1.25 whitespace-nowrap rounded-full text-badge font-bold";

/** 색별 바탕색과 글자색 */
const COLOR_CLASS: Record<BadgeColorType, string> = {
  primary: "bg-primary-soft text-primary-ink",
  success: "bg-success-soft text-success-ink",
  warning: "bg-warning-soft text-warning-ink",
  danger: "bg-danger-soft text-danger-ink",
  gray: "bg-surface-strong text-text-muted",
  violet: "bg-violet-soft text-violet-ink",
  sky: "bg-sky-soft text-sky-ink",
};

/**
 * 공통 배지를 그린다.
 *
 * @param props 배지 속성
 * @param props.color 색. 기본 `primary`
 * @param props.dot 글자 앞에 작은 점을 두는지 여부
 * @param props.icon 글자 앞에 둘 아이콘 이름
 * @param props.className 배치(바깥 여백, 정렬)에 쓸 클래스
 *
 * @example
 * <Badge color="success" dot>활성</Badge>
 * <Badge color="violet">VIP</Badge>
 * <Badge color="primary" icon="plus" aria-label="추가" />
 */
export function Badge({
  color = "primary",
  dot = false,
  icon,
  className = "",
  children,
  ...props
}: BadgeProps) {
  const isIconOnly = icon !== undefined && children == null;

  // 아이콘만 있으면 22px 원, 글자가 있으면 28px 높이에 좌우 여백을 둔 알약
  const shapeClass = isIconOnly ? "size-5.5" : "h-7 px-2.75";

  // 아이콘만 있는 배지는 화면 낭독기가 aria-label을 이미지 이름으로 읽게 함
  const role = isIconOnly ? "img" : undefined;

  return (
    <span
      role={role}
      {...props}
      className={`${BASE_CLASS} ${shapeClass} ${COLOR_CLASS[color]} ${className}`}
    >
      {/* 상태를 나타내는 점. 글자색과 같은 색 */}
      {dot && (
        <span
          aria-hidden="true"
          className="size-1.5 shrink-0 rounded-full bg-current"
        />
      )}

      {icon && <Icon name={icon} size="xs" />}
      {children}
    </span>
  );
}
