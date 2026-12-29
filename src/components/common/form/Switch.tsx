/**
 * 스위치(`Switch`)를 정의한다.
 *
 * 켜고 끄는 두 상태를 고른다. 넘기는 값의 모양은 `Checkbox`처럼 선택지에 `value`가 있는지로 정해진다.
 * `value`는 비어 있을 수 있어(`undefined`, `null`) 값의 타입으로는 구분하지 않는다.
 *
 * | 선택지                 | `value` 타입     | 켜면                     | 끄면             |
 * | ---------------------- | ---------------- | ------------------------ | ---------------- |
 * | 1개, `value` 없음      | `boolean`        | `true`                   | `false`          |
 * | 1개                    | `string \| null` | 그 선택지의 값           | `null`           |
 * | 2개 (예: `Y` / `N`)    | `string \| null` | `checkedValue`의 선택지  | 다른 선택지의 값 |
 */
import { useId } from "react";
import type { ChangeEvent, ReactElement } from "react";
import { Field } from "@/components/common/form/Field";
import type {
  FormFieldProps,
  OptionType,
} from "@/components/common/form/formType";
import {
  getFieldMessageId,
  useFieldChange,
} from "@/components/common/form/useFieldChange";
import { useFieldRule } from "@/components/common/form/useFieldRule";

/** 값의 모양과 관계없이 같은 props. 크기는 하나뿐이라 `size`는 받지 않음 */
type SwitchBaseProps = Omit<FormFieldProps, "size"> & {
  /** 스위치의 id. 없으면 자동으로 만듦 */
  id?: string;

  /** 막는지 여부 */
  disabled?: boolean;

  /** 지금 상태의 선택지 이름을 스위치 옆에 보여줄지 여부. 기본 `true` */
  showLabel?: boolean;

  /** 화면 낭독기가 읽을 이름. 라벨도 옆 글자도 없을 때 줌 */
  "aria-label"?: string;
};

/** 켜짐 여부만 넘기는 스위치의 props. 선택지에 `value`가 없음 */
type SwitchBooleanProps = SwitchBaseProps & {
  /** 선택지 하나. 이름을 스위치 옆에 보여줌 */
  options: Omit<OptionType, "value">[];

  /** 켜짐 여부. 없으면(`undefined`, `null`) 꺼진 것으로 봄 */
  value?: boolean | null;

  /** 켜짐 여부가 바뀔 때 */
  onChange?: (value: boolean) => void;
};

/** 선택지의 값을 넘기는 스위치의 props */
type SwitchValueProps = SwitchBaseProps & {
  /** 선택지 1개 또는 2개 (예: `[{ value: "Y", label: "사용" }, { value: "N", label: "미사용" }]`) */
  options: OptionType[];

  /** 지금 값. 선택지가 1개이고 꺼져 있으면 `null`. `undefined`도 꺼진 것으로 봄 */
  value?: string | null;

  /** 바뀔 때. 켜면 켜짐 선택지의 값, 끄면 다른 선택지의 값(1개면 `null`) */
  onChange?: (value: string | null) => void;

  /** 켜짐으로 쓸 선택지의 값. 없으면 첫 번째 선택지 */
  checkedValue?: string;
};

/** `Switch`의 props. 두 가지 중 하나 */
type SwitchProps = SwitchBooleanProps | SwitchValueProps;

/** 스위치 상태를 판단한 결과 */
type SwitchStateType = {
  /** 켜져 있는지 여부 */
  isOn: boolean;

  /** 지금 상태의 선택지 이름 */
  stateLabel: string;
};

/**
 * 켜짐 여부만 넘기는 스위치인지 확인한다.
 *
 * @param props 스위치 props
 * @returns 선택지에 `value`가 없으면 `true`
 */
function isBooleanProps(props: SwitchProps): props is SwitchBooleanProps {
  const firstOption = props.options[0];
  return firstOption !== undefined && !("value" in firstOption);
}

/**
 * 선택지의 값을 넘기는 스위치에서 켜짐·꺼짐 선택지를 찾는다.
 *
 * @param props 스위치 props
 * @returns 켜짐·꺼짐 선택지
 * - `onOption`: 켜짐 선택지. 선택지가 없으면 `undefined`
 * - `offOption`: 꺼짐 선택지. 선택지가 1개면 `undefined`
 */
function findSwitchOption(props: SwitchValueProps) {
  const onOption =
    props.options.find((option) => option.value === props.checkedValue) ??
    props.options[0];
  const offOption = props.options.find((option) => option !== onOption);
  return { onOption, offOption };
}

/**
 * 지금 켜져 있는지와 옆에 보여줄 이름을 정한다.
 *
 * @param props 스위치 props
 * @returns 스위치 상태
 * - `isOn`: 켜져 있는지 여부
 * - `stateLabel`: 지금 상태의 선택지 이름
 */
function getSwitchState(props: SwitchProps): SwitchStateType {
  if (isBooleanProps(props)) {
    return {
      isOn: props.value === true,
      stateLabel: props.options[0]?.label ?? "",
    };
  }

  const { onOption, offOption } = findSwitchOption(props);
  const isOn = onOption !== undefined && props.value === onOption.value;

  // 꺼짐 선택지가 없으면(1개) 꺼져 있어도 그 선택지의 이름을 보여줌
  const offLabel = offOption?.label ?? onOption?.label ?? "";
  const stateLabel = isOn && onOption ? onOption.label : offLabel;

  return { isOn, stateLabel };
}

/**
 * 스위치를 그린다.
 *
 * 함수 오버로드로 값의 모양마다 `onChange`가 받는 값의 타입을 나눈다. 화면은 형 변환 없이 받는다.
 *
 * @param props 스위치 속성
 * @param props.label 스위치 위에 보여줄 이름
 * @param props.required 필수 입력 여부
 * @param props.help 라벨 옆 도움말
 * @param props.name 폼 필드 이름
 * @param props.error 오류 문구
 * @param props.width 너비. 숫자는 px
 * @param props.full 줄(`FormRow`, `SearchRow`) 바로 아래에서 남은 칸을 채우는지 여부. `Field`로 묶었으면 `Field`에 줌
 * @param props.className 배치에 쓸 클래스
 * @param props.options 선택지 1개 또는 2개
 * @param props.value 지금 값
 * @param props.onChange 바뀔 때
 * @param props.checkedValue 켜짐으로 쓸 선택지의 값. 없으면 첫 번째
 * @param props.showLabel 지금 상태의 선택지 이름을 옆에 보여줄지 여부. 기본 `true`
 * @param props.disabled 막는지 여부
 *
 * @example
 * <Switch name="useYn" label="사용 여부" options={[{ value: "Y", label: "사용" }, { value: "N", label: "미사용" }]} value={form.useYn} onChange={handleChangeUseYn} />
 * <Switch name="isPushOn" options={[{ label: "푸시 알림" }]} value={isPushOn} onChange={setIsPushOn} />
 */
export function Switch(props: SwitchBooleanProps): ReactElement;
export function Switch(props: SwitchValueProps): ReactElement;
export function Switch(props: SwitchProps) {
  const {
    label,
    required = false,
    help,
    error,
    width,
    className,
    id,
    name,
    disabled = false,
    showLabel = true,
  } = props;

  const generatedId = useId();
  const switchId = id ?? generatedId;

  // 두 가지 onChange를 한 함수로 부르려고 받는 값의 타입을 합침
  const sendChange = useFieldChange(
    name,
    props.onChange as ((value: boolean | string | null) => void) | undefined,
  );
  const { isOn, stateLabel } = getSwitchState(props);

  useFieldRule({
    kind: "option",
    name,
    label: label ?? props["aria-label"],
    required,
    disabled,
    value: props.value ?? null,
  });

  // 옆 글자를 숨기고 라벨도 없으면 화면 낭독기가 읽을 이름이 없으므로 받은 이름, 없으면 선택지 이름을 씀
  const isNameMissing = !showLabel && label === undefined;
  const ariaLabel = isNameMissing
    ? (props["aria-label"] ?? stateLabel)
    : undefined;

  /**
   * 켜고 끄면 `value`와 같은 모양으로 넘긴다.
   *
   * @param event 변경 이벤트
   */
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const checked = event.target.checked;

    if (isBooleanProps(props)) {
      sendChange(checked);
      return;
    }

    const { onOption, offOption } = findSwitchOption(props);
    if (onOption === undefined) return;

    // 끌 때 꺼짐 선택지가 없으면(1개) 값을 비움
    const offValue = offOption?.value ?? null;
    sendChange(checked ? onOption.value : offValue);
  }

  // 막혀 있으면 흐리게, 누를 수 없음을 커서로 알림
  const stateClass = disabled
    ? "cursor-not-allowed opacity-45"
    : "cursor-pointer";

  return (
    <Field
      id={switchId}
      label={label}
      required={required}
      help={help}
      error={error}
      width={width}
      className={className}
    >
      <label
        className={`inline-flex min-h-5.5 w-fit items-center gap-2.5 text-control text-text ${stateClass}`}
      >
        <span className="relative inline-block h-5.5 w-9 shrink-0">
          <input
            id={switchId}
            type="checkbox"
            role="switch"
            name={name}
            checked={isOn}
            disabled={disabled}
            aria-label={ariaLabel}
            aria-required={required || undefined}
            aria-invalid={!!error}
            aria-describedby={error ? getFieldMessageId(switchId) : undefined}
            className="peer absolute inset-0 z-1 m-0 cursor-pointer opacity-0 disabled:cursor-not-allowed"
            onChange={handleChange}
          />

          {/* 바탕. 켜지면 강조색, 오류면 위험 색 테두리 */}
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-border-strong transition-colors peer-checked:bg-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary peer-aria-invalid:ring-2 peer-aria-invalid:ring-danger"
          />

          {/* 손잡이. 켜지면 오른쪽으로 */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0.5 left-0.5 size-4.5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-3.5"
          />
        </span>

        {showLabel && <span>{stateLabel}</span>}
      </label>
    </Field>
  );
}
