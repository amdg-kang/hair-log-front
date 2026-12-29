/**
 * 선택 입력(`Select`)을 정의한다.
 *
 * 팝업은 Radix로 만든다. Radix가 아닌 팝업은 업무 팝업(Radix Dialog) 안에서 포커스가 막힌다.
 */
import { useId, useLayoutEffect, useRef, useState } from "react";
import type { ComponentProps } from "react";
import * as Popover from "@radix-ui/react-popover";
import { Command } from "cmdk";
import { Icon } from "@/components/common/Icon";
import { Tooltip } from "@/components/common/Tooltip";
import {
  CONTROL_INPUT_CLASS,
  ControlBox,
} from "@/components/common/form/ControlBox";
import type { ControlAttachedSideType } from "@/components/common/form/ControlBox";
import { Field } from "@/components/common/form/Field";
import type {
  FormFieldProps,
  FormSizeType,
  OptionType,
} from "@/components/common/form/formType";
import {
  getFieldMessageId,
  useFieldChange,
} from "@/components/common/form/useFieldChange";
import { useFieldRule } from "@/components/common/form/useFieldRule";

/** 한 개 선택과 여러 개 선택에 같이 쓰는 props */
type SelectBaseProps = FormFieldProps & {
  /** 라벨과 연결할 id. 없으면 자동으로 만듦 */
  id?: string;

  /** 선택지 목록 */
  options: OptionType[];

  /** 아무것도 고르지 않았을 때 보여줄 글자. 고를 수 있는 선택지는 아님 */
  placeholder?: string;

  /** 목록 위에 검색칸을 둘지 여부. 선택지가 많을 때 씀 */
  searchable?: boolean;

  /** 막는지 여부 */
  disabled?: boolean;

  /** 높이. 숫자는 px. `size`보다 우선 */
  height?: number | string;

  /** 화면 낭독기가 읽을 이름. 라벨이 없을 때 줌 */
  "aria-label"?: string;
};

/** `Select`의 props. `multiple`이면 값이 배열 */
type SelectProps = SelectBaseProps &
  (
    | {
        /** 여러 개 선택 여부 */
        multiple?: false;

        /** 고른 값. 고르지 않았으면 빈 문자열. 없으면(`undefined`, `null`) 고르지 않은 것으로 봄 */
        value?: string | null;

        /** 고른 값이 바뀔 때 */
        onChange?: (value: string) => void;
      }
    | {
        /** 여러 개 선택 여부 */
        multiple: true;

        /** 고른 값 목록. 없으면(`undefined`, `null`) 고르지 않은 것으로 봄 */
        value?: string[] | null;

        /** 고른 값이 바뀔 때. 선택지 순서대로 받음 */
        onChange?: (value: string[]) => void;
      }
  );

/**
 * 크기별 팝업 목록의 둥근 모서리. 입력 상자(`ControlBox`)와 같은 값.
 *
 * 상자에 붙는 쪽 모서리는 펴서 상자와 한 덩어리로 보이게 함
 */
const POPUP_RADIUS_CLASS: Record<FormSizeType, string> = {
  xs: "rounded-md",
  sm: "rounded-lg",
  md: "rounded-control",
  lg: "rounded-control",
  xl: "rounded-control",
};

/** 팝업 목록의 선택지 하나에 붙이는 클래스 */
const POPUP_ITEM_CLASS =
  "flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-control-sm text-text data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-40 data-[selected=true]:bg-primary-soft data-[selected=true]:text-primary-ink";

/**
 * 선택 입력을 그린다.
 *
 * @param props 입력 속성
 * @param props.label 입력 위에 보여줄 이름
 * @param props.required 필수 입력 여부
 * @param props.help 라벨 옆 도움말
 * @param props.name 폼 필드 이름
 * @param props.error 오류 문구
 * @param props.size 크기. 기본 `md`
 * @param props.width 너비. 숫자는 px
 * @param props.full 줄(`FormRow`, `SearchRow`) 바로 아래에서 남은 칸을 채우는지 여부. `Field`로 묶었으면 `Field`에 줌
 * @param props.height 높이. 숫자는 px
 * @param props.className 배치에 쓸 클래스
 * @param props.options 선택지 목록
 * @param props.placeholder 고르지 않았을 때 보여줄 글자
 * @param props.searchable 팝업 목록과 검색칸을 둘지 여부
 * @param props.multiple 여러 개 선택 여부
 * @param props.value 고른 값. `multiple`이면 배열
 * @param props.onChange 고른 값이 바뀔 때
 *
 * @example
 * <Select name="roleCd" label="역할" required options={roleOptionList} placeholder="선택하세요" value={form.roleCd} onChange={handleChangeRoleCd} />
 * <Select name="deptCd" label="부서" searchable options={deptOptionList} value={form.deptCd} onChange={handleChangeDeptCd} />
 * <Select name="authCdList" label="권한" multiple options={authOptionList} value={form.authCdList} onChange={handleChangeAuthCdList} />
 */
export function Select(props: SelectProps) {
  const {
    label,
    required = false,
    help,
    error,
    size = "md",
    width,
    height,
    className,
    id,
  } = props;

  const generatedId = useId();
  const selectId = id ?? generatedId;

  useFieldRule({
    kind: "option",
    name: props.name,
    label: label ?? props["aria-label"],
    required,
    disabled: props.disabled ?? false,
    value: props.value ?? null,
  });

  const describedBy = error ? getFieldMessageId(selectId) : undefined;

  // 펼침 화살표. 누르는 것은 상자 전체이므로 화살표는 마우스를 통과시킴
  const chevron = (
    <Icon
      name="chevron-down"
      className="pointer-events-none absolute right-(--control-px) shrink-0 text-text-subtle"
    />
  );

  return (
    <Field
      id={selectId}
      label={label}
      required={required}
      help={help}
      error={error}
      width={width}
      className={className}
    >
      <SelectPopup
        selectProps={props}
        selectId={selectId}
        size={size}
        height={height}
        invalid={!!error}
        describedBy={describedBy}
        chevron={chevron}
      />
    </Field>
  );
}

/** `SelectPopup`의 props */
type SelectPopupProps = {
  /** `Select`가 받은 props 전체. 한 개·여러 개 선택을 구분해 쓰기 위해 그대로 받음 */
  selectProps: SelectProps;

  /** 버튼의 id. 라벨과 연결 */
  selectId: string;

  /** 크기 */
  size: NonNullable<FormFieldProps["size"]>;

  /** 높이 */
  height?: number | string;

  /** 오류 상태 여부 */
  invalid: boolean;

  /** 오류 문구 요소의 id */
  describedBy?: string;

  /** 펼침 화살표 */
  chevron: ComponentProps<typeof ControlBox>["end"];
};

/**
 * 누르면 선택지 목록을 팝업으로 띄우는 선택 입력을 그린다.
 *
 * @param props 팝업 선택 속성
 * @param props.selectProps `Select`가 받은 props 전체
 * @param props.selectId 버튼의 id
 * @param props.size 크기
 * @param props.height 높이
 * @param props.invalid 오류 상태 여부
 * @param props.describedBy 오류 문구 요소의 id
 * @param props.chevron 펼침 화살표
 */
function SelectPopup({
  selectProps,
  selectId,
  size,
  height,
  invalid,
  describedBy,
  chevron,
}: SelectPopupProps) {
  const {
    label,
    required = false,
    options,
    placeholder,
    searchable = false,
    disabled = false,
  } = selectProps;
  const [isOpen, setIsOpen] = useState(false);

  // 한 개·여러 개 선택의 onChange를 한 함수로 부르려고 받는 값의 타입을 합침
  const sendChange = useFieldChange(
    selectProps.name,
    selectProps.onChange as ((value: string | string[]) => void) | undefined,
  );
  const commandRef = useRef<HTMLDivElement>(null);
  // 펼친 목록 요소. Radix Portal은 열린 다음 렌더에 목록을 붙이므로 ref 대신 state로 받아 붙은 뒤에 지켜봄
  const [content, setContent] = useState<HTMLDivElement | null>(null);

  // 목록이 펼쳐진 쪽. 아래 공간이 모자라면 Radix가 위로 펼침
  const [openSide, setOpenSide] = useState<ControlAttachedSideType>("bottom");

  // 목록이 펼쳐진 쪽을 따라 상자의 모서리를 바꾸도록, Radix가 붙이는 data-side를 지켜봄
  useLayoutEffect(() => {
    // 목록이 닫혀 있으면 지켜볼 요소가 없음
    if (!content) return;

    /**
     * 목록이 펼쳐진 쪽을 읽는다.
     */
    function updateOpenSide() {
      const side = content?.dataset.side;
      setOpenSide(side === "top" ? "top" : "bottom");
    }

    updateOpenSide();
    const observer = new MutationObserver(updateOpenSide);
    observer.observe(content, {
      attributes: true,
      attributeFilter: ["data-side"],
    });
    return () => observer.disconnect();
  }, [content]);

  // 한 개 선택도 목록으로 바꿔 두 경우를 같은 코드로 그림. 빈 문자열과 없는 값은 고르지 않은 것
  const selectedValueList = selectProps.multiple
    ? (selectProps.value ?? [])
    : [selectProps.value ?? ""].filter((value) => value !== "");

  const selectedLabel = options
    .filter((option) => selectedValueList.includes(option.value))
    .map((option) => option.label)
    .join(", ");

  const accessibleName = label ?? selectProps["aria-label"] ?? "항목 선택";

  /**
   * 선택지를 고른다. 여러 개 선택은 고른 것을 켜고 끄고, 한 개 선택은 고른 뒤 목록을 닫는다.
   *
   * @param optionValue 고른 선택지의 값
   */
  function handleSelectOption(optionValue: string) {
    if (selectProps.multiple) {
      const isSelected = selectedValueList.includes(optionValue);
      const nextSet = new Set(selectedValueList);

      // 이미 고른 것이면 빼고, 아니면 넣음
      if (isSelected) {
        nextSet.delete(optionValue);
      } else {
        nextSet.add(optionValue);
      }

      // 고른 순서가 아니라 선택지 순서로 넘김
      const nextValueList = options
        .filter((option) => nextSet.has(option.value))
        .map((option) => option.value);
      sendChange(nextValueList);
      return;
    }

    sendChange(optionValue);
    setIsOpen(false);
  }

  /**
   * 목록이 열리면 키보드로 바로 움직일 수 있게 포커스를 옮긴다.
   *
   * @param event 열릴 때의 포커스 이벤트
   */
  function handleOpenAutoFocus(event: Event) {
    // 검색칸이 있으면 Radix가 검색칸에 포커스를 줌
    if (searchable) return;

    // 검색칸이 없으면 목록에 포커스를 주어 ↑ / ↓로 움직이게 함
    event.preventDefault();
    commandRef.current?.focus();
  }

  return (
    <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
      <Popover.Anchor asChild>
        <ControlBox
          size={size}
          height={height}
          invalid={invalid}
          disabled={disabled}
          end={chevron}
          attachedSide={isOpen ? openSide : undefined}
        >
          <Popover.Trigger asChild>
            <button
              type="button"
              id={selectId}
              disabled={disabled}
              aria-required={required || undefined}
              aria-invalid={invalid}
              aria-describedby={describedBy}
              className={`${CONTROL_INPUT_CLASS} flex cursor-pointer items-center pr-8 text-left`}
            >
              {/* 고른 것이 많아 글자가 잘리면 마우스를 올렸을 때 전체를 보여줌 */}
              <Tooltip content={selectedLabel} overflowOnly disabled={isOpen}>
                <span
                  className={`block min-w-0 flex-1 truncate ${selectedLabel ? "" : "text-text-subtle"}`}
                >
                  {selectedLabel || placeholder || " "}
                </span>
              </Tooltip>
            </button>
          </Popover.Trigger>
        </ControlBox>
      </Popover.Anchor>

      <Popover.Portal>
        <Popover.Content
          ref={setContent}
          align="start"
          // 상자 테두리와 목록 테두리가 한 줄로 겹치도록 1px 당겨 붙임
          sideOffset={-1}
          // 업무 팝업(z-90) 위, 툴팁(z-95) 아래. 너비는 상자와 같음
          className={`z-92 w-(--radix-popover-trigger-width) animate-fade-in border border-primary bg-surface p-1 shadow-lg ${POPUP_RADIUS_CLASS[size]} data-[side=bottom]:rounded-t-none data-[side=top]:rounded-b-none`}
          onOpenAutoFocus={handleOpenAutoFocus}
        >
          <Command
            ref={commandRef}
            label={accessibleName}
            shouldFilter={searchable}
            loop
            tabIndex={searchable ? undefined : -1}
            className="outline-none"
          >
            {/* 검색칸. 이름과 값으로 거름 */}
            {searchable && (
              <div className="mb-1 flex items-center gap-2 border-b border-border px-2 pb-1 text-text-subtle">
                <Icon name="search" size="sm" />
                <Command.Input
                  aria-label={`${accessibleName} 검색`}
                  placeholder="검색어 입력"
                  className="h-9 min-w-0 flex-1 bg-transparent text-control-sm text-text outline-none placeholder:text-text-subtle"
                />
              </div>
            )}

            <Command.List className="max-h-60 overflow-auto">
              <Command.Empty className="py-6 text-center text-xs text-text-subtle">
                {searchable
                  ? "검색 결과가 없습니다."
                  : "선택할 항목이 없습니다."}
              </Command.Empty>

              {options.map((option) => {
                const isSelected = selectedValueList.includes(option.value);

                // 한 개 선택은 고른 항목의 글자를 강조. 여러 개 선택은 앞의 체크로 표시
                const selectedClass =
                  isSelected && !selectProps.multiple
                    ? "font-semibold text-primary-ink"
                    : "";

                return (
                  <Command.Item
                    key={option.value}
                    value={option.value}
                    keywords={[option.label]}
                    disabled={option.disabled}
                    className={`${POPUP_ITEM_CLASS} ${selectedClass}`}
                    onSelect={() => handleSelectOption(option.value)}
                  >
                    {/* 여러 개 선택만 체크를 둠. 고르지 않은 항목도 자리를 비워 글자 위치를 맞춤 */}
                    {selectProps.multiple && (
                      <Icon
                        name="check"
                        size="sm"
                        className={
                          isSelected
                            ? "shrink-0 text-primary"
                            : "invisible shrink-0"
                        }
                      />
                    )}

                    {option.label}
                  </Command.Item>
                );
              })}
            </Command.List>
          </Command>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
