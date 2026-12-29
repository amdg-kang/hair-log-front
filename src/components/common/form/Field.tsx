/**
 * 폼 입력의 틀(`Field`)을 정의한다.
 *
 * 라벨, 필수 표시(`*`), 도움말 아이콘, 입력, 오류 문구를 위에서 아래로 놓는다.
 * 모든 폼 입력이 안에서 쓰고, 화면은 입력 여러 개를 라벨 하나로 묶을 때 직접 쓴다.
 */
import { useEffect, useId, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/common/Icon";
import { Tooltip } from "@/components/common/Tooltip";
import type { FormFieldProps } from "@/components/common/form/formType";
import { getFieldMessageId } from "@/components/common/form/useFieldChange";

/** 포커스를 받을 수 있는 요소. 오류 표시가 붙은 요소가 없는 틀(입력 여러 개를 묶은 틀)에서 씀 */
const FOCUSABLE_SELECTOR = "input, button, textarea, select, [tabindex]";

/** 이번 검사로 오류가 새로 생긴 틀. 한 번에 모아 가장 앞의 칸 하나로만 이동함 */
let pendingFieldList: HTMLElement[] = [];

/**
 * 오류가 새로 생긴 틀 중 화면에서 가장 앞에 있는 칸으로 스크롤하고 포커스한다.
 */
function moveToFirstErrorField() {
  const fieldList = pendingFieldList;
  pendingFieldList = [];

  let firstField: HTMLElement | undefined;
  for (const field of fieldList) {
    // 접혀 있거나 사라진 칸은 포커스를 받을 수 없으므로 건너뜀
    if (!field.isConnected || field.offsetParent === null) continue;

    const isBeforeFirst =
      firstField === undefined ||
      (firstField.compareDocumentPosition(field) &
        Node.DOCUMENT_POSITION_PRECEDING) !==
        0;
    if (isBeforeFirst) firstField = field;
  }
  if (!firstField) return;

  const target =
    firstField.querySelector<HTMLElement>('[aria-invalid="true"]') ??
    firstField.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
  if (!target) return;

  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: "center", behavior: "smooth" });
}

/**
 * 오류가 새로 생긴 틀을 모아 두고, 이번에 생긴 오류를 다 모은 뒤 가장 앞의 칸으로 이동한다.
 *
 * @param field 오류가 새로 생긴 틀 요소
 */
function moveToErrorField(field: HTMLElement) {
  pendingFieldList.push(field);

  // 같은 검사에서 생긴 오류는 한 번만 이동하므로 첫 번째 틀이 예약함
  if (pendingFieldList.length > 1) return;
  queueMicrotask(moveToFirstErrorField);
}

/** `Field`의 props. 값이 없는 틀이라 `name`은 받지 않음 */
type FieldProps = Omit<FormFieldProps, "size" | "name"> & {
  /**
   * 라벨과 연결할 입력 요소의 id.
   *
   * 화면에서 직접 쓸 때는 안에 넣은 입력 요소에도 같은 id를 줌. 없으면 자동으로 만듦
   */
  id?: string;

  /**
   * 안의 입력이 여러 개의 선택지(체크박스, 라디오)인지 여부.
   *
   * `true`면 라벨이 입력 하나가 아니라 묶음 전체의 이름이 됨
   */
  group?: boolean;

  /** 오류가 없을 때 오류 자리에 보여줄 안내 (예: Caps Lock 켜짐) */
  notice?: ReactNode;

  /** 입력 요소 */
  children: ReactNode;
};

/**
 * 폼 입력의 틀을 그린다.
 *
 * 라벨이 있으면 오류가 없어도 오류 문구 자리(한 줄)를 비워 둔다. 오류가 생겨도 아래 내용이 밀리지 않는다.
 * 라벨이 없으면(조회 조건 한 줄 등) 자리를 비우지 않고 오류가 있을 때만 문구를 보여준다.
 * 오류가 새로 생기면 그 칸으로 스크롤하고 포커스한다. 여러 칸에 한꺼번에 생기면 가장 앞의 칸으로 간다.
 *
 * @param props 틀 속성
 * @param props.id 라벨과 연결할 입력 요소의 id
 * @param props.label 입력 위에 보여줄 이름
 * @param props.required 필수 입력 여부. 라벨 옆에 `*` 표시
 * @param props.help 라벨 옆 도움말 아이콘을 누르면 보여줄 설명
 * @param props.error 오류 문구
 * @param props.group 안의 입력이 여러 개의 선택지인지 여부
 * @param props.notice 오류가 없을 때 오류 자리에 보여줄 안내
 * @param props.width 너비. 숫자는 px. 놓인 곳보다 넓으면 놓인 곳에 맞춤
 * @param props.full 줄(`FormRow`, `SearchRow`) 바로 아래에서 남은 칸을 채우는지 여부. 묶은 입력이 아니라 이 틀에 줌
 * @param props.className 배치(바깥 여백, 너비, 정렬)에 쓸 클래스
 *
 * @example
 * <Field label="휴대전화" required help="본인 명의만 가능합니다." error={formError.phone}>
 *   <div className="flex gap-2">
 *     <Select name="carrierCd" options={carrierOptionList} value={form.carrierCd} onChange={handleChangeCarrier} />
 *     <InputPhone name="phone" value={form.phone} onChange={handleChangePhone} />
 *   </div>
 * </Field>
 */
export function Field({
  id,
  label,
  required = false,
  help,
  error,
  group = false,
  notice,
  width,
  className = "",
  children,
}: FieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const labelId = `${fieldId}-label`;
  const messageId = getFieldMessageId(fieldId);
  const fieldRef = useRef<HTMLDivElement>(null);
  const previousErrorRef = useRef(error);

  // 검사해서 오류가 새로 생기면 그 칸으로 이동함
  useEffect(() => {
    const hadError = !!previousErrorRef.current;
    previousErrorRef.current = error;

    // 이미 보이던 오류의 문구만 바뀌었거나 오류가 사라진 경우는 이동하지 않음
    if (!error || hadError) return;

    if (fieldRef.current) moveToErrorField(fieldRef.current);
  }, [error]);

  // 라벨이 있으면 오류가 없어도 자리를 비워 두어 오류가 생길 때 아래가 밀리지 않게 함
  const isMessageShown = label !== undefined || !!error || !!notice;

  const style: CSSProperties | undefined =
    width === undefined ? undefined : { width };

  return (
    <div
      ref={fieldRef}
      // 선택지 묶음은 라벨이 묶음 전체의 이름이 되도록 group으로 읽게 함
      role={group ? "group" : undefined}
      aria-labelledby={group && label ? labelId : undefined}
      style={style}
      className={`flex max-w-full min-w-0 flex-col gap-1.5 ${className}`}
    >
      {/* 라벨 줄. 이름, 필수 표시, 도움말 아이콘 */}
      {label !== undefined && (
        <div className="flex min-h-5 min-w-0 items-center gap-1">
          <FieldLabel
            id={labelId}
            htmlFor={group ? undefined : fieldId}
            label={label}
            required={required}
          />

          {/* 도움말은 아이콘을 누를 때만 열어 라벨 줄을 짧게 유지함 */}
          {help && <FieldHelp label={label} help={help} />}
        </div>
      )}

      {children}

      {isMessageShown && (
        <FieldMessage id={messageId} error={error} notice={notice} />
      )}
    </div>
  );
}

/** `FieldLabel`의 props */
type FieldLabelProps = {
  /** 라벨 요소의 id. 선택지 묶음이 이름으로 가리킴 */
  id: string;

  /** 연결할 입력 요소의 id. 선택지 묶음이면 없음 */
  htmlFor?: string;

  /** 이름 */
  label: string;

  /** 필수 입력 여부 */
  required: boolean;
};

/**
 * 라벨과 필수 표시를 그린다.
 *
 * @param props 라벨 속성
 * @param props.id 라벨 요소의 id
 * @param props.htmlFor 연결할 입력 요소의 id
 * @param props.label 이름
 * @param props.required 필수 입력 여부
 */
function FieldLabel({ id, htmlFor, label, required }: FieldLabelProps) {
  const labelClass =
    "truncate text-control-sm font-semibold whitespace-nowrap text-text-muted";

  // 필수 표시는 화면 낭독기가 "별표"로 읽지 않게 숨기고, 입력 요소의 aria-required로 알림
  const requiredMark = required && (
    <span aria-hidden="true" className="ml-0.5 text-danger">
      *
    </span>
  );

  // 선택지 묶음은 누를 입력 요소 하나가 없으므로 label 대신 span
  if (htmlFor === undefined) {
    return (
      <span id={id} className={labelClass}>
        {label}
        {requiredMark}
      </span>
    );
  }

  return (
    <label id={id} htmlFor={htmlFor} className={labelClass}>
      {label}
      {requiredMark}
    </label>
  );
}

/** `FieldHelp`의 props */
type FieldHelpProps = {
  /** 입력 항목 이름. 도움말의 제목이 됨 */
  label: string;

  /** 설명 */
  help: string;
};

/**
 * 라벨 옆 도움말 아이콘과, 누르면 열리는 도움말 툴팁을 그린다.
 *
 * @param props 도움말 속성
 * @param props.label 입력 항목 이름
 * @param props.help 설명
 */
function FieldHelp({ label, help }: FieldHelpProps) {
  return (
    <Tooltip
      variant="help"
      trigger="click"
      closeButton
      title={label}
      icon="circle-question-mark"
      content={help}
    >
      <button
        type="button"
        aria-label={`${label} 도움말`}
        className="inline-flex size-4.5 shrink-0 items-center justify-center rounded-md text-text-subtle hover:bg-primary-soft hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
      >
        <Icon name="circle-question-mark" size="sm" />
      </button>
    </Tooltip>
  );
}

/** `FieldMessage`의 props */
type FieldMessageProps = {
  /** 입력 요소의 `aria-describedby`가 가리킬 id */
  id: string;

  /** 오류 문구 */
  error?: string;

  /** 오류가 없을 때 보여줄 안내 */
  notice?: ReactNode;
};

/**
 * 입력 아래 한 줄에 오류 문구나 안내를 그린다.
 *
 * 한 줄을 넘는 문구는 말줄임하고, 마우스를 올리면 전체를 툴팁으로 보여준다.
 *
 * @param props 문구 속성
 * @param props.id 입력 요소가 가리킬 id
 * @param props.error 오류 문구
 * @param props.notice 오류가 없을 때 보여줄 안내
 */
function FieldMessage({ id, error, notice }: FieldMessageProps) {
  const lineClass = "flex h-4 min-w-0 items-center gap-1 text-xs leading-4";

  // 오류가 안내보다 먼저. 오류가 생기면 안내 대신 오류를 보여줌
  if (error) {
    return (
      <p id={id} className={`${lineClass} text-danger-ink`}>
        <Icon name="circle-exclamation-point" size="xs" className="shrink-0" />
        <Tooltip content={error} overflowOnly>
          <span className="min-w-0 truncate">{error}</span>
        </Tooltip>
      </p>
    );
  }

  // 안내도 없으면 자리만 비워 둠
  if (!notice) return <p id={id} aria-hidden="true" className={lineClass} />;

  return (
    <p id={id} className={`${lineClass} text-warning-ink`}>
      {notice}
    </p>
  );
}
