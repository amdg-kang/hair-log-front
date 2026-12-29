/**
 * 라디오(`Radio`)를 정의한다.
 *
 * 선택지 중 하나만 고른다. 선택지 배치(방향, 한 줄 개수, 너비)는 `Checkbox`와 같다.
 */
import { useId } from "react";
import { Field } from "@/components/common/form/Field";
import type {
  FormFieldProps,
  OptionDirectionType,
  OptionItemWidthType,
  OptionType,
} from "@/components/common/form/formType";
import {
  OPTION_ITEM_CLASS,
  OPTION_TEXT_CLASS,
  CheckGroupLayout,
} from "@/components/common/form/CheckGroupLayout";
import {
  getFieldMessageId,
  useFieldChange,
} from "@/components/common/form/useFieldChange";
import { useFieldRule } from "@/components/common/form/useFieldRule";

/** `Radio`의 props. 크기는 하나뿐이라 `size`는 받지 않음 */
type RadioProps = Omit<FormFieldProps, "size"> & {
  /** 첫 번째 라디오의 id. 없으면 자동으로 만듦 */
  id?: string;

  /** 선택지 */
  options: OptionType[];

  /** 고른 값. 고르지 않았으면 빈 문자열. 없으면(`undefined`, `null`) 고르지 않은 것으로 봄 */
  value?: string | null;

  /** 고른 값이 바뀔 때 */
  onChange?: (value: string) => void;

  /** 선택지 방향. 기본 `H`(가로) */
  direction?: OptionDirectionType;

  /** 가로일 때 한 줄의 최대 개수. 넘치면 줄바꿈. 없으면 영역 너비에 따라 정함 */
  columns?: number;

  /** 가로일 때 선택지 하나의 너비. 기본 `column` */
  itemWidth?: OptionItemWidthType;

  /** 모든 선택지를 막는지 여부 */
  disabled?: boolean;
};

/** 라디오 동그라미. 가운데 점은 옆의 요소가 그림 */
const RADIO_INPUT_CLASS =
  "peer absolute inset-0 m-0 cursor-pointer appearance-none rounded-full border-[1.5px] border-border-strong bg-surface transition-colors hover:border-primary checked:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed aria-invalid:border-danger";

/**
 * 라디오를 그린다.
 *
 * @param props 라디오 속성
 * @param props.label 묶음 위에 보여줄 이름
 * @param props.required 필수 입력 여부
 * @param props.help 라벨 옆 도움말
 * @param props.name 폼 필드 이름
 * @param props.error 오류 문구
 * @param props.width 너비. 숫자는 px
 * @param props.full 줄(`FormRow`, `SearchRow`) 바로 아래에서 남은 칸을 채우는지 여부. `Field`로 묶었으면 `Field`에 줌
 * @param props.className 배치에 쓸 클래스
 * @param props.options 선택지
 * @param props.value 고른 값
 * @param props.onChange 고른 값이 바뀔 때
 * @param props.direction 선택지 방향. 기본 `H`
 * @param props.columns 가로일 때 한 줄의 최대 개수
 * @param props.itemWidth 가로일 때 선택지 하나의 너비. 기본 `column`
 * @param props.disabled 모든 선택지를 막는지 여부
 *
 * @example
 * <Radio name="statusCd" label="상태" options={statusOptionList} value={form.statusCd} onChange={handleChangeStatusCd} />
 */
export function Radio({
  label,
  required = false,
  help,
  error,
  width,
  className,
  id,
  name,
  options,
  value,
  onChange,
  direction = "H",
  columns,
  itemWidth = "column",
  disabled = false,
}: RadioProps) {
  const generatedId = useId();
  const radioId = id ?? generatedId;

  // 브라우저는 name이 같은 라디오를 한 묶음으로 봄. 열린 메뉴 탭마다 같은 name이 있을 수 있어 묶는 이름은 따로 만듦
  const radioName = radioId;
  const sendChange = useFieldChange(name, onChange);
  const describedBy = error ? getFieldMessageId(radioId) : undefined;

  useFieldRule({
    kind: "option",
    name,
    label,
    required,
    disabled,
    value: value ?? null,
  });

  const items = options.map((option, i) => {
    const isOptionDisabled = disabled || option.disabled === true;
    const inputId = i === 0 ? radioId : `${radioId}-${i}`;

    // 막힌 선택지는 흐리게, 누를 수 없음을 커서로 알림
    const stateClass = isOptionDisabled
      ? "cursor-not-allowed opacity-45"
      : "cursor-pointer";

    return (
      <label
        key={option.value}
        className={`${OPTION_ITEM_CLASS} ${stateClass}`}
      >
        <span className="relative grid size-4.5 shrink-0 place-items-center">
          <input
            id={inputId}
            type="radio"
            name={radioName}
            value={option.value}
            checked={value === option.value}
            disabled={isOptionDisabled}
            aria-required={required || undefined}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            className={RADIO_INPUT_CLASS}
            onChange={() => sendChange(option.value)}
          />

          {/* 고른 표시. 가운데 점 */}
          <span className="pointer-events-none relative size-2 rounded-full bg-primary opacity-0 peer-checked:opacity-100" />
        </span>

        <span className={OPTION_TEXT_CLASS}>{option.label}</span>
      </label>
    );
  });

  return (
    <Field
      id={radioId}
      label={label}
      required={required}
      help={help}
      error={error}
      group={label !== undefined}
      width={width}
      className={className}
    >
      <CheckGroupLayout
        direction={direction}
        columns={columns}
        itemWidth={itemWidth}
        labelList={options.map((option) => option.label)}
        items={items}
      />
    </Field>
  );
}
