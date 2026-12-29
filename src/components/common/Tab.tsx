/**
 * 공통 탭 묶음(`TabGroup`)과 탭(`Tab`)을 정의한다.
 *
 * `TabGroup` 안에 `Tab`을 놓고, 탭의 내용은 `Tab`의 children으로 넣는다.
 * 내용 없이 선택만 바꾸는 탭(기간 전환, 상태 필터)은 children 없이 `onChange`로 선택을 받는다.
 */
import { Children, isValidElement, useId, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { formatNumber } from "@/utils/formatUtil";

/**
 * 탭 모양.
 *
 * - `line`: 밑줄형. 화면 영역 전환
 * - `seg`: 회색 바탕 안의 알약. 기간 같은 작은 전환
 * - `chip`: 둥근 칩. 목록 상태 필터
 * - `box`: 박스형. 탭마다 바탕색이 있고, 내용을 테두리 있는 상자에 담음
 */
export type TabGroupVariantType = "line" | "seg" | "chip" | "box";

/** 탭 크기(높이). `xs` 28px, `sm` 32px, `md` 38px, `lg` 44px, `xl` 52px */
export type TabSizeType = "xs" | "sm" | "md" | "lg" | "xl";

/** `TabGroup`의 props */
type TabGroupProps = {
  /** 모양. 기본 `line` */
  variant?: TabGroupVariantType;

  /** 모든 탭의 크기. 기본 `md` */
  size?: TabSizeType;

  /** 모든 탭의 너비. 숫자는 px, 문자열은 그 단위 그대로 (예: `"8rem"`). `size`보다 우선 */
  width?: number | string;

  /** 탭들이 묶음의 너비를 같은 비율로 나눠 화면에 꽉 차는지 여부. 기본 `false` */
  full?: boolean;

  /**
   * 모든 탭의 너비를 가장 긴 탭에 맞춰 똑같이 하는지 여부. 기본 `false`.
   *
   * `full`이면 이미 같은 너비라 쓰지 않음
   */
  equal?: boolean;

  /**
   * 탭이 한 줄에 다 들어가지 않으면 다음 줄로 감기는지 여부. 기본 `false`.
   *
   * 기본은 가로로 스크롤함. 분류 필터처럼 탭이 많아 모두 보여야 할 때 씀. `full`·`equal`이면 쓰지 않음
   */
  wrap?: boolean;

  /** 처음 선택할 탭의 `value`. 기본은 첫 번째 탭 */
  defaultValue?: string;

  /** 선택된 탭의 `value`. 화면이 선택을 직접 관리할 때만 넘김 (`onChange`와 함께) */
  value?: string;

  /** 탭을 눌러 선택이 바뀔 때. 선택된 탭의 `value`를 받음 */
  onChange?: (value: string) => void;

  /** 배치(바깥 여백, 너비)에 쓸 클래스 */
  className?: string;

  /** `Tab` 목록 */
  children: ReactNode;
};

/** `Tab`의 props */
type TabProps = {
  /** 탭을 구분하는 값. 같은 `TabGroup` 안에서 겹치지 않음 */
  value: string;

  /** 탭에 보여줄 이름 */
  label: string;

  /** 이름 옆에 보여줄 건수 (예: 상태별 회원 수) */
  count?: number;

  /** 누를 수 없는지 여부 */
  disabled?: boolean;

  /** 이 탭의 크기. 없으면 `TabGroup`의 `size` */
  size?: TabSizeType;

  /** 이 탭의 너비. 숫자는 px, 문자열은 그 단위 그대로. `size`와 `TabGroup`의 `width`보다 우선 */
  width?: number | string;

  /** 탭을 선택했을 때 보여줄 내용. 없으면 선택만 바꿈 */
  children?: ReactNode;
};

/** 모양별 탭 줄 바깥의 꾸밈(밑줄, 바탕, 가로 스크롤) */
const LIST_CLASS: Record<TabGroupVariantType, string> = {
  line: "border-b border-border",
  seg: "rounded-control bg-surface-strong p-0.75",
  chip: "overflow-x-auto",
  box: "",
};

/** 모든 탭 버튼에 공통인 클래스 */
const BUTTON_BASE_CLASS =
  "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap font-semibold transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none";

/** 크기별 탭 버튼의 높이, 좌우 여백, 글자 크기 */
const SIZE_CLASS: Record<TabSizeType, string> = {
  xs: "h-7 px-2 text-control-xs",
  sm: "h-8 px-2.75 text-control-sm",
  md: "h-9.5 px-3.5 text-control",
  lg: "h-11 px-4 text-control",
  xl: "h-13 px-5 text-control-xl",
};

/** 모양별 탭 버튼의 모서리와 테두리. 박스형은 탭끼리 붙이고 양 끝 탭의 바깥 모서리만 둥글게 함 */
const SHAPE_CLASS: Record<TabGroupVariantType, string> = {
  line: "-mb-px border-b-2",
  seg: "rounded-lg",
  chip: "rounded-full border",
  box: "-ml-px border border-b-0 border-border first:ml-0 first:rounded-tl-lg last:rounded-tr-lg",
};

/** 모양별 선택된 탭 버튼의 색 */
const SELECTED_CLASS: Record<TabGroupVariantType, string> = {
  line: "border-primary text-primary",
  seg: "bg-surface text-text shadow-surface",
  chip: "border-text bg-text text-white",
  box: "bg-primary text-white",
};

/** 모양별 선택되지 않은 탭 버튼의 색 */
const UNSELECTED_CLASS: Record<TabGroupVariantType, string> = {
  line: "border-transparent text-text-muted hover:text-text",
  seg: "text-text-muted hover:text-text",
  chip: "border-border bg-surface text-text-muted hover:border-border-strong hover:text-text",
  box: "bg-surface text-text-muted hover:bg-surface-soft hover:text-text",
};

/**
 * 모양별 누를 수 없는 탭 버튼의 모양.
 *
 * 박스형은 탭마다 바탕이 있어 흐리게만 하면 일반 탭과 구분이 어려우므로 회색 바탕과 옅은 글자로 바꿈
 */
const DISABLED_CLASS: Record<TabGroupVariantType, string> = {
  line: "disabled:opacity-45",
  seg: "disabled:opacity-45",
  chip: "disabled:opacity-45",
  box: "disabled:bg-surface-strong disabled:text-text-subtle",
};

/** 모양별 내용 영역의 클래스. 박스형은 탭 줄 아래에 붙는 테두리 있는 상자 */
const PANEL_CLASS: Record<TabGroupVariantType, string> = {
  line: "pt-4",
  seg: "pt-4",
  chip: "pt-4",
  box: "rounded-b-lg border border-border bg-surface p-4",
};

/**
 * 탭 하나를 정한다.
 *
 * 혼자서는 아무것도 그리지 않는다. `TabGroup`이 이 props를 읽어 탭 버튼과 내용을 그린다.
 *
 * @param props 탭 속성
 * @param props.value 탭을 구분하는 값
 * @param props.label 탭에 보여줄 이름
 * @param props.count 이름 옆에 보여줄 건수
 * @param props.disabled 누를 수 없는지 여부
 * @param props.size 이 탭의 크기. 없으면 `TabGroup`의 `size`
 * @param props.width 이 탭의 너비. 숫자는 px
 * @param props.children 탭을 선택했을 때 보여줄 내용
 * @returns 항상 `null`
 */
export function Tab(_props: TabProps) {
  return null;
}

/**
 * children에서 `Tab`만 골라낸다.
 *
 * @param children `TabGroup`의 children
 * @returns `Tab` 요소 목록. 조건부로 숨긴 탭(`false`, `null`)은 빠짐
 */
function filterTabList(children: ReactNode) {
  const tabList: ReactElement<TabProps>[] = [];

  Children.forEach(children, (child) => {
    // Fragment 등으로 감싸면 탭으로 읽을 수 없으므로 `Tab`을 바로 놓은 것만 받음
    if (isValidElement<TabProps>(child) && child.type === Tab) {
      tabList.push(child);
    }
  });

  return tabList;
}

/**
 * 탭 버튼들을 늘어놓는 방식을 고른다.
 *
 * @param full 탭들이 줄을 꽉 채우는지 여부
 * @param equal 탭들의 너비를 가장 긴 탭에 맞추는지 여부
 * @param wrap 탭들이 넘치면 다음 줄로 감기는지 여부
 * @returns 탭 버튼들을 감싸는 줄의 클래스
 */
function getRowClass(full: boolean, equal: boolean, wrap: boolean) {
  // 꽉 채울 때는 줄 전체 너비를 탭 수로 똑같이 나눔
  if (full) return "grid w-full grid-flow-col auto-cols-fr";

  // 같은 너비로 둘 때는 칸 너비가 가장 긴 탭에 맞춰짐 (너비가 정해지지 않은 grid의 1fr 동작)
  if (equal) return "inline-grid grid-flow-col auto-cols-fr";

  // 감길 때는 줄 너비 안에서 넘치는 탭을 다음 줄로 보냄
  if (wrap) return "flex flex-wrap";

  return "inline-flex";
}

/**
 * 탭 줄과 선택된 탭의 내용을 그린다.
 *
 * 선택되지 않은 탭의 내용도 그려 두고 숨긴다. 탭을 옮겨 다녀도 입력값이 남게 하기 위해서다.
 *
 * @param props 탭 묶음 속성
 * @param props.variant 모양. 기본 `line`
 * @param props.size 모든 탭의 크기. 기본 `md`
 * @param props.width 모든 탭의 너비. 숫자는 px
 * @param props.full 탭들이 너비를 같은 비율로 나눠 꽉 차는지 여부. 기본 `false`
 * @param props.equal 모든 탭의 너비를 가장 긴 탭에 맞추는지 여부. 기본 `false`
 * @param props.wrap 탭이 넘치면 다음 줄로 감기는지 여부. 기본 `false`
 * @param props.defaultValue 처음 선택할 탭의 `value`
 * @param props.value 선택된 탭의 `value`. 화면이 선택을 직접 관리할 때
 * @param props.onChange 탭을 눌러 선택이 바뀔 때
 * @param props.className 배치(바깥 여백, 너비)에 쓸 클래스
 *
 * @example
 * <TabGroup>
 *   <Tab value="basic" label="기본 정보"><UserBasicForm /></Tab>
 *   <Tab value="role" label="권한"><UserRoleForm /></Tab>
 * </TabGroup>
 *
 * <TabGroup variant="chip" value={statusCd} onChange={handleChangeStatus}>
 *   <Tab value="all" label="전체" count={12480} />
 *   <Tab value="active" label="활성" count={9734} />
 * </TabGroup>
 */
export function TabGroup({
  variant = "line",
  size = "md",
  width,
  full = false,
  equal = false,
  wrap = false,
  defaultValue,
  value,
  onChange,
  className = "",
  children,
}: TabGroupProps) {
  const id = useId();
  const tabList = filterTabList(children);
  const firstValue = tabList[0]?.props.value;
  const [innerValue, setInnerValue] = useState(defaultValue ?? firstValue);

  // 화면이 선택을 관리하면 그 값을, 아니면 이 컴포넌트가 가진 값을 씀
  const wantedValue = value ?? innerValue;
  const hasWantedTab = tabList.some((tab) => tab.props.value === wantedValue);

  // 선택했던 탭이 조건부로 사라진 경우 첫 번째 탭을 보여줌
  const selectedValue = hasWantedTab ? wantedValue : firstValue;

  // seg는 바탕이 있어 꽉 차지 않을 때 내용 너비에 맞춤. 나머지는 밑줄·스크롤이 줄 전체에 걸침
  const isInline = variant === "seg" && !full;
  const listDisplayClass = isInline ? "inline-flex" : "flex";

  const rowClass = getRowClass(full, equal, wrap);

  // 칩만 탭 사이를 띄움. 박스형은 탭끼리 붙임
  const gapClass = variant === "chip" ? "gap-1.5" : "";

  /**
   * 탭을 누르면 선택을 바꾸고 화면에 알린다.
   *
   * @param tabValue 누른 탭의 `value`
   */
  function handleClickTab(tabValue: string) {
    setInnerValue(tabValue);
    onChange?.(tabValue);
  }

  return (
    <div className={className}>
      <div className={`${listDisplayClass} ${LIST_CLASS[variant]}`}>
        <div role="tablist" className={`${rowClass} ${gapClass}`}>
          {tabList.map((tab) => {
            const isSelected = tab.props.value === selectedValue;
            const colorClass = isSelected
              ? SELECTED_CLASS[variant]
              : UNSELECTED_CLASS[variant];

            // 탭에 따로 준 크기·너비가 묶음의 값보다 우선
            const tabSize = tab.props.size ?? size;
            const tabWidth = tab.props.width ?? width;

            // 선택된 칩·박스형 탭은 바탕이 짙어 건수를 흰색 계열로 둠
            const hasDarkBg =
              isSelected && (variant === "chip" || variant === "box");
            const countClass = hasDarkBg ? "text-white/60" : "text-text-subtle";

            return (
              <button
                key={tab.props.value}
                type="button"
                role="tab"
                id={`${id}-tab-${tab.props.value}`}
                aria-selected={isSelected}
                aria-controls={`${id}-panel-${tab.props.value}`}
                disabled={tab.props.disabled}
                style={{ width: tabWidth }}
                className={`${BUTTON_BASE_CLASS} ${SIZE_CLASS[tabSize]} ${SHAPE_CLASS[variant]} ${colorClass} ${DISABLED_CLASS[variant]}`}
                onClick={() => handleClickTab(tab.props.value)}
              >
                {tab.props.label}

                {/* 건수가 있는 탭만 이름 옆에 건수 표시 */}
                {tab.props.count !== undefined && (
                  <span className={`font-normal ${countClass}`}>
                    {formatNumber(tab.props.count)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 내용이 있는 탭만 내용 영역을 둠. 선택되지 않은 내용은 숨겨 입력값을 남김 */}
      {tabList.map(
        (tab) =>
          tab.props.children != null && (
            <div
              key={tab.props.value}
              role="tabpanel"
              id={`${id}-panel-${tab.props.value}`}
              aria-labelledby={`${id}-tab-${tab.props.value}`}
              hidden={tab.props.value !== selectedValue}
              className={PANEL_CLASS[variant]}
            >
              {tab.props.children}
            </div>
          ),
      )}
    </div>
  );
}
