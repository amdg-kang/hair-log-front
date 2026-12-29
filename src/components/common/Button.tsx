/**
 * 공통 버튼(`Button`)과 버튼 묶음(`ButtonGroup`)을 정의한다.
 *
 * 모양은 props(`variant`, `size`)로 고르고, `className`에는 배치(바깥 여백, 너비, 정렬)만 넘긴다.
 */
import type { ComponentProps } from "react";
import { Icon } from "@/components/common/Icon";
import type { IconSizeType } from "@/components/common/Icon";
import { Tooltip } from "@/components/common/Tooltip";

/**
 * 버튼 모양.
 *
 * - `line`: 흰 바탕, 테두리
 * - `fill`: 기본 강조색 채움
 * - `soft`: 연한 강조 바탕
 * - `ghost`: 투명 바탕, 아이콘만 두는 자리
 * - `green`: 녹색 채움. 네이버 예약으로 이어지는 버튼에만 씀. `action`을 줘도 색은 늘 녹색
 */
export type ButtonVariantType = "line" | "fill" | "soft" | "ghost" | "green";

/** 버튼이 하는 작업의 종류. 기본 아이콘, 색(톤), 모양을 정함 */
export type ButtonActionType =
  | "search"
  | "add"
  | "update"
  | "delete"
  | "addRow"
  | "deleteRow"
  | "save"
  | "cancel"
  | "reset"
  | "restore"
  | "download"
  | "upload";

/**
 * 버튼 색의 톤. 모양(`variant`)과 함께 실제 색을 정함.
 *
 * - `primary`: 기본 강조색. 따로 정하지 않은 모든 버튼
 * - `danger`: 위험 (삭제)
 */
type ButtonToneType = "primary" | "danger";

/** 버튼 크기. `xs` 28px, `sm` 32px, `md` 38px, `lg` 46px, `xl` 52px */
export type ButtonSizeType = "xs" | "sm" | "md" | "lg" | "xl";

/** `Button`의 props. 그 밖의 `<button>` 속성도 그대로 받음. `aria-busy`는 `loading`이 정함 */
type ButtonProps = Omit<ComponentProps<"button">, "aria-busy"> & {
  /** 모양. 기본은 `action`의 기본 모양, `action`이 없으면 `line` */
  variant?: ButtonVariantType;

  /** 작업의 종류. 그 작업의 기본 아이콘, 색(톤), 모양을 정함 */
  action?: ButtonActionType;

  /** 크기. 기본 `md` */
  size?: ButtonSizeType;

  /**
   * 글자 앞에 둘 Lucide 아이콘 이름 (예: `plus`).
   *
   * `action`의 기본 아이콘보다 우선하고, `null`이면 기본 아이콘도 두지 않음.
   * 글자 없이 아이콘만 두면 정사각형이 되고, `aria-label` 필수
   */
  icon?: string | null;

  /** 처리 중 여부. `true`면 스피너와 처리 중 커서를 보여주고 누를 수 없음 */
  loading?: boolean;

  /** 너비. 숫자는 px. `size`보다 우선 */
  width?: number | string;

  /** 높이. 숫자는 px. `size`보다 우선 */
  height?: number | string;

  /**
   * 마우스를 올리면 툴팁으로 보여줄 설명.
   *
   * 아이콘만 있는 버튼은 생략하면 `aria-label`을 보여주고, `""`이면 툴팁 없음
   */
  title?: string;
};

/** `ButtonGroup`의 props. 그 밖의 `<div>` 속성도 그대로 받음 */
type ButtonGroupProps = ComponentProps<"div"> & {
  /** 가로 정렬. 기본 `left` */
  align?: "left" | "center" | "right" | "between";

  /** 버튼들이 묶음의 너비를 같은 비율로 나눠 쓰는지 여부 */
  full?: boolean;
};

/**
 * 모든 버튼에 공통인 클래스.
 *
 * 비활성 버튼은 마우스 반응을 막음. 처리 중인 버튼은 처리 중 커서가 보이도록 마우스 반응을 남김
 */
const BASE_CLASS =
  "relative inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap border font-bold transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:not-aria-busy:pointer-events-none aria-busy:cursor-progress";

/** 녹색 버튼의 색. 톤과 상관없이 같음 */
const GREEN_CLASS =
  "border-transparent bg-green text-white enabled:hover:bg-green-hover";

/** 모양 × 톤별 색. `action`이 없으면 `primary` 톤을 씀 */
const COLOR_CLASS: Record<ButtonVariantType, Record<ButtonToneType, string>> = {
  line: {
    primary:
      "border-border bg-surface text-primary-ink shadow-surface enabled:hover:border-transparent enabled:hover:bg-primary-soft",
    danger:
      "border-border bg-surface text-danger-ink shadow-surface enabled:hover:border-transparent enabled:hover:bg-danger-soft",
  },
  fill: {
    primary:
      "border-transparent bg-primary text-white shadow-primary enabled:hover:bg-primary-hover",
    danger:
      "border-transparent bg-danger text-white enabled:hover:bg-danger-ink",
  },
  soft: {
    primary:
      "border-transparent bg-primary-soft text-primary-ink enabled:hover:bg-primary-soft-hover",
    danger:
      "border-transparent bg-danger-soft text-danger-ink enabled:hover:bg-danger enabled:hover:text-white",
  },
  ghost: {
    primary:
      "border-transparent bg-transparent text-primary-ink enabled:hover:bg-primary-soft",
    danger:
      "border-transparent bg-transparent text-danger-ink enabled:hover:bg-danger-soft",
  },
  green: {
    primary: GREEN_CLASS,
    danger: GREEN_CLASS,
  },
};

/** 글자가 있는 버튼의 크기별 높이, 여백, 글자 크기 */
const TEXT_SIZE_CLASS: Record<ButtonSizeType, string> = {
  xs: "h-7 rounded-md px-2 text-control-xs",
  sm: "h-8 rounded-lg px-2.75 text-control-sm",
  md: "h-9.5 rounded-control px-3.5 text-control",
  lg: "h-11.5 rounded-control px-4.25 text-control",
  xl: "h-13 rounded-control px-5 text-control-xl",
};

/** 아이콘만 있는 버튼의 크기별 정사각형 크기 (`line`, `fill`, `soft`) */
const ICON_SIZE_CLASS: Record<ButtonSizeType, string> = {
  xs: "size-7 rounded-md",
  sm: "size-8 rounded-lg",
  md: "size-9.5 rounded-control",
  lg: "size-11.5 rounded-control",
  xl: "size-13 rounded-control",
};

/** 아이콘만 있는 `ghost` 버튼의 크기별 정사각형 크기 */
const GHOST_ICON_SIZE_CLASS: Record<ButtonSizeType, string> = {
  xs: "size-6 rounded-md",
  sm: "size-7.5 rounded-lg",
  md: "size-9 rounded-control",
  lg: "size-11.5 rounded-control",
  xl: "size-13 rounded-control",
};

/** 버튼 크기별 아이콘 크기. 아이콘만 있는 `ghost` 버튼은 제외 */
const BUTTON_ICON_SIZE: Record<ButtonSizeType, IconSizeType> = {
  xs: "sm",
  sm: "md",
  md: "md",
  lg: "md",
  xl: "lg",
};

/** 아이콘만 있는 `ghost` 버튼의 크기별 아이콘 크기. 테두리가 없어 아이콘을 크게 둠 */
const GHOST_BUTTON_ICON_SIZE: Record<ButtonSizeType, IconSizeType> = {
  xs: "sm",
  sm: "md",
  md: "lg",
  lg: "lg",
  xl: "xl",
};

/** 작업 종류별 톤. 삭제만 위험, 나머지는 기본 강조색 */
const ACTION_TONE: Record<ButtonActionType, ButtonToneType> = {
  search: "primary",
  add: "primary",
  update: "primary",
  delete: "danger",
  addRow: "primary",
  deleteRow: "primary",
  save: "primary",
  cancel: "primary",
  reset: "primary",
  restore: "primary",
  download: "primary",
  upload: "primary",
};

/** 작업 종류별 기본 모양. 조회·저장만 채움 */
const ACTION_VARIANT: Record<ButtonActionType, ButtonVariantType> = {
  search: "fill",
  add: "line",
  update: "line",
  delete: "line",
  addRow: "line",
  deleteRow: "line",
  save: "fill",
  cancel: "line",
  reset: "line",
  restore: "line",
  download: "line",
  upload: "line",
};

/** 작업 종류별 기본 아이콘. 같은 작업의 버튼이 어느 화면에서나 같은 아이콘을 쓰게 함 */
const ACTION_ICON: Record<ButtonActionType, string> = {
  search: "search",
  add: "plus",
  update: "pencil",
  delete: "trash",
  addRow: "list-plus",
  deleteRow: "list-minus",
  save: "save",
  cancel: "x",
  reset: "rotate-ccw",
  restore: "undo-2",
  download: "download",
  upload: "upload",
};

/** 정렬별 클래스 */
const ALIGN_CLASS: Record<NonNullable<ButtonGroupProps["align"]>, string> = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
  between: "justify-between",
};

/**
 * 모양과 작업 종류에 맞는 색 클래스를 고른다.
 *
 * @param variant 버튼 모양
 * @param action 작업의 종류
 * @returns 색 클래스
 */
function getColorClass(variant: ButtonVariantType, action?: ButtonActionType) {
  // 작업 종류가 있으면 그 톤, 없으면 기본 강조색
  const tone = action ? ACTION_TONE[action] : "primary";

  return COLOR_CLASS[variant][tone];
}

/**
 * 크기와 아이콘만 있는지에 맞는 크기 클래스를 고른다.
 *
 * @param variant 버튼 모양
 * @param size 버튼 크기
 * @param isIconOnly 글자 없이 아이콘만 있는지 여부
 * @returns 크기 클래스
 */
function getSizeClass(
  variant: ButtonVariantType,
  size: ButtonSizeType,
  isIconOnly: boolean,
) {
  // 글자가 있으면 모양과 관계없이 같은 높이
  if (!isIconOnly) return TEXT_SIZE_CLASS[size];

  // ghost는 글자 버튼보다 조금 작은 정사각형
  if (variant === "ghost") return GHOST_ICON_SIZE_CLASS[size];

  return ICON_SIZE_CLASS[size];
}

/**
 * 공통 버튼을 그린다.
 *
 * @param props 버튼 속성
 * @param props.variant 모양. 기본은 `action`의 기본 모양, 없으면 `line`
 * @param props.action 작업의 종류. 기본 아이콘, 색(톤), 모양을 정함
 * @param props.size 크기. 기본 `md`
 * @param props.icon 글자 앞에 둘 아이콘 이름. `action`의 기본 아이콘보다 우선하고, `null`이면 아이콘 없음
 * @param props.loading 처리 중 여부
 * @param props.width 너비. 숫자는 px
 * @param props.height 높이. 숫자는 px
 * @param props.title 툴팁으로 보여줄 설명. 아이콘만 있는 버튼은 생략하면 `aria-label`
 * @param props.className 배치(바깥 여백, 너비, 정렬)에 쓸 클래스
 *
 * @example
 * <Button action="save" onClick={handleSave}>저장</Button>
 * <Button action="delete">삭제</Button>
 * <Button variant="ghost" size="sm" icon="pencil" aria-label="수정" />
 * <Button variant="green" size="lg" icon="calendar">네이버 예약</Button>
 */
export function Button({
  variant: variantProp,
  action,
  size = "md",
  icon,
  loading = false,
  width,
  height,
  title,
  type = "button",
  disabled,
  className = "",
  style,
  children,
  ...props
}: ButtonProps) {
  // 모양을 넘기지 않으면 작업 종류의 기본 모양, 작업 종류도 없으면 흰 바탕
  const variant = variantProp ?? (action ? ACTION_VARIANT[action] : "line");

  // 아이콘을 넘기지 않으면 작업 종류의 기본 아이콘. null이면 아이콘을 두지 않음
  const iconName = icon === undefined && action ? ACTION_ICON[action] : icon;
  const isIconOnly = Boolean(iconName) && children == null;
  const isGhost = variant === "ghost";

  const colorClass = getColorClass(variant, action);
  const sizeClass = getSizeClass(variant, size, isIconOnly);

  // ghost는 눌러도 움직이지 않고, 비활성일 때 더 흐림
  const stateClass = isGhost
    ? "disabled:opacity-35"
    : "active:translate-y-px disabled:opacity-45";

  // 아이콘만 있는 ghost 버튼은 테두리가 없어 같은 크기의 다른 버튼보다 아이콘을 크게 둠
  const iconSize =
    isGhost && isIconOnly
      ? GHOST_BUTTON_ICON_SIZE[size]
      : BUTTON_ICON_SIZE[size];

  // 처리 중에는 글자를 숨기되 자리는 남겨 버튼 너비가 바뀌지 않게 함
  const contentClass = loading
    ? "invisible inline-flex items-center gap-1.5"
    : "inline-flex items-center gap-1.5";

  // 아이콘만 있는 버튼은 뜻을 글로 볼 수 있게 aria-label을 툴팁으로 보여줌
  const tooltipContent =
    title ?? (isIconOnly ? props["aria-label"] : undefined);

  return (
    <Tooltip content={tooltipContent} disabled={disabled || loading}>
      <button
        {...props}
        // 폼 안에 있어도 저장이 실수로 제출되지 않도록 기본값을 button으로 둠
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        data-action={action}
        style={{ width, height, ...style }}
        className={`${BASE_CLASS} ${colorClass} ${sizeClass} ${stateClass} ${className}`}
      >
        <span className={contentClass}>
          {iconName && <Icon name={iconName} size={iconSize} />}
          {children}
        </span>

        {/* 처리 중 스피너. 글자 위에 겹쳐 버튼 크기를 바꾸지 않음 */}
        {loading && (
          <span className="absolute inset-0 grid place-items-center">
            <Icon
              name="loader-circle"
              size={iconSize}
              className="animate-spin"
            />
          </span>
        )}
      </button>
    </Tooltip>
  );
}

/**
 * 버튼 여러 개를 8px 간격으로 묶는다.
 *
 * @param props 묶음 속성
 * @param props.align 가로 정렬. 기본 `left`
 * @param props.full 버튼들이 너비를 같은 비율로 나눠 쓰는지 여부
 * @param props.className 배치(바깥 여백, 너비)에 쓸 클래스
 *
 * @example
 * <ButtonGroup align="right">
 *   <Button action="cancel">취소</Button>
 *   <Button action="save">저장</Button>
 * </ButtonGroup>
 */
export function ButtonGroup({
  align = "left",
  full = false,
  className = "",
  children,
  ...props
}: ButtonGroupProps) {
  // 하단 시트처럼 버튼들이 같은 너비로 줄을 채우는 경우
  const fullClass = full ? "w-full *:flex-1" : "";

  return (
    <div
      {...props}
      className={`flex flex-wrap items-center gap-2 ${ALIGN_CLASS[align]} ${fullClass} ${className}`}
    >
      {children}
    </div>
  );
}
