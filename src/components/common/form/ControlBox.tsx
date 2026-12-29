/**
 * 글자를 넣는 폼 입력(Input 계열, Textarea, Select)의 테두리 상자(`ControlBox`)를 정의한다.
 *
 * 크기별 높이·둥근 모서리·글자 크기와 포커스·오류·읽기 전용·비활성 모양을 이 상자 한 곳에서 정한다.
 * 폼 입력 컴포넌트 안에서만 쓴다.
 */
import type { CSSProperties, ReactNode, Ref } from "react";
import { Icon } from "@/components/common/Icon";
import type { FormSizeType } from "@/components/common/form/formType";

/**
 * 상자 안의 입력 요소에 공통인 클래스. 바탕, 좌우 여백, 포커스 테두리, 안내 글자.
 *
 * 좌우 여백은 상자가 크기별로 정한 값(`--control-px`)을 따름
 */
const CONTROL_ELEMENT_CLASS =
  "min-w-0 bg-transparent px-(--control-px) outline-none placeholder:text-text-subtle disabled:cursor-not-allowed";

/** 상자 안의 `<input>`, 버튼에 붙이는 클래스. 상자의 높이와 남은 너비를 채움 */
export const CONTROL_INPUT_CLASS = `h-full flex-1 ${CONTROL_ELEMENT_CLASS}`;

/**
 * 상자 안의 `<textarea>`에 붙이는 클래스.
 *
 * 높이는 `rows`나 `height`가 정하고 사용자가 아래 모서리를 끌어 늘릴 수 있어, 상자의 높이를 채우지 않음
 */
export const CONTROL_TEXTAREA_CLASS = `block w-full resize-y py-2 leading-normal ${CONTROL_ELEMENT_CLASS}`;

/** 펼친 목록이 상자에 붙는 쪽. 아래 공간이 모자라면 위로 펼침 */
export type ControlAttachedSideType = "top" | "bottom";

/** `ControlBox`의 props */
type ControlBoxProps = {
  /** 크기. 기본 `md` */
  size?: FormSizeType;

  /** 높이. 숫자는 px. `size`보다 우선 */
  height?: number | string;

  /** 오류 상태 여부. 빨간 테두리 */
  invalid?: boolean;

  /** 읽기 전용 여부. 회색 바탕 */
  readOnly?: boolean;

  /** 비활성 여부. 회색 바탕에 흐리게 */
  disabled?: boolean;

  /** 여러 줄 입력(Textarea) 여부. 높이를 내용에 맞춤 */
  multiline?: boolean;

  /** 입력 앞에 둘 Lucide 아이콘 이름 (예: `search`) */
  icon?: string;

  /** 입력 뒤에 둘 요소 (예: 비밀번호 보기 버튼, 펼침 화살표) */
  end?: ReactNode;

  /**
   * 펼친 목록(Select)이 상자에 붙은 쪽. 없으면 닫힌 상태.
   *
   * 붙은 쪽 모서리를 펴고 테두리를 강조색으로 해 목록과 한 덩어리로 보이게 함
   */
  attachedSide?: ControlAttachedSideType;

  /** 상자 요소의 ref. Select 팝업의 위치 기준으로 씀 */
  ref?: Ref<HTMLDivElement>;

  /** 입력 요소 */
  children: ReactNode;
};

/** 크기별 높이 */
const HEIGHT_CLASS: Record<FormSizeType, string> = {
  xs: "h-7",
  sm: "h-8",
  md: "h-9.5",
  lg: "h-11.5",
  xl: "h-13",
};

/**
 * 크기별 둥근 모서리, 글자 크기, 안쪽 좌우 여백.
 *
 * 모바일의 `lg`·`xl`은 글자를 16px로 둠. 이보다 작으면 iOS가 입력할 때 화면을 확대함
 */
const SHAPE_CLASS: Record<FormSizeType, string> = {
  xs: "rounded-md text-control-xs [--control-px:calc(var(--spacing)*2)]",
  sm: "rounded-lg text-control-sm [--control-px:calc(var(--spacing)*2.5)]",
  md: "rounded-control text-control [--control-px:calc(var(--spacing)*3)]",
  lg: "rounded-control text-base lg:text-control-xl [--control-px:calc(var(--spacing)*3)]",
  xl: "rounded-control text-base lg:text-control-xl [--control-px:calc(var(--spacing)*4)]",
};

/** 펼친 목록이 붙은 쪽별로 펴는 모서리 */
const ATTACHED_RADIUS_CLASS: Record<ControlAttachedSideType, string> = {
  bottom: "rounded-b-none",
  top: "rounded-t-none",
};

/** 모든 상자에 공통인 클래스 */
const BASE_CLASS =
  "relative flex w-full min-w-0 border transition-[border-color,box-shadow] duration-150";

/**
 * 상태에 맞는 색 클래스를 고른다.
 *
 * @param options 상태
 * @param options.invalid 오류 상태 여부
 * @param options.readOnly 읽기 전용 여부
 * @param options.disabled 비활성 여부
 * @returns 테두리, 바탕, 글자, 포커스 링 클래스
 */
function getStateClass({
  invalid,
  readOnly,
  disabled,
}: {
  invalid: boolean;
  readOnly: boolean;
  disabled: boolean;
}) {
  // 비활성은 오류보다 먼저. 고칠 수 없는 칸에 빨간 테두리를 보여주지 않음
  if (disabled) {
    return "cursor-not-allowed border-border bg-surface-soft text-text-subtle opacity-60";
  }

  // 오류 상태는 테두리와 포커스 링을 위험 색으로
  const borderClass = invalid
    ? "border-danger focus-within:ring-4 focus-within:ring-danger/15"
    : "border-border focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/12";

  // 읽기 전용은 포커스는 받지만 바꿀 수 없음을 회색 바탕으로 알림
  if (readOnly) {
    return `${borderClass} bg-surface-soft text-text-subtle`;
  }

  return `${borderClass} bg-surface text-text shadow-surface`;
}

/**
 * 폼 입력의 테두리 상자를 그린다.
 *
 * @param props 상자 속성
 * @param props.size 크기. 기본 `md`
 * @param props.height 높이. 숫자는 px
 * @param props.invalid 오류 상태 여부
 * @param props.readOnly 읽기 전용 여부
 * @param props.disabled 비활성 여부
 * @param props.multiline 여러 줄 입력 여부
 * @param props.icon 입력 앞에 둘 아이콘 이름
 * @param props.end 입력 뒤에 둘 요소
 * @param props.attachedSide 펼친 목록이 붙은 쪽
 * @param props.ref 상자 요소의 ref
 */
export function ControlBox({
  size = "md",
  height,
  invalid = false,
  readOnly = false,
  disabled = false,
  multiline = false,
  icon,
  end,
  attachedSide,
  ref,
  children,
}: ControlBoxProps) {
  // 여러 줄 입력은 높이를 내용(rows)에 맞추고, 한 줄 입력은 크기별 높이
  const heightClass = multiline
    ? "items-stretch"
    : `items-center ${HEIGHT_CLASS[size]}`;

  // 목록이 펼쳐져 있으면 붙은 쪽 모서리를 펴고 목록과 같은 강조색 테두리. 포커스 링은 목록과 겹치므로 그리지 않음
  const stateClass = attachedSide
    ? `border-primary bg-surface text-text ${ATTACHED_RADIUS_CLASS[attachedSide]}`
    : getStateClass({ invalid, readOnly, disabled });
  const style: CSSProperties | undefined =
    height === undefined ? undefined : { height };

  return (
    <div
      ref={ref}
      style={style}
      className={`${BASE_CLASS} ${heightClass} ${SHAPE_CLASS[size]} ${stateClass}`}
    >
      {/* 앞 아이콘. 입력의 왼쪽 여백 안에 둠 */}
      {icon && (
        <Icon
          name={icon}
          className="-mr-1 ml-(--control-px) shrink-0 text-text-subtle"
        />
      )}

      {children}
      {end}
    </div>
  );
}
