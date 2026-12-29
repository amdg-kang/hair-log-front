/**
 * 체크박스(`Checkbox`)를 정의한다.
 *
 * 하나짜리와 여러 개를 이 컴포넌트 하나로 쓴다. 넘기는 값의 모양은 선택지와 `multiple`로 정해진다.
 * `value`는 비어 있을 수 있어(`undefined`, `null`) 값의 타입으로는 구분하지 않는다.
 *
 * | 구분                        | `value` 타입     | 쓰는 곳             | `onChange`가 넘기는 값 |
 * | --------------------------- | ---------------- | ------------------- | ---------------------- |
 * | 선택지에 `value` 없음       | `boolean`        | 동의, 전체 선택     | `true` / `false`       |
 * | 선택지에 `value` 있음       | `string \| null` | 하나짜리            | 값 / 해제하면 `null`   |
 * | `multiple`                  | `string[]`       | 여러 개             | 체크한 값 목록         |
 */
import { useId } from "react";
import type { ReactElement } from "react";
import { Icon } from "@/components/common/Icon";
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

/** 값의 모양과 관계없이 같은 props. 크기는 하나뿐이라 `size`는 받지 않음 */
type CheckboxBaseProps = Omit<FormFieldProps, "size"> & {
  /** 첫 번째 체크박스의 id. 없으면 자동으로 만듦 */
  id?: string;

  /** 선택지 방향. 기본 `H`(가로) */
  direction?: OptionDirectionType;

  /** 가로일 때 한 줄의 최대 개수. 넘치면 줄바꿈. 없으면 영역 너비에 따라 정함 */
  columns?: number;

  /** 가로일 때 선택지 하나의 너비. 기본 `column` */
  itemWidth?: OptionItemWidthType;

  /** 모든 선택지를 막는지 여부 */
  disabled?: boolean;
};

/** 체크 여부만 넘기는 체크박스의 props. 선택지에 `value`가 없음 */
type CheckboxBooleanProps = CheckboxBaseProps & {
  /** 선택지. 보통 하나 */
  options: Omit<OptionType, "value">[];

  /** 여러 개 선택 여부 */
  multiple?: false;

  /** 체크 여부. 없으면(`undefined`, `null`) 해제한 것으로 봄 */
  value?: boolean | null;

  /** 체크 여부가 바뀔 때 */
  onChange?: (value: boolean) => void;

  /** 일부만 체크된 상태(−)로 보여줄지 여부. 전체 선택 체크박스에 씀 */
  indeterminate?: boolean;
};

/** 체크하면 선택지의 값을, 해제하면 `null`을 넘기는 체크박스의 props */
type CheckboxValueProps = CheckboxBaseProps & {
  /** 선택지. 보통 하나 */
  options: OptionType[];

  /** 여러 개 선택 여부 */
  multiple?: false;

  /** 체크한 선택지의 값. 해제했으면 `null`. `undefined`도 해제한 것으로 봄 */
  value?: string | null;

  /** 바뀔 때. 체크하면 선택지의 값, 해제하면 `null` */
  onChange?: (value: string | null) => void;
};

/** 체크한 값 목록을 넘기는 체크박스의 props */
type CheckboxListProps = CheckboxBaseProps & {
  /** 선택지 */
  options: OptionType[];

  /** 여러 개 선택 여부. 값이 목록(`string[]`)이 됨 */
  multiple: true;

  /** 체크한 값 목록. 없으면(`undefined`, `null`) 모두 해제한 것으로 봄 */
  value?: string[] | null;

  /** 바뀔 때. 체크한 값 목록을 선택지 순서대로 받음 */
  onChange?: (value: string[]) => void;
};

/** `Checkbox`의 props. 세 가지 중 하나 */
type CheckboxProps =
  CheckboxBooleanProps | CheckboxValueProps | CheckboxListProps;

/** 체크박스 상자. 바탕 모양은 이 요소가, 체크 표시는 옆의 아이콘이 그림 */
const CHECK_INPUT_CLASS =
  "peer absolute inset-0 m-0 cursor-pointer appearance-none rounded-md border-[1.5px] border-border-strong bg-surface transition-colors hover:border-primary checked:border-primary checked:bg-primary indeterminate:border-primary indeterminate:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed aria-invalid:border-danger";

/**
 * 체크 여부만 넘기는 체크박스인지 확인한다.
 *
 * @param props 체크박스 props
 * @returns 선택지에 `value`가 없으면 `true`
 */
function isBooleanProps(props: CheckboxProps): props is CheckboxBooleanProps {
  const firstOption = props.options[0];
  return firstOption !== undefined && !("value" in firstOption);
}

/**
 * 체크한 값 목록을 넘기는 체크박스인지 확인한다.
 *
 * @param props 체크박스 props
 * @returns `multiple`이면 `true`
 */
function isListProps(props: CheckboxProps): props is CheckboxListProps {
  return props.multiple === true;
}

/**
 * 체크박스를 그린다.
 *
 * 함수 오버로드로 값의 모양마다 `onChange`가 받는 값의 타입을 나눈다.
 * 화면은 형 변환 없이 폼 값의 타입 그대로 받는다. (props 하나에 합치면 `onChange`의 값이 세 타입의 합이 되어 화면에서 형 변환이 필요함)
 *
 * @param props 체크박스 속성
 * @param props.label 묶음 위에 보여줄 이름
 * @param props.required 필수 입력 여부
 * @param props.help 라벨 옆 도움말
 * @param props.name 폼 필드 이름
 * @param props.error 오류 문구
 * @param props.width 너비. 숫자는 px
 * @param props.full 줄(`FormRow`, `SearchRow`) 바로 아래에서 남은 칸을 채우는지 여부. `Field`로 묶었으면 `Field`에 줌
 * @param props.className 배치에 쓸 클래스
 * @param props.options 선택지
 * @param props.multiple 여러 개 선택 여부
 * @param props.value 체크 상태. `boolean`, 값(`string | null`), 값 목록(`string[]`) 중 하나. 없으면 해제한 것으로 봄
 * @param props.onChange 바뀔 때. `value`와 같은 타입을 받음
 * @param props.direction 선택지 방향. 기본 `H`
 * @param props.columns 가로일 때 한 줄의 최대 개수
 * @param props.itemWidth 가로일 때 선택지 하나의 너비. 기본 `column`
 * @param props.disabled 모든 선택지를 막는지 여부
 *
 * @example
 * <Checkbox name="isAgreed" options={[{ label: "개인정보 수집에 동의" }]} value={isAgreed} onChange={setIsAgreed} />
 * <Checkbox name="postTypeCd" options={[{ value: "NOTICE", label: "공지로 등록" }]} value={form.postTypeCd} onChange={handleChangePostTypeCd} />
 * <Checkbox name="authCdList" label="권한" required multiple options={authOptionList} value={form.authCdList} error={formError.authCdList} onChange={handleChangeAuthCdList} />
 */
export function Checkbox(props: CheckboxBooleanProps): ReactElement;
export function Checkbox(props: CheckboxValueProps): ReactElement;
export function Checkbox(props: CheckboxListProps): ReactElement;
export function Checkbox(props: CheckboxProps) {
  const {
    label,
    required = false,
    help,
    error,
    width,
    className,
    id,
    name,
    direction = "H",
    columns,
    itemWidth = "column",
    disabled = false,
    options,
    value,
  } = props;

  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const describedBy = error ? getFieldMessageId(checkboxId) : undefined;

  useFieldRule({
    kind: "option",
    name,
    label,
    required,
    disabled,
    value: value ?? null,
  });

  // 세 가지 onChange를 한 함수로 부르려고 받는 값의 타입을 합침
  const sendChange = useFieldChange(
    name,
    props.onChange as
      ((value: boolean | string | null | string[]) => void) | undefined,
  );

  // 일부만 체크된 상태는 체크 여부만 넘기는 체크박스에만 있음
  const indeterminate = isBooleanProps(props) && props.indeterminate === true;

  /**
   * 선택지가 체크되어 있는지 확인한다.
   *
   * @param optionValue 선택지의 값. 체크 여부만 넘기는 체크박스는 없음
   * @returns 체크되어 있으면 `true`
   */
  function isChecked(optionValue: string | undefined) {
    // 체크 여부만 넘기면 모든 선택지가 같은 상태
    if (typeof value === "boolean") return value;

    // 값이 없거나 선택지에 값이 없으면 해제한 것
    if (value === undefined || value === null) return false;
    if (optionValue === undefined) return false;

    if (Array.isArray(value)) return value.includes(optionValue);
    return value === optionValue;
  }

  /**
   * 체크가 바뀌면 `value`와 같은 모양으로 넘긴다.
   *
   * @param optionValue 바뀐 선택지의 값
   * @param checked 바뀐 뒤 체크 여부
   */
  function handleChangeCheck(
    optionValue: string | undefined,
    checked: boolean,
  ) {
    if (isBooleanProps(props)) {
      sendChange(checked);
      return;
    }

    // 값이 없는 선택지는 체크 여부만 넘기는 체크박스에만 씀
    if (optionValue === undefined) return;

    if (isListProps(props)) {
      const nextSet = new Set(props.value ?? []);

      // 체크하면 넣고, 해제하면 뺌
      if (checked) {
        nextSet.add(optionValue);
      } else {
        nextSet.delete(optionValue);
      }

      // 체크한 순서가 아니라 선택지 순서로 넘김
      const nextValueList = props.options
        .filter((option) => nextSet.has(option.value))
        .map((option) => option.value);
      sendChange(nextValueList);
      return;
    }

    sendChange(checked ? optionValue : null);
  }

  const items = options.map((option, i) => {
    const optionValue = "value" in option ? option.value : undefined;
    const isOptionDisabled = disabled || option.disabled === true;
    const inputId = i === 0 ? checkboxId : `${checkboxId}-${i}`;

    // 막힌 선택지는 흐리게, 누를 수 없음을 커서로 알림
    const stateClass = isOptionDisabled
      ? "cursor-not-allowed opacity-45"
      : "cursor-pointer";

    return (
      <label
        key={optionValue ?? i}
        className={`${OPTION_ITEM_CLASS} ${stateClass}`}
      >
        <span className="relative grid size-4.5 shrink-0 place-items-center">
          <input
            ref={(input) => {
              // indeterminate는 HTML 속성이 없어 요소에 직접 지정
              if (input) input.indeterminate = indeterminate;
            }}
            id={inputId}
            type="checkbox"
            name={name}
            value={optionValue}
            checked={isChecked(optionValue)}
            disabled={isOptionDisabled}
            aria-required={required || undefined}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            className={CHECK_INPUT_CLASS}
            onChange={(event) =>
              handleChangeCheck(optionValue, event.target.checked)
            }
          />

          {/* 체크 표시. 일부만 체크된 상태는 가로줄 */}
          <Icon
            name={indeterminate ? "minus" : "check"}
            size="xs"
            strokeWidth={3.5}
            className="pointer-events-none relative text-white opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-100"
          />
        </span>

        <span className={OPTION_TEXT_CLASS}>{option.label}</span>
      </label>
    );
  });

  // 라벨이 있으면 라벨이 선택지 묶음 전체의 이름
  const isGroup = label !== undefined;

  return (
    <Field
      id={checkboxId}
      label={label}
      required={required}
      help={help}
      error={error}
      group={isGroup}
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
