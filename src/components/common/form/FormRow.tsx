/**
 * 폼 입력의 줄(`FormRow`)을 정의한다.
 *
 * 한 줄을 같은 너비의 칸으로 나누고 입력을 한 칸씩 놓는다. 기간(`DateRangePicker`)처럼 기본 칸 수(`colSpan`)가 있는 입력은 그만큼 차지한다.
 * 조회 조건의 줄(`SearchRow`)도 이 줄로 그린다.
 * 모바일은 화면이 좁아 기본 1칸이고 2칸을 넘지 않는다. 넘치는 입력은 다음 줄로 내려간다.
 * 화면은 이 파일 대신 `@/components/common/form/Form`에서 가져온다.
 */
import { Children, createContext, isValidElement, use, useEffect } from "react";
import type { ReactNode } from "react";
import { IS_PROD } from "@/constants/env";

/** PC 한 줄의 칸 수 */
export type FormColsType = 1 | 2 | 3 | 4 | 5;

/** 모바일 한 줄의 칸 수 */
export type FormColsMOType = 1 | 2;

/** `Form`이 받은 PC 칸 수. `Form` 밖이거나 받지 않았으면 `undefined` */
export const FormColsContext = createContext<FormColsType | undefined>(
  undefined,
);

/** `Form`이 받은 모바일 칸 수. `Form` 밖이거나 받지 않았으면 `undefined` */
export const FormColsMOContext = createContext<FormColsMOType | undefined>(
  undefined,
);

/** `Form`도 줄도 칸 수를 정하지 않았을 때의 PC 칸 수 */
const DEFAULT_COLS: FormColsType = 3;

/** `Form`도 줄도 모바일 칸 수를 정하지 않았을 때의 모바일 칸 수 */
const DEFAULT_COLS_MO: FormColsMOType = 1;

/** 칸 수별 모바일의 줄 나눔 */
const MOBILE_GRID_COLS_CLASS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
};

/** 입력이 차지하는 칸 수별 모바일 클래스 */
const MOBILE_COL_SPAN_CLASS: Record<number, string> = {
  1: "col-span-1",
  2: "col-span-2",
};

/** 칸 수별 PC의 줄 나눔. Tailwind가 클래스를 찾을 수 있게 전체 이름으로 적음 */
const GRID_COLS_CLASS: Record<FormColsType, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

/** 입력이 차지하는 칸 수별 PC 클래스 */
const COL_SPAN_CLASS: Record<number, string> = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  5: "lg:col-span-5",
};

/** `FormRow`의 props */
type FormRowProps = {
  /**
   * 줄에 놓을 입력. 폼 입력이나, 입력 여러 개를 라벨 하나로 묶은 `Field`.
   *
   * 입력마다 1칸(기간은 2칸)이고, `full`을 준 입력은 뒤 입력의 칸을 남기고 남은 칸을 채움
   */
  children: ReactNode;

  /**
   * 이 줄의 PC 칸 수(1~5). 없으면 `Form`의 `cols`, 그것도 없으면 3.
   *
   * 입력이 모바일 칸 수보다 많으면 넘치는 입력은 모바일에서 다음 줄로 내려감
   */
  cols?: FormColsType;

  /**
   * 이 줄의 모바일 칸 수(1~2). 없으면 `Form`의 `colsMO`, 그것도 없으면 1.
   *
   * PC 칸 수보다 클 수 없어, `cols`가 1이면 모바일도 1칸
   */
  colsMO?: FormColsMOType;
};

/** `full`을 읽기 위한 입력의 props */
type FormRowItemProps = {
  /** 남은 칸을 채우는지 여부 */
  full?: boolean;
};

/**
 * 입력이 `full` 없이 차지하는 칸 수를 구한다.
 *
 * 입력 컴포넌트에 `colSpan`(예: `DateRangePicker.colSpan = 2`)이 있으면 그 값, 없으면 1이다. 줄의 칸 수를 넘지 않는다.
 *
 * @param item 줄 안의 입력
 * @param cols 줄의 칸 수
 * @returns 차지하는 칸 수
 */
function getBaseSpan(item: ReactNode, cols: number) {
  // 입력 컴포넌트가 아닌 것(글자, HTML 태그)은 1칸
  if (!isValidElement(item) || typeof item.type === "string") return 1;

  const colSpan =
    "colSpan" in item.type && typeof item.type.colSpan === "number"
      ? item.type.colSpan
      : 1;

  return Math.min(colSpan, cols);
}

/**
 * 남은 칸을 채우는 입력인지 확인한다.
 *
 * @param item 줄 안의 입력
 * @returns `full`을 준 입력이면 `true`
 */
function isFullItem(item: ReactNode) {
  return isValidElement<FormRowItemProps>(item) && item.props.full === true;
}

/**
 * 모바일에서 입력마다 차지할 칸 수를 구한다.
 *
 * 입력이 한 줄에 다 들어가면 PC와 같은 규칙으로 나눈다.
 * 넘치면 다음 줄로 내려가므로 `full`을 준 입력은 한 줄을 다 쓰고 나머지는 1칸이다.
 *
 * @param itemList 줄 안의 입력 목록
 * @param mobileCols 모바일의 칸 수
 * @returns 입력마다의 칸 수
 */
function getMobileSpanList(itemList: ReactNode[], mobileCols: number) {
  // 한 줄에 다 들어가는 경우
  if (itemList.length <= mobileCols) return getSpanList(itemList, mobileCols);

  return itemList.map((item) =>
    isFullItem(item) ? mobileCols : getBaseSpan(item, mobileCols),
  );
}

/**
 * 줄 안의 입력마다 차지할 칸 수를 구한다.
 *
 * 입력은 기본 칸 수(보통 1칸, 기간은 2칸)만큼 차지한다. `full`을 준 입력은 뒤에 오는 입력의 칸을 남기고 그 줄의 남은 칸을 채운다.
 *
 * @param itemList 줄 안의 입력 목록
 * @param cols 줄의 칸 수
 * @returns 입력마다의 칸 수
 */
function getSpanList(itemList: ReactNode[], cols: number) {
  const baseSpanList = itemList.map((item) => getBaseSpan(item, cols));
  let usedCount = 0;

  return itemList.map((item, i) => {
    const baseSpan = baseSpanList[i];
    const restCount = baseSpanList
      .slice(i + 1)
      .reduce((sum, span) => sum + span, 0);

    // 채울 칸이 없으면(뒤 입력이 너무 많음) 기본 칸 수로 둠
    const span = isFullItem(item)
      ? Math.max(baseSpan, cols - usedCount - restCount)
      : baseSpan;

    usedCount += span;
    return span;
  });
}

/**
 * 폼 입력 한 줄을 그린다. 줄을 칸으로 나눠 입력마다 1칸에 놓는다. 모바일은 기본 1칸, 최대 2칸이고 넘치는 입력은 다음 줄로 내려간다.
 *
 * PC 칸 수는 이 줄의 `cols`, 없으면 감싼 `Form`의 `cols`, 그것도 없으면 3이다.
 * 모바일 칸 수는 이 줄의 `colsMO`, 없으면 감싼 `Form`의 `colsMO`, 그것도 없으면 1이다.
 * `full`은 이 줄 바로 아래에 둔 입력에만 동작한다. `Field`로 묶었으면 안의 입력이 아니라 `Field`에 준다.
 *
 * @param props 줄 속성
 * @param props.children 줄에 놓을 입력
 * @param props.cols 이 줄의 PC 칸 수
 * @param props.colsMO 이 줄의 모바일 칸 수
 *
 * @example
 * <Form cols={2} onChange={handleChangeForm}>
 *   <FormRow>
 *     <Input name="userNm" label="이름" value={form.userNm} />
 *     <Input name="email" label="이메일" value={form.email} />
 *   </FormRow>
 *   <FormRow cols={3}>
 *     <Input name="zipNo" label="우편번호" value={form.zipNo} />
 *     <Input name="sidoNm" label="시·도" value={form.sidoNm} />
 *     <Input name="sigunguNm" label="시·군·구" value={form.sigunguNm} />
 *   </FormRow>
 *   <FormRow>
 *     <Textarea name="memo" label="메모" value={form.memo} full />
 *   </FormRow>
 * </Form>
 */
export function FormRow({ children, cols, colsMO }: FormRowProps) {
  const formCols = use(FormColsContext);
  const formColsMO = use(FormColsMOContext);
  const rowCols = cols ?? formCols ?? DEFAULT_COLS;
  const rowColsMO = colsMO ?? formColsMO ?? DEFAULT_COLS_MO;
  const itemList = Children.toArray(children);
  const spanList = getSpanList(itemList, rowCols);

  // PC가 1칸인 줄이 모바일에서 2칸으로 늘지 않게 PC 칸 수를 넘지 않음
  const mobileCols = Math.min(rowCols, rowColsMO);
  const mobileSpanList = getMobileSpanList(itemList, mobileCols);

  // 입력이 차지하는 칸이 줄의 칸 수보다 많으면 다음 줄로 밀려 배치가 어긋나므로 운영이 아닐 때 콘솔에 알림
  const usedCols = spanList.reduce((sum, span) => sum + span, 0);

  useEffect(() => {
    if (IS_PROD) return;

    if (usedCols > rowCols) {
      console.warn(
        `한 줄의 입력이 ${usedCols}칸을 차지합니다. 이 줄은 ${rowCols}칸입니다.`,
      );
    }
  }, [usedCols, rowCols]);

  return (
    // 줄 사이는 줄이 띄움. 첫 줄은 위에 줄이 없어 띄우지 않음
    <div
      className={`grid gap-x-3 not-first:mt-1 lg:gap-x-5 ${MOBILE_GRID_COLS_CLASS[mobileCols]} ${GRID_COLS_CLASS[rowCols]}`}
    >
      {itemList.map((item, i) => (
        <div
          key={i}
          className={`min-w-0 ${MOBILE_COL_SPAN_CLASS[mobileSpanList[i]]} ${COL_SPAN_CLASS[spanList[i]]}`}
        >
          {item}
        </div>
      ))}
    </div>
  );
}
