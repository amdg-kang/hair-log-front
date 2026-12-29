/**
 * 공통 목록 그리드(`Grid`)와 행 상태를 정하는 함수(`getGridRowStatus`)를 정의한다.
 *
 * 화면이 그린 `<table>` 또는 `<ul>`/`<ol>` 하나를 children으로 받아 제목 영역, 빈 목록 안내, 높이, 행 순서 바꾸기를 붙인다.
 * 표에는 상태 열, 잘린 칸의 툴팁, 헤더·열 고정, 열 너비 조절, 모바일 카드를 더한다.
 * 페이징 정보를 받으면 아래에 페이징을 붙이고, 모바일에서는 스크롤하는 동안 보고 있는 페이지를 보여준다.
 *
 * 데이터는 화면이 가진다. 행 순서를 바꾸면 Grid는 순서가 바뀐 새 배열을 알려 주기만 하고, 화면이 state에 넣는다.
 * 화면이 넣지 않으면 원래 순서로 돌아간다. 페이지를 바꿀 때도 알려 주기만 하고, 다시 조회는 화면이 한다.
 */
import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type {
  ComponentProps,
  CSSProperties,
  KeyboardEvent,
  PointerEvent,
  ReactElement,
  ReactNode,
  Ref,
} from "react";
import { RestrictToVerticalAxis } from "@dnd-kit/abstract/modifiers";
import type { DragEndEvent, DragOverEvent } from "@dnd-kit/dom";
import { SortableKeyboardPlugin } from "@dnd-kit/dom/sortable";
import { DragDropProvider } from "@dnd-kit/react";
import { useSortable } from "@dnd-kit/react/sortable";
import { Badge } from "@/components/common/Badge";
import type { BadgeColorType } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { Paging } from "@/components/common/paging/Paging";
import type { PagingType } from "@/components/common/paging/pagingType";
import { Tooltip } from "@/components/common/Tooltip";
import { useDevice } from "@/hooks/useDevice";
import { hasChanges } from "@/utils/dataUtil";
import { formatNumber } from "@/utils/formatUtil";

/**
 * 행 상태. 행(`tr`)의 `data-row-status`로 넘긴다.
 *
 * - `added`: 추가
 * - `modified`: 수정
 * - `pendingDelete`: 삭제 예정
 * - `deleted`: 삭제
 * - `pendingRestore`: 복원 예정
 * - `error`: 오류
 */
export type GridRowStatusType =
  | "added"
  | "modified"
  | "pendingDelete"
  | "deleted"
  | "pendingRestore"
  | "error";

/** 제목 영역 버튼. `Button`의 props에서 글자(children)를 빼고 구분값과 글자를 더함 */
export type GridButtonType = Omit<
  ComponentProps<typeof Button>,
  "children" | "id"
> & {
  /** 버튼 구분값. React key로 씀 */
  id: string;

  /** 버튼 글자 */
  label: string;
};

/** 행을 옮겼을 때 `onChangeSort`가 두 번째 인자로 넘기는 이동 정보 */
export type GridSortType<T> = {
  /** 옮긴 행의 데이터 */
  row: T;

  /** 옮기기 전 위치. 0부터 */
  from: number;

  /** 놓은 위치. 0부터 */
  to: number;
};

/** `getGridRowStatus`의 옵션 */
type GridRowStatusOptions<T> = {
  /** 원본 값. 조회했을 때의 값. 없으면 화면에서 새로 추가한 행 */
  original?: T;

  /** 현재 값 */
  values: T;

  /** 삭제·복원 버튼을 눌렀을 때의 상태 */
  action?: "pendingDelete" | "pendingRestore";

  /** 이미 삭제된 행인지 여부. 기본 `false` */
  deleted?: boolean;
};

/** `Grid`의 props */
type GridProps<T> = {
  /**
   * 목록 본문. `<table>`, `<ul>`, `<ol>` 중 하나.
   *
   * 표는 `thead`, `tbody`(하나), `tfoot`으로 쓰고, 행(`tr`, `li`)은 바로 아래에 둠.
   * Grid가 요소를 다시 그리므로 이 요소와 행에 준 ref는 쓰지 않음
   */
  children: ReactElement<GridElementProps>;

  /** 제목. 표·목록의 `aria-label`로도 씀 */
  title: string;

  /** 제목을 보여주는지 여부. `false`면 제목은 `aria-label`로만 씀. 기본 `true` */
  showTitle?: boolean;

  /** 제목 오른쪽 버튼. 배열 순서대로 표시. 크기 기본 `sm` */
  buttons?: GridButtonType[];

  /** 첫 열에 행 상태 아이콘 열을 넣는지 여부. 행마다 `data-row-status`로 상태를 넘김 (표만). 기본 `false` */
  status?: boolean;

  /**
   * 행 순서를 끌어서 바꾸는지 여부. 기본 `false`.
   *
   * 표는 맨 앞에 손잡이 열을, 목록은 `li` 왼쪽에 손잡이를 넣음. `rowList`, `onChangeSort`와 함께 씀.
   * 행에 `data-sort-disabled`를 주면 그 행은 손잡이를 그리지 않음
   */
  sortable?: boolean;

  /** 행을 그린 배열. 화면이 `map`한 배열을 그대로 넘김. `sortable`이면 필수 */
  rowList?: T[];

  /** 행을 끌어 놓았을 때. 순서가 바뀐 새 배열과 이동 정보를 받음. 화면이 state에 넣어야 순서가 바뀜 */
  onChangeSort?: (sortedList: T[], sort: GridSortType<T>) => void;

  /**
   * 본문에 확보할 행 수. 행이 더 많으면 Grid 안에서 세로로 스크롤.
   *
   * `paging`이 있으면 기본 `pageSize`. 없거나 모바일이면 내용만큼 늘어남
   */
  height?: number;

  /** 페이징 정보. 응답의 `paging`을 그대로 넘김. 넘기면 아래에 페이징을 붙임 */
  paging?: PagingType;

  /**
   * 페이지나 크기를 바꿀 때.
   *
   * 바뀐 페이징 정보와, 받은 목록을 이어 붙일지 여부를 받음. 모바일 더보기면 `true`, 그 밖에는 `false`
   */
  onChangePage?: (paging: PagingType, append: boolean) => void;

  /** 페이징에 전체 건수를 보여주는지 여부. 기본 `true` */
  showTotal?: boolean;

  /** 페이징에 페이지 크기 선택을 보여주는지 여부 (PC만). 기본 `true` */
  showPageSize?: boolean;

  /** 페이지 크기 선택지. 기본 `[10, 20, 50, 100]` */
  pageSizeList?: number[];

  /** 세로로 스크롤할 때 헤더를 고정하는지 여부 (표만). 기본 `true` */
  frozenHeader?: boolean;

  /** 가로로 스크롤할 때 왼쪽부터 고정할 열 수 (표, PC만). Grid가 넣은 손잡이·상태 열도 셈. 기본 `0` */
  frozenColumn?: number;

  /**
   * 칸의 글자를 자르지 않고 줄을 바꿔 다 보여주는지 여부 (표만). 기본 `false`.
   *
   * 열 너비는 내용에 맞춤. 설명처럼 긴 글자가 든 표에 씀
   */
  wrap?: boolean;

  /** 배치(바깥 여백, 너비)에 쓸 클래스. 표의 최소 너비는 `<table>`의 className에 줌 */
  className?: string;
};

/** Grid가 읽고 다시 그리는 요소(표, 구획, 행, 칸)의 props */
type GridElementProps = {
  /** 안에 든 요소 */
  children?: ReactNode;

  /** 클래스 */
  className?: string;

  /** 스타일 */
  style?: CSSProperties;

  /** Grid가 붙이는 ref */
  ref?: Ref<HTMLElement>;

  /** 칸이 차지하는 열 수 */
  colSpan?: number;

  /** 칸이 차지하는 행 수. 0이면 구획 끝까지 */
  rowSpan?: number;

  /** 열 제목의 줄임 이름. 모바일 카드의 항목명으로 먼저 씀 */
  abbr?: string;

  /** 접근 이름 */
  "aria-label"?: string;

  /** 모바일 카드에서 칸 앞에 보여줄 항목명 */
  "data-label"?: string;

  /** 행 상태 */
  "data-row-status"?: GridRowStatusType;

  /** 순서를 바꿀 수 없는 행인지 여부 */
  "data-sort-disabled"?: boolean;
};

/** Grid가 읽고 다시 그리는 요소 */
type GridElementType = ReactElement<GridElementProps>;

/** Grid가 표 맨 앞에 넣는 열. `handle` 순서 손잡이, `status` 행 상태 */
type InsertedColumnType = "handle" | "status";

/** 행 상태 하나를 보여줄 방법 */
type RowStatusInfoType = {
  /** 상태 이름 */
  label: string;

  /** Lucide 아이콘 이름 */
  icon: string;

  /** 배지 색 */
  color: BadgeColorType;
};

/** 열 너비를 끌어서 조절하는 동안의 정보 */
type ResizeDragType = {
  /** 조절하는 열 (0부터, Grid가 넣은 열 포함) */
  column: number;

  /** 누르기 시작한 마우스 가로 위치(px) */
  startX: number;

  /** 누르기 시작했을 때의 열 너비 목록(px) */
  startWidthList: number[];
};

/** 고정 칸에 붙일 클래스와 스타일 */
type FrozenCellType = {
  /** 고정 칸이면 sticky 클래스, 아니면 빈 문자열 */
  frozenClass: string;

  /** 고정 칸의 왼쪽 위치. 고정 칸이 아니면 `undefined` */
  frozenStyle?: CSSProperties;
};

/** `SortableGridRow`의 props */
type SortableGridRowProps = {
  /** 화면이 그린 행 (`tr`, `li`) */
  row: GridElementType;

  /** 행 구분값. 행의 React key */
  id: string;

  /** 지금 보이는 순서에서의 위치 (0부터) */
  index: number;

  /** 같은 그리드의 행끼리만 옮기도록 묶는 값 */
  groupId: string;

  /** 끌 수 없는지 여부 */
  disabled: boolean;

  /** 행에 더할 클래스 (바탕색 제외) */
  rowClass: string;

  /** 손잡이를 받아 행 안의 내용을 그리는 함수 */
  renderContent: (handle: ReactNode) => ReactNode;
};

/** 행 상태별 이름, 아이콘, 배지 색 */
const ROW_STATUS: Record<GridRowStatusType, RowStatusInfoType> = {
  added: { label: "추가", icon: "plus", color: "success" },
  modified: { label: "수정", icon: "pencil", color: "primary" },
  pendingDelete: { label: "삭제 예정", icon: "trash", color: "danger" },
  deleted: { label: "삭제", icon: "archive-x", color: "gray" },
  pendingRestore: { label: "복원 예정", icon: "rotate-ccw", color: "sky" },
  error: {
    label: "오류",
    icon: "triangle-exclamation-point",
    color: "warning",
  },
};

/** 손잡이 열 너비(px) */
const HANDLE_COLUMN_WIDTH = 40;

/** 상태 열 너비(px). "상태" 제목과 22px 배지가 들어가는 너비 */
const STATUS_COLUMN_WIDTH = 56;

/** 열 너비를 줄일 수 있는 최소값(px) */
const MIN_COLUMN_WIDTH = 48;

/** 열 너비 손잡이에서 좌우 화살표 한 번에 바뀌는 너비(px) */
const RESIZE_KEY_STEP = 10;

/** 행이 하나도 없을 때 `height`의 빈 행 하나로 잡는 높이(px). 본문 칸 높이와 같음 */
const EMPTY_ROW_HEIGHT = 46;

/** 모바일에서 스크롤을 멈춘 뒤 보고 있는 페이지 표시를 숨기기까지의 시간(ms) */
const SCROLL_PAGE_HIDE_DELAY = 1000;

/** 모바일에서 스크롤하는 동안 화면 오른쪽 가운데에 띄우는 페이지 번호 */
const SCROLL_PAGE_CLASS =
  "pointer-events-none fixed top-1/2 right-3 z-30 flex h-9 min-w-9 -translate-y-1/2 items-center justify-center rounded-full bg-tooltip px-2.5 text-control-sm font-semibold text-white shadow-layer transition duration-300 ease-out";

/** 페이지 번호가 보일 때. 오른쪽에서 밀려 들어오며 커짐 */
const SCROLL_PAGE_SHOWN_CLASS = "translate-x-0 scale-100 opacity-100";

/** 페이지 번호가 숨을 때. 오른쪽으로 빠지며 작아짐 */
const SCROLL_PAGE_HIDDEN_CLASS = "translate-x-4 scale-75 opacity-0";

/** 행이 없을 때의 안내 */
const EMPTY_MESSAGE = "조회된 데이터가 없습니다.";

/** PC 표의 클래스. 칸 너비를 정하는 방식(`table-fixed` / `table-auto`)은 `wrap`에 따라 따로 붙임 */
const TABLE_CLASS =
  "w-full border-separate border-spacing-0 text-left text-grid";

/** 모바일 카드로 바꾼 표의 클래스. 화면이 PC 표에 준 최소 너비(`min-w-*`)는 카드에서 없앰 */
const CARD_TABLE_CLASS = "block w-full min-w-0! text-grid";

/** 헤더 칸의 클래스. 좌우 여백은 칸마다 따로 붙임 */
const HEAD_CELL_CLASS =
  "h-10 truncate border-b border-border bg-surface-soft text-xs font-semibold text-text-subtle";

/** 본문·합계 칸의 클래스. 좌우 여백은 칸마다 따로 붙임 */
const BODY_CELL_CLASS =
  "h-11.5 border-b border-border align-middle text-text-muted";

/** 행의 바탕색. 화면이 행에 준 바탕색이 이기도록 우선순위를 가장 낮게 둠 */
const ROW_BG_CLASS = "[:where(&)]:bg-surface";

/** 모바일 카드의 본문 구획. 행이 없으면 빈 회색 칸이 남지 않게 숨김 */
const CARD_BODY_CLASS = "grid gap-2 bg-bg p-3 empty:hidden";

/** 모바일 카드 한 장(행) */
const CARD_ROW_CLASS = "block rounded-xl border border-border px-3.5 py-1.5";

/** 모바일 카드 안의 항목 한 줄(칸). 앞에 열 제목(`data-label`)을 보여줌 */
const CARD_CELL_CLASS =
  "flex min-h-9 items-center justify-between gap-3 py-1.5 text-right text-text-muted before:shrink-0 before:text-left before:text-xs before:text-text-subtle before:content-[attr(data-label)]";

/** 열 너비 손잡이. 헤더 칸 오른쪽 끝의 세로선 */
const RESIZE_HANDLE_CLASS =
  "absolute inset-y-0 right-0 z-1 w-2 cursor-col-resize touch-none select-none outline-none before:absolute before:top-1/2 before:right-0 before:h-3 before:w-px before:-translate-y-1/2 before:bg-border-strong hover:before:h-4 hover:before:bg-primary focus-visible:before:h-4 focus-visible:before:bg-primary";

/** 행 순서 손잡이 */
const SORT_HANDLE_CLASS =
  "inline-flex size-7 cursor-grab touch-none items-center justify-center rounded-md text-border-strong transition-colors hover:bg-surface-strong hover:text-text-muted focus-visible:outline-2 focus-visible:outline-primary active:cursor-grabbing";

/** 끌기 중 행이 자리를 옮기는 움직임 */
const SORT_TRANSITION = { duration: 180, easing: "ease-out" };

/**
 * 행의 원본과 현재 값으로 행 상태를 정한다. 반환값을 행(`tr`)의 `data-row-status`에 넘긴다.
 *
 * @param options 행 상태를 정할 값
 * @param options.original 원본 값. 없으면 새로 추가한 행
 * @param options.values 현재 값
 * @param options.action 삭제·복원 버튼을 눌렀을 때의 상태
 * @param options.deleted 이미 삭제된 행인지 여부
 * @returns 행 상태. 바뀐 것이 없으면 `undefined`
 *
 * @example
 * <tr key={code.codeId} data-row-status={getGridRowStatus({ original: initialCode, values: code })}>
 */
// Grid와 짝으로만 쓰는 함수라 같은 파일에 둠. 이 파일을 고치면 빠른 새로고침 대신 화면 전체가 새로 그려짐
// oxlint-disable-next-line react/only-export-components
export function getGridRowStatus<T>({
  original,
  values,
  action,
  deleted = false,
}: GridRowStatusOptions<T>): GridRowStatusType | undefined {
  // 삭제·복원을 누른 행은 값이 바뀌었어도 그 상태를 먼저 보여줌
  if (action) return action;

  // 저장까지 끝난 삭제 행
  if (deleted) return "deleted";

  // 원본이 없으면 화면에서 새로 추가한 행
  if (original === undefined) return "added";

  // 원본과 값이 다르면 수정한 행. 원래 값으로 되돌리면 상태가 사라짐
  if (hasChanges(values, original)) return "modified";

  return undefined;
}

/**
 * children에서 요소만 골라낸다.
 *
 * `Children.toArray`로 꺼내 요소마다 겹치지 않는 key가 붙는다. 행의 key는 순서 바꾸기의 행 구분값으로도 쓴다.
 *
 * @param children 요소의 children
 * @returns 요소 목록. 조건부로 숨긴 것(`false`, `null`)과 글자는 빠짐
 */
function getElementList(children: ReactNode) {
  return Children.toArray(children).filter((child) =>
    isValidElement<GridElementProps>(child),
  ) as GridElementType[];
}

/**
 * 칸의 `colSpan`·`rowSpan` 값을 숫자로 바꾼다.
 *
 * @param span 칸에 준 값
 * @returns 숫자. 주지 않았거나 숫자가 아니면 `1`
 */
function toSpan(span: number | undefined) {
  const value = Number(span ?? 1);

  // 잘못 준 값은 합치지 않은 칸으로 봄
  if (Number.isNaN(value)) return 1;

  return value;
}

/**
 * 칸이 여러 열이나 행을 합쳤는지 확인한다.
 *
 * @param cell 칸
 * @returns 합친 칸이면 `true`
 */
function isMergedCell(cell: GridElementType) {
  return toSpan(cell.props.colSpan) !== 1 || toSpan(cell.props.rowSpan) !== 1;
}

/**
 * 칸 안이 글자(문자열, 숫자)뿐이면 그 글자를 꺼낸다.
 *
 * @param children 칸의 children
 * @returns 글자. 배지·버튼 같은 요소가 들어 있거나 비어 있으면 `null`
 */
function getCellText(children: ReactNode) {
  const partList = Children.toArray(children);
  const isTextOnly =
    partList.length > 0 &&
    partList.every(
      (part) => typeof part === "string" || typeof part === "number",
    );

  // 요소가 섞인 칸은 화면이 그린 그대로 둠
  if (!isTextOnly) return null;

  return partList.join("");
}

/**
 * 구획(thead, tbody, tfoot) 안 칸마다 시작 열을 구한다.
 *
 * @param rowList 구획의 행 목록
 * @returns 열 위치
 * - `startList`: 행별, 칸별 시작 열 (0부터, Grid가 넣은 열 제외)
 * - `columnCount`: 구획의 열 수
 */
function getColumnStart(rowList: GridElementType[]) {
  // 열마다 몇 번째 행까지 위 칸이 차지하는지. rowSpan으로 내려온 칸을 건너뛰는 데 씀
  const occupiedUntilList: number[] = [];

  const startList = rowList.map((row, rowIndex) => {
    let column = 0;

    return getElementList(row.props.children).map((cell) => {
      // 위 행의 칸이 rowSpan으로 내려와 차지한 열은 건너뜀
      while ((occupiedUntilList[column] ?? 0) > rowIndex) {
        column += 1;
      }

      const start = column;
      const colSpan = toSpan(cell.props.colSpan);
      const rowSpan = toSpan(cell.props.rowSpan);

      // rowSpan 0은 구획 끝까지 이어짐
      const occupiedUntil = rowSpan === 0 ? Infinity : rowIndex + rowSpan;

      for (let i = 0; i < colSpan; i++) {
        occupiedUntilList[start + i] = occupiedUntil;
      }
      column = start + colSpan;

      return start;
    });
  });

  return { startList, columnCount: occupiedUntilList.length };
}

/**
 * 표를 모바일 카드로 바꿀 수 있는지 확인한다.
 *
 * @param headRowList 헤더 행 목록
 * @param bodyRowList 본문 행 목록
 * @param hasFoot 합계 행(tfoot)이 있는지 여부
 * @returns 헤더가 한 행이고, 모든 행의 칸 수가 같고, 합친 칸이 없으면 `true`
 */
function canShowCard(
  headRowList: GridElementType[],
  bodyRowList: GridElementType[],
  hasFoot: boolean,
) {
  // 다단 헤더나 합계 행이 있는 표는 칸마다 붙일 열 제목이 하나로 정해지지 않으므로 표로 둠
  if (headRowList.length !== 1 || hasFoot) return false;

  const headCellList = getElementList(headRowList[0].props.children);

  // 합친 열 제목도 칸과 하나씩 짝지을 수 없음
  if (headCellList.some(isMergedCell)) return false;

  return bodyRowList.every((row) => {
    const cellList = getElementList(row.props.children);

    return (
      cellList.length === headCellList.length && !cellList.some(isMergedCell)
    );
  });
}

/**
 * 모바일 카드에서 칸 앞에 보여줄 열 제목 목록을 만든다.
 *
 * @param headRow 헤더 행
 * @returns 열 제목 목록. 열 제목의 `abbr`, `aria-label`, 글자 순으로 찾음
 */
function getCardLabelList(headRow: GridElementType) {
  return getElementList(headRow.props.children).map(
    (cell) =>
      cell.props.abbr ??
      cell.props["aria-label"] ??
      getCellText(cell.props.children) ??
      "",
  );
}

/**
 * 배열에서 한 항목을 다른 자리로 옮긴 새 배열을 만든다.
 *
 * @param list 원래 배열. 바꾸지 않음
 * @param from 옮길 항목의 위치
 * @param to 놓을 위치
 * @returns 옮긴 새 배열. 항목은 원래 객체 그대로
 */
function moveListItem<T>(list: T[], from: number, to: number) {
  const movedList = [...list];
  const [movedItem] = movedList.splice(from, 1);
  movedList.splice(to, 0, movedItem);

  return movedList;
}

/**
 * 열 하나의 너비를 바꾼 새 너비 목록을 만든다.
 *
 * @param widthList 원래 열 너비 목록(px)
 * @param column 바꿀 열
 * @param width 새 너비(px). 최소 너비보다 작으면 최소 너비
 * @returns 새 열 너비 목록
 */
function updateColumnWidthList(
  widthList: number[],
  column: number,
  width: number,
) {
  const resizedWidth = Math.max(MIN_COLUMN_WIDTH, width);

  return widthList.map((columnWidth, i) =>
    i === column ? resizedWidth : columnWidth,
  );
}

/**
 * 두 행 구분값 목록이 같은지 비교한다.
 *
 * @param keyList 행 구분값 목록
 * @param otherKeyList 비교할 행 구분값 목록
 * @returns 길이와 순서까지 같으면 `true`
 */
function isSameKeyList(keyList: string[], otherKeyList: string[]) {
  return (
    keyList.length === otherKeyList.length &&
    keyList.every((key, i) => key === otherKeyList[i])
  );
}

/**
 * 행을 구분값 목록의 순서대로 늘어놓는다.
 *
 * @param rowList 행 목록
 * @param keyList 늘어놓을 순서. 행의 key 목록
 * @returns 늘어놓은 행 목록. 순서에 없는 행(끌기 중 새로 생긴 행)은 뒤에 붙음
 */
function sortRowByKeyList(rowList: GridElementType[], keyList: string[]) {
  const sortedRowList = keyList
    .map((key) => rowList.find((row) => String(row.key) === key))
    .filter((row) => row !== undefined);
  const restRowList = rowList.filter(
    (row) => !keyList.includes(String(row.key)),
  );

  return [...sortedRowList, ...restRowList];
}

/**
 * 표에서 모든 열이 한 칸씩 있는 행을 찾아 열 너비를 잰다.
 *
 * @param table 표
 * @param columnCount 전체 열 수 (Grid가 넣은 열 포함)
 * @returns 열 너비 목록(px). 그런 행이 없으면(모든 행에 합친 칸이 있음) `null`
 */
function getRenderedColumnWidthList(
  table: HTMLTableElement,
  columnCount: number,
) {
  const fullRow = Array.from(table.rows).find(
    (row) =>
      row.cells.length === columnCount &&
      Array.from(row.cells).every((cell) => cell.colSpan === 1),
  );

  // 열마다 칸이 하나씩 있는 행이 없으면 열 너비를 나눠 읽을 수 없음
  if (!fullRow) return null;

  return Array.from(
    fullRow.cells,
    (cell) => cell.getBoundingClientRect().width,
  );
}

/**
 * 고정 열의 왼쪽 위치를 표의 CSS 변수(`--grid-left-열번호`)로 넣는다. 고정 칸은 이 변수로 자리를 잡는다.
 *
 * @param table 표
 * @param columnCount 전체 열 수 (Grid가 넣은 열 포함)
 * @param frozenCount 고정할 열 수
 */
function updateFrozenLeft(
  table: HTMLTableElement,
  columnCount: number,
  frozenCount: number,
) {
  const widthList = getRenderedColumnWidthList(table, columnCount);

  // 열 너비를 읽을 수 없으면 위치를 넣지 않음. 고정 칸은 함께 스크롤됨
  if (!widthList) return;

  let left = 0;
  for (let i = 0; i < frozenCount && i < widthList.length; i++) {
    table.style.setProperty(`--grid-left-${i}`, `${left}px`);
    left += widthList[i];
  }
}

/**
 * 스크롤 영역의 높이를 헤더와 정한 행 수만큼으로 맞춘다.
 *
 * @param viewport 스크롤 영역
 * @param listElement 표 또는 목록
 * @param rowCount 확보할 행 수. 없으면 높이를 정하지 않음
 */
function updateViewportHeight(
  viewport: HTMLElement,
  listElement: HTMLElement,
  rowCount: number | undefined,
) {
  // 행 수를 정하지 않았으면 내용만큼 늘어남
  if (!rowCount || rowCount < 1) {
    viewport.style.height = "";
    return;
  }

  const isTable = listElement instanceof HTMLTableElement;
  const rowElementList = isTable
    ? Array.from(listElement.tBodies[0]?.rows ?? [])
    : Array.from(listElement.children);
  const headHeight = isTable
    ? (listElement.tHead?.getBoundingClientRect().height ?? 0)
    : 0;

  const visibleHeightList = rowElementList
    .slice(0, rowCount)
    .map((row) => row.getBoundingClientRect().height);
  const visibleHeight = visibleHeightList.reduce(
    (sum, rowHeight) => sum + rowHeight,
    0,
  );

  // 행이 모자라면 남은 칸을 가장 낮은 행의 높이로 채워 그리드 높이를 유지함
  const emptyRowHeight =
    visibleHeightList.length > 0
      ? Math.min(...visibleHeightList)
      : EMPTY_ROW_HEIGHT;
  const emptyHeight = (rowCount - visibleHeightList.length) * emptyRowHeight;

  // 가로 스크롤바가 생기면 그만큼 더해 마지막 행이 가려지지 않게 함
  const scrollbarHeight = viewport.offsetHeight - viewport.clientHeight;

  viewport.style.height = `${headHeight + visibleHeight + emptyHeight + scrollbarHeight}px`;
}

/**
 * 브라우저 화면의 세로 가운데에 걸린 행의 위치를 찾는다.
 *
 * @param listElement 표 또는 목록
 * @returns 행 위치 (0부터). 목록이 화면 가운데에 없으면 `null`
 */
function findMiddleRowIndex(listElement: HTMLElement) {
  const rowElementList =
    listElement instanceof HTMLTableElement
      ? Array.from(listElement.tBodies[0]?.rows ?? [])
      : Array.from(listElement.children);
  const middle = window.innerHeight / 2;
  const firstRow = rowElementList[0];
  const lastRow = rowElementList.at(-1);

  // 행이 없거나, 목록이 화면 가운데보다 아래에서 시작하거나 위에서 끝남
  if (!firstRow || !lastRow) return null;
  if (firstRow.getBoundingClientRect().top > middle) return null;
  if (lastRow.getBoundingClientRect().bottom < middle) return null;

  // 위쪽이 가운데를 지난 마지막 행. 카드 사이 틈이 가운데에 걸려도 바로 위 카드로 봄
  let middleIndex = 0;
  rowElementList.forEach((row, i) => {
    if (row.getBoundingClientRect().top <= middle) middleIndex = i;
  });

  return middleIndex;
}

/**
 * 끌어서 순서를 바꿀 수 있는 행을 그린다.
 *
 * 행의 위치(`index`)는 Grid가 그린 순서로 정한다. dnd-kit이 DOM을 직접 옮기는 기능(`OptimisticSortingPlugin`)은 쓰지 않는다.
 * 화면이 데이터를 바꾸지 않았는데 DOM만 옮겨진 채 남는 일을 막기 위해서다.
 *
 * @param props 행 속성
 * @param props.row 화면이 그린 행
 * @param props.id 행 구분값
 * @param props.index 지금 보이는 순서에서의 위치
 * @param props.groupId 같은 그리드의 행끼리 묶는 값
 * @param props.disabled 끌 수 없는지 여부
 * @param props.rowClass 행에 더할 클래스
 * @param props.renderContent 손잡이를 받아 행 안의 내용을 그리는 함수
 */
function SortableGridRow({
  row,
  id,
  index,
  groupId,
  disabled,
  rowClass,
  renderContent,
}: SortableGridRowProps) {
  const { ref, handleRef, isDragSource } = useSortable({
    id,
    index,
    group: groupId,
    disabled,
    // 키보드 조작(Space, ↑↓)만 쓰고, DOM을 직접 옮기는 기능은 뺌
    plugins: [SortableKeyboardPlugin],
    transition: SORT_TRANSITION,
  });

  // 끌 수 없는 행은 손잡이를 그리지 않음
  const handle = disabled ? null : (
    <button
      ref={handleRef}
      type="button"
      aria-label="순서 이동"
      className={SORT_HANDLE_CLASS}
    >
      <Icon name="grip-vertical" />
    </button>
  );

  // 끌고 있는 행은 다른 행 위로 띄워 보이게 함
  const dragClass = isDragSource
    ? "relative z-3 bg-primary-soft shadow-layer"
    : ROW_BG_CLASS;

  return cloneElement(
    row,
    {
      ref,
      className: `${rowClass} ${dragClass} ${row.props.className ?? ""}`,
    },
    renderContent(handle),
  );
}

/**
 * 목록 그리드를 그린다.
 *
 * @param props 그리드 속성
 * @param props.children 목록 본문. `<table>`, `<ul>`, `<ol>` 중 하나
 * @param props.title 제목
 * @param props.showTitle 제목을 보여주는지 여부. 기본 `true`
 * @param props.buttons 제목 오른쪽 버튼
 * @param props.status 첫 열에 행 상태 아이콘 열을 넣는지 여부 (표만)
 * @param props.sortable 행 순서를 끌어서 바꾸는지 여부
 * @param props.rowList 행을 그린 배열. `sortable`이면 필수
 * @param props.onChangeSort 행을 끌어 놓았을 때. 순서가 바뀐 새 배열과 이동 정보를 받음
 * @param props.height 본문에 확보할 행 수. `paging`이 있으면 기본 `pageSize`
 * @param props.paging 페이징 정보. 넘기면 아래에 페이징을 붙임
 * @param props.onChangePage 페이지나 크기를 바꿀 때. 바뀐 페이징 정보와 이어 붙일지 여부를 받음
 * @param props.showTotal 페이징에 전체 건수를 보여주는지 여부. 기본 `true`
 * @param props.showPageSize 페이징에 페이지 크기 선택을 보여주는지 여부. 기본 `true`
 * @param props.pageSizeList 페이지 크기 선택지. 기본 `[10, 20, 50, 100]`
 * @param props.frozenHeader 세로로 스크롤할 때 헤더를 고정하는지 여부. 기본 `true`
 * @param props.frozenColumn 가로로 스크롤할 때 왼쪽부터 고정할 열 수. 기본 `0`
 * @param props.wrap 칸의 글자를 자르지 않고 줄을 바꿔 다 보여주는지 여부 (표만). 기본 `false`
 * @param props.className 배치(바깥 여백, 너비)에 쓸 클래스
 * @throws children이 `<table>`, `<ul>`, `<ol>`이 아니면 에러
 *
 * @example
 * <Grid
 *   title="코드 목록"
 *   status
 *   sortable
 *   rowList={codeList}
 *   onChangeSort={setCodeList}
 *   buttons={[{ id: "add", label: "추가", icon: "plus", onClick: handleAdd }]}
 * >
 *   <table>
 *     <thead>
 *       <tr>
 *         <th scope="col">코드</th>
 *         <th scope="col">코드명</th>
 *       </tr>
 *     </thead>
 *     <tbody>
 *       {codeList.map((code) => (
 *         <tr key={code.codeId} data-row-status={getGridRowStatus({ original: initialCodeMap[code.codeId], values: code })}>
 *           <td>{code.codeId}</td>
 *           <td>{code.codeNm}</td>
 *         </tr>
 *       ))}
 *     </tbody>
 *   </table>
 * </Grid>
 */
export function Grid<T>({
  children,
  title,
  showTitle = true,
  buttons,
  status = false,
  sortable = false,
  rowList,
  onChangeSort,
  height,
  paging,
  onChangePage,
  showTotal = true,
  showPageSize = true,
  pageSizeList,
  frozenHeader = true,
  frozenColumn = 0,
  wrap = false,
  className = "",
}: GridProps<T>) {
  const { isMobile } = useDevice();
  const groupId = useId();
  const viewportRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLElement>(null);

  // 사용자가 조절한 열 너비(px). 조절하기 전에는 `null`이고 열 제목의 너비를 따름
  const [columnWidthList, setColumnWidthList] = useState<number[] | null>(null);

  // 끄는 동안 보여줄 행 순서(행 key 목록). 놓으면 `null`로 돌아가 화면이 가진 순서대로 그림
  const [previewKeyList, setPreviewKeyList] = useState<string[] | null>(null);

  // 끌기를 시작할 때의 행 순서와 지금 미리보기 순서. 끌기 이벤트 안에서 최신 값을 읽는 데 씀
  const snapshotKeyListRef = useRef<string[] | null>(null);
  const previewKeyListRef = useRef<string[] | null>(null);

  // 열 너비를 끄는 동안의 정보
  const resizeRef = useRef<ResizeDragType | null>(null);

  // 모바일에서 스크롤하는 동안 보고 있는 페이지. 멈추면 숨기되, 사라지는 동안 번호가 남도록 따로 둠
  const [scrollPageNo, setScrollPageNo] = useState(1);
  const [isScrollPageVisible, setIsScrollPageVisible] = useState(false);

  const isTable = children.type === "table";
  const isList = children.type === "ul" || children.type === "ol";

  // 표나 목록이 아니면 행을 찾을 수 없음
  if (!isTable && !isList) {
    throw new Error(
      "Grid의 children에는 <table>, <ul>, <ol> 중 하나를 넣어 주세요.",
    );
  }

  const sectionList = isTable ? getElementList(children.props.children) : [];
  const head = sectionList.find((section) => section.type === "thead");
  const body = sectionList.find((section) => section.type === "tbody");
  const foot = sectionList.find((section) => section.type === "tfoot");

  const headRowList = head ? getElementList(head.props.children) : [];
  const footRowList = foot ? getElementList(foot.props.children) : [];

  // 표는 tbody의 tr, 목록은 li가 행
  const bodyRowList = getElementList(
    isTable ? body?.props.children : children.props.children,
  );
  const rowKeyList = bodyRowList.map((row) => String(row.key));

  // 끄는 동안에는 미리보기 순서로 그림
  const orderedRowList = previewKeyList
    ? sortRowByKeyList(bodyRowList, previewKeyList)
    : bodyRowList;

  // 행과 데이터의 수가 같아야 옮긴 행을 데이터에서 찾을 수 있음
  const isSortReady =
    sortable && rowList !== undefined && rowList.length === bodyRowList.length;

  // Grid가 표 맨 앞에 넣는 열. 손잡이 → 상태 순
  const insertedList: InsertedColumnType[] = [];
  if (isTable && sortable) insertedList.push("handle");
  if (isTable && status) insertedList.push("status");
  const insertedCount = insertedList.length;

  const headPosition = getColumnStart(headRowList);
  const bodyPosition = getColumnStart(orderedRowList);
  const footPosition = getColumnStart(footRowList);
  const totalColumnCount =
    Math.max(
      headPosition.columnCount,
      bodyPosition.columnCount,
      footPosition.columnCount,
    ) + insertedCount;

  // 모바일에서는 표를 카드로 바꿀 수 있으면 바꿈
  const isCard =
    isMobile && isTable && canShowCard(headRowList, bodyRowList, !!foot);
  const cardLabelList =
    isCard && headRowList[0]
      ? [
          ...insertedList.map((type) => (type === "status" ? "상태" : "")),
          ...getCardLabelList(headRowList[0]),
        ]
      : [];

  // 열 고정과 열 너비 조절은 PC 표에서만 함. 모바일은 폭이 좁아 열을 붙잡아 둘 자리가 없음
  const frozenCount = isTable && !isMobile ? frozenColumn : 0;
  const isResizable = isTable && !isMobile;

  // 조절한 뒤 열 수가 바뀌면(상태 열 끄기 등) 조절한 너비를 쓰지 않음
  const resizedWidthList =
    isResizable && columnWidthList?.length === totalColumnCount
      ? columnWidthList
      : null;

  // 줄을 바꾸는 표는 열 너비를 내용에 맞춤. 열 너비를 조절한 뒤에는 조절한 너비를 지킴
  const tableLayoutClass =
    wrap && !resizedWidthList ? "table-auto" : "table-fixed";

  // 줄을 바꾸는 표는 여러 줄이 칸 위아래에 붙지 않도록 위아래 여백을 둠
  const bodyCellClass = wrap
    ? `${BODY_CELL_CLASS} py-2.5 leading-relaxed`
    : BODY_CELL_CLASS;

  const isEmpty = bodyRowList.length === 0;
  const hasButton = buttons !== undefined && buttons.length > 0;

  // 페이징이 있으면 한 페이지만큼 높이를 잡음. 마지막 페이지의 행이 적어도 페이징이 같은 자리에 있음
  const heightRowCount = height ?? paging?.pageSize;

  // 모바일에서 보고 있는 페이지를 셀 때 씀. 받아 둔 행이 몇 페이지부터인지 구함
  const pageSize = paging?.pageSize ?? 0;
  const isScrollPageEnabled = isMobile && paging !== undefined && pageSize > 0;
  const loadedPageCount = isScrollPageEnabled
    ? Math.ceil(bodyRowList.length / pageSize)
    : 0;
  const firstLoadedPageNo = isScrollPageEnabled
    ? Math.max(1, paging.pageNo - loadedPageCount + 1)
    : 1;

  // 모바일에서 스크롤하는 동안 화면 가운데 행의 페이지를 보여주고, 멈추면 잠시 뒤 숨김
  useEffect(() => {
    if (!isScrollPageEnabled) return;

    let hideTimer: number | undefined;

    /**
     * 스크롤할 때마다 화면 가운데 행의 페이지를 구해 보여준다.
     */
    function handleScrollWindow() {
      const listElement = listRef.current;

      // 아직 그려지지 않음
      if (!listElement) return;

      const middleIndex = findMiddleRowIndex(listElement);

      // 이 목록이 화면 가운데에 없으면 숨김
      if (middleIndex === null) {
        setIsScrollPageVisible(false);
        return;
      }

      setScrollPageNo(firstLoadedPageNo + Math.floor(middleIndex / pageSize));
      setIsScrollPageVisible(true);

      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(
        () => setIsScrollPageVisible(false),
        SCROLL_PAGE_HIDE_DELAY,
      );
    }

    window.addEventListener("scroll", handleScrollWindow, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScrollWindow);
      window.clearTimeout(hideTimer);
    };
  }, [isScrollPageEnabled, pageSize, firstLoadedPageNo]);

  // 행과 데이터 수가 다르면 순서를 바꿔도 화면에 알릴 수 없으므로 개발 중에 알림
  useEffect(() => {
    if (import.meta.env.DEV && sortable && !isSortReady) {
      console.error(
        "[Grid] sortable이면 rowList에 행을 그린 배열을 그대로 넘겨 주세요. 행 수와 rowList 길이가 다르면 순서를 바꿀 수 없습니다.",
      );
    }
  }, [sortable, isSortReady]);

  // 그릴 때마다 고정 열 위치와 스크롤 영역 높이를 다시 잼. 행·열 크기가 바뀌어도 다시 잼
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const listElement = listRef.current;

    // 아직 그려지지 않음
    if (!viewport || !listElement) return;

    /**
     * 고정 열 위치와 스크롤 영역 높이를 맞춘다.
     */
    function updateLayout() {
      // 위에서 확인했지만 함수 안에서 TypeScript가 다시 확인하게 함
      if (!viewport || !listElement) return;

      // 고정할 열이 있는 표만 위치를 계산
      if (listElement instanceof HTMLTableElement && frozenCount > 0) {
        updateFrozenLeft(listElement, totalColumnCount, frozenCount);
      }

      // 모바일은 내용만큼 늘어남
      updateViewportHeight(
        viewport,
        listElement,
        isMobile ? undefined : heightRowCount,
      );
    }

    updateLayout();
    const observer = new ResizeObserver(updateLayout);
    observer.observe(listElement);

    return () => observer.disconnect();
  });

  /**
   * 지금 열 너비 목록을 읽는다. 조절한 적이 있으면 그 값을, 없으면 그려진 표에서 잰 값을 쓴다.
   *
   * @returns 열 너비 목록(px). 잴 수 없으면 `null`
   */
  function getCurrentWidthList() {
    // 이미 조절한 너비가 있음
    if (resizedWidthList) return resizedWidthList;

    const table = listRef.current;

    // 표가 아직 그려지지 않음
    if (!(table instanceof HTMLTableElement)) return null;

    return getRenderedColumnWidthList(table, totalColumnCount);
  }

  /**
   * 열 너비 손잡이를 누르면 끌기를 시작한다.
   *
   * @param event 포인터 이벤트
   * @param column 조절할 열
   */
  function handlePointerDownResize(
    event: PointerEvent<HTMLSpanElement>,
    column: number,
  ) {
    const startWidthList = getCurrentWidthList();

    // 열 너비를 잴 수 없는 표(모든 행에 합친 칸이 있음)는 조절하지 않음
    if (!startWidthList) return;

    // 끄는 동안 글자가 선택되거나, 손잡이 밖으로 나가도 이벤트를 놓치지 않게 함
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);

    resizeRef.current = { column, startX: event.clientX, startWidthList };
    setColumnWidthList(startWidthList);
  }

  /**
   * 열 너비 손잡이를 끄는 동안 너비를 바꾼다.
   *
   * @param event 포인터 이벤트
   */
  function handlePointerMoveResize(event: PointerEvent<HTMLSpanElement>) {
    const resize = resizeRef.current;

    // 누르지 않고 지나가는 마우스는 무시
    if (!resize) return;

    const startWidth = resize.startWidthList[resize.column];
    const width = startWidth + event.clientX - resize.startX;
    setColumnWidthList(
      updateColumnWidthList(resize.startWidthList, resize.column, width),
    );
  }

  /**
   * 열 너비 손잡이에서 손을 떼면 끌기를 마친다.
   */
  function handlePointerEndResize() {
    resizeRef.current = null;
  }

  /**
   * 열 너비 손잡이를 두 번 누르면 조절한 너비를 지우고 처음 너비로 돌린다.
   */
  function handleDoubleClickResize() {
    setColumnWidthList(null);
  }

  /**
   * 열 너비 손잡이에서 좌우 화살표를 누르면 너비를 바꾼다.
   *
   * @param event 키보드 이벤트
   * @param column 조절할 열
   */
  function handleKeyDownResize(
    event: KeyboardEvent<HTMLSpanElement>,
    column: number,
  ) {
    const isGrow = event.key === "ArrowRight";
    const isShrink = event.key === "ArrowLeft";

    // 좌우 화살표만 너비를 바꿈. 다른 키(Tab 등)는 원래대로 동작
    if (!isGrow && !isShrink) return;

    const startWidthList = getCurrentWidthList();

    // 열 너비를 잴 수 없는 표는 조절하지 않음
    if (!startWidthList) return;

    // 화살표로 표가 가로 스크롤되지 않게 함
    event.preventDefault();

    const step = isGrow ? RESIZE_KEY_STEP : -RESIZE_KEY_STEP;
    setColumnWidthList(
      updateColumnWidthList(
        startWidthList,
        column,
        startWidthList[column] + step,
      ),
    );
  }

  /**
   * 행 순서 끌기를 시작하면 지금 순서를 기억하고 미리보기를 시작한다.
   */
  function handleDragStart() {
    snapshotKeyListRef.current = rowKeyList;
    previewKeyListRef.current = rowKeyList;
    setPreviewKeyList(rowKeyList);
  }

  /**
   * 끄는 행이 다른 행 위로 가면 미리보기 순서에서 그 자리로 옮긴다.
   *
   * @param event dnd-kit 이벤트
   */
  function handleDragOver(event: DragOverEvent) {
    const { source, target } = event.operation;
    const previewList = previewKeyListRef.current;

    // 끌기를 시작하지 않았거나 행 위가 아님
    if (!source || !target || !previewList) return;

    const from = previewList.indexOf(String(source.id));
    const to = previewList.indexOf(String(target.id));

    // 자기 자리 위이거나 이 그리드의 행이 아님
    if (from < 0 || to < 0 || from === to) return;

    const nextList = moveListItem(previewList, from, to);
    previewKeyListRef.current = nextList;
    setPreviewKeyList(nextList);
  }

  /**
   * 행을 놓으면 미리보기를 끝내고, 순서가 바뀌었으면 새 배열을 화면에 알린다.
   *
   * @param event dnd-kit 이벤트
   */
  function handleDragEnd(event: DragEndEvent) {
    const snapshotList = snapshotKeyListRef.current;
    const previewList = previewKeyListRef.current;
    const sourceId = String(event.operation.source?.id);

    snapshotKeyListRef.current = null;
    previewKeyListRef.current = null;

    // 미리보기를 지우면 화면이 가진 순서대로 다시 그림. 화면이 데이터를 바꾸지 않으면 원래 순서
    setPreviewKeyList(null);

    // Esc로 취소했거나 끌기 시작 정보가 없음
    if (event.canceled || !snapshotList || !previewList) return;

    const isRowChanged = !isSameKeyList(snapshotList, rowKeyList);

    // 끄는 동안 조회·삭제로 행이 바뀌었으면 옛 위치로 옮기지 않음. 행과 데이터 수가 달라도 옮기지 않음
    if (isRowChanged || !isSortReady || !rowList) return;

    const from = snapshotList.indexOf(sourceId);
    const to = previewList.indexOf(sourceId);

    // 제자리에 놓음
    if (from < 0 || to < 0 || from === to) return;

    onChangeSort?.(moveListItem(rowList, from, to), {
      row: rowList[from],
      from,
      to,
    });
  }

  /**
   * 칸이 고정 열에 드는지 보고, 고정 칸의 클래스와 왼쪽 위치를 만든다.
   *
   * @param column 칸의 시작 열 (Grid가 넣은 열 포함)
   * @param colSpan 칸이 차지하는 열 수
   * @param isHead 헤더 칸인지 여부
   * @returns 고정 칸의 클래스와 스타일
   * - `frozenClass`: 고정 칸이면 sticky 클래스, 아니면 빈 문자열
   * - `frozenStyle`: 고정 칸의 왼쪽 위치
   */
  function getFrozenCell(
    column: number,
    colSpan: number,
    isHead: boolean,
  ): FrozenCellType {
    const isFrozen = column + colSpan <= frozenCount;

    // 고정 경계에 걸친 합친 칸과 그 오른쪽 칸은 함께 스크롤됨
    if (!isFrozen) return { frozenClass: "" };

    // 본문 칸은 행의 바탕색을 이어받아 뒤로 지나가는 칸을 가림. 헤더 칸은 자기 바탕색이 있음
    const frozenClass = isHead ? "sticky z-1" : "sticky z-1 bg-inherit";

    return { frozenClass, frozenStyle: { left: `var(--grid-left-${column})` } };
  }

  /**
   * 헤더 칸 오른쪽 끝에 열 너비 손잡이를 그린다.
   *
   * @param column 조절할 열 (Grid가 넣은 열 포함)
   * @returns 열 너비 손잡이
   */
  function renderResizeHandle(column: number) {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        aria-label="열 너비 조절"
        tabIndex={0}
        className={RESIZE_HANDLE_CLASS}
        onPointerDown={(event) => handlePointerDownResize(event, column)}
        onPointerMove={handlePointerMoveResize}
        onPointerUp={handlePointerEndResize}
        onPointerCancel={handlePointerEndResize}
        onDoubleClick={handleDoubleClickResize}
        onKeyDown={(event) => handleKeyDownResize(event, column)}
      />
    );
  }

  /**
   * 칸 안의 글자를 그린다.
   *
   * @param text 칸의 글자
   * @returns 표는 한 줄로 자르고 잘렸을 때만 툴팁으로 전체 값을 보여줌. 카드와 `wrap`인 표는 줄을 바꿔 다 보여줌
   */
  function renderCellText(text: string) {
    // 카드는 폭이 좁아도, `wrap`인 표는 긴 글자도 다 읽히도록 줄을 바꿈
    if (isCard || wrap)
      return <span className="min-w-0 break-words">{text}</span>;

    return (
      <Tooltip content={text} overflowOnly>
        <span className="block truncate">{text}</span>
      </Tooltip>
    );
  }

  /**
   * 요소가 든 칸의 내용을 그린다.
   *
   * @param children 칸의 내용
   * @returns 표는 그대로. 카드는 내용을 하나로 묶음
   */
  function renderCellElement(children: ReactNode) {
    // 카드의 칸은 제목과 값을 양 끝에 놓는 flex라, 묶지 않으면 글자와 요소가 조각조각 흩어짐
    if (isCard) return <span className="min-w-0 break-words">{children}</span>;

    return children;
  }

  /**
   * 행 상태 아이콘을 그린다.
   *
   * @param rowStatus 행의 `data-row-status`
   * @returns 상태 배지. 상태가 없으면 `null`
   */
  function renderRowStatus(rowStatus: string | undefined) {
    const isKnownStatus =
      rowStatus !== undefined && Object.hasOwn(ROW_STATUS, rowStatus);

    // 바뀐 것이 없거나 모르는 값이면 칸을 비움
    if (!isKnownStatus) return null;

    const { label, icon, color } = ROW_STATUS[rowStatus as GridRowStatusType];

    // 카드는 공간이 있어 아이콘 옆에 이름을 함께 보여줌
    if (isCard) {
      return (
        <Badge color={color} icon={icon}>
          {label}
        </Badge>
      );
    }

    return (
      <Tooltip content={label} position="top">
        <Badge color={color} icon={icon} aria-label={label} />
      </Tooltip>
    );
  }

  /**
   * Grid가 넣는 열(손잡이, 상태)의 헤더 칸을 그린다.
   *
   * @param type 넣는 열
   * @param column 열 위치
   * @param rowSpan 헤더 행 수. 헤더가 여러 행이면 아래로 합침
   * @returns 헤더 칸
   */
  function renderInsertedHeadCell(
    type: InsertedColumnType,
    column: number,
    rowSpan: number,
  ) {
    const width = type === "handle" ? HANDLE_COLUMN_WIDTH : STATUS_COLUMN_WIDTH;
    const { frozenClass, frozenStyle } = getFrozenCell(column, 1, true);

    return (
      <th
        key={`grid-${type}`}
        scope="col"
        rowSpan={rowSpan}
        style={{ width, ...frozenStyle }}
        className={`${HEAD_CELL_CLASS} px-1.5 text-center ${frozenClass}`}
      >
        {/* 손잡이 열은 제목을 화면 낭독기에만 읽힘 */}
        {type === "handle" ? <span className="sr-only">순서</span> : "상태"}
      </th>
    );
  }

  /**
   * Grid가 넣는 열(손잡이, 상태)의 본문 칸을 그린다.
   *
   * @param type 넣는 열
   * @param column 열 위치
   * @param row 화면이 그린 행
   * @param handle 순서 손잡이. 끌 수 없는 행이면 `null`
   * @returns 본문 칸
   */
  function renderInsertedBodyCell(
    type: InsertedColumnType,
    column: number,
    row: GridElementType,
    handle: ReactNode,
  ) {
    const { frozenClass, frozenStyle } = getFrozenCell(column, 1, false);

    // 카드는 한 줄씩 늘어놓되 상태가 없으면 빈 줄을 숨김. 표는 가운데에 둠
    const cellClass = isCard
      ? `${CARD_CELL_CLASS} empty:hidden`
      : `${bodyCellClass} px-1.5 text-center ${frozenClass}`;

    return (
      <td
        key={`grid-${type}`}
        data-label={isCard ? cardLabelList[column] : undefined}
        style={frozenStyle}
        className={cellClass}
      >
        {/* 손잡이 열은 손잡이를, 상태 열은 행 상태를 그림 */}
        {type === "handle"
          ? handle
          : renderRowStatus(row.props["data-row-status"])}
      </td>
    );
  }

  /**
   * 헤더 행을 그린다. 첫 행 앞에 Grid가 넣는 열의 제목을 붙이고, 칸마다 고정·너비 손잡이를 붙인다.
   *
   * @returns 헤더 행 목록
   */
  function renderHeadRowList() {
    return headRowList.map((row, rowIndex) => {
      const cellList = getElementList(row.props.children).map(
        (cell, cellIndex) => {
          const column =
            headPosition.startList[rowIndex][cellIndex] + insertedCount;
          const colSpan = toSpan(cell.props.colSpan);
          const { frozenClass, frozenStyle } = getFrozenCell(
            column,
            colSpan,
            true,
          );

          // 고정 칸은 sticky가 손잡이의 기준이 되므로 relative를 붙이지 않음
          const positionClass = frozenClass ? "" : "relative";

          // 여러 열을 합친 제목은 어느 열을 조절할지 정할 수 없으므로 손잡이를 두지 않음
          const hasResizeHandle = isResizable && colSpan === 1;

          return cloneElement(
            cell,
            {
              className: `${HEAD_CELL_CLASS} px-3.5 ${positionClass} ${frozenClass} ${cell.props.className ?? ""}`,
              style: { ...frozenStyle, ...cell.props.style },
            },
            cell.props.children,
            hasResizeHandle ? renderResizeHandle(column) : null,
          );
        },
      );

      // Grid가 넣는 열의 제목은 첫 헤더 행에만 둠
      const insertedCellList =
        rowIndex === 0
          ? insertedList.map((type, i) =>
              renderInsertedHeadCell(type, i, headRowList.length),
            )
          : [];

      return cloneElement(row, undefined, [...insertedCellList, ...cellList]);
    });
  }

  /**
   * 본문 행 안의 내용을 그린다.
   *
   * @param row 화면이 그린 행
   * @param rowIndex 지금 보이는 순서에서의 위치
   * @param handle 순서 손잡이. 순서를 바꾸지 않거나 끌 수 없는 행이면 `null`
   * @returns 표는 칸 목록, 목록은 `li`의 내용
   */
  function renderBodyContent(
    row: GridElementType,
    rowIndex: number,
    handle: ReactNode,
  ) {
    // 목록은 화면이 그린 내용을 그대로 두고, 순서를 바꿀 때만 왼쪽에 손잡이를 둠
    if (isList) {
      if (!sortable) return row.props.children;

      return [
        <span key="grid-handle" className="flex w-7 shrink-0 justify-center">
          {handle}
        </span>,
        <div key="grid-content" className="min-w-0 flex-1">
          {row.props.children}
        </div>,
      ];
    }

    const insertedCellList = insertedList.map((type, i) =>
      renderInsertedBodyCell(type, i, row, handle),
    );

    const cellList = getElementList(row.props.children).map(
      (cell, cellIndex) => {
        const column =
          bodyPosition.startList[rowIndex][cellIndex] + insertedCount;
        const { frozenClass, frozenStyle } = getFrozenCell(
          column,
          toSpan(cell.props.colSpan),
          false,
        );
        const text =
          cell.type === "td" ? getCellText(cell.props.children) : null;

        // 카드는 항목 한 줄, 표는 칸
        const cellClass = isCard
          ? CARD_CELL_CLASS
          : `${bodyCellClass} px-3.5 ${frozenClass}`;

        return cloneElement(
          cell,
          {
            className: `${cellClass} ${cell.props.className ?? ""}`,
            style: { ...frozenStyle, ...cell.props.style },
            "data-label": isCard ? cardLabelList[column] : undefined,
          },
          // 글자만 든 칸은 자르고 툴팁을 붙임. 요소가 든 칸은 그대로
          text === null
            ? renderCellElement(cell.props.children)
            : renderCellText(text),
        );
      },
    );

    return [...insertedCellList, ...cellList];
  }

  /**
   * 본문 행을 그린다. 순서를 바꾸는 그리드는 행마다 끌기를 연결한다.
   *
   * @returns 본문 행 목록
   */
  function renderBodyRowList() {
    // 카드는 행이 카드 한 장. 목록에서 순서를 바꾸면 손잡이와 내용을 가로로 늘어놓음
    let rowClass = "";
    if (isCard) rowClass = CARD_ROW_CLASS;
    if (isList && sortable) rowClass = "flex items-center gap-2";

    return orderedRowList.map((row, rowIndex) => {
      // 순서를 바꾸지 않는 그리드는 행을 그대로 그림
      if (!sortable) {
        return cloneElement(
          row,
          {
            className: `${rowClass} ${ROW_BG_CLASS} ${row.props.className ?? ""}`,
          },
          renderBodyContent(row, rowIndex, null),
        );
      }

      const key = String(row.key);

      // data-sort-disabled를 준 행과, 데이터와 짝이 맞지 않는 그리드의 행은 끌 수 없음
      const isSortDisabled =
        Boolean(row.props["data-sort-disabled"]) || !isSortReady;

      return (
        <SortableGridRow
          key={key}
          row={row}
          id={key}
          index={rowIndex}
          groupId={groupId}
          disabled={isSortDisabled}
          rowClass={rowClass}
          renderContent={(handle) => renderBodyContent(row, rowIndex, handle)}
        />
      );
    });
  }

  /**
   * 합계 행을 그린다. Grid가 넣은 열 자리는 첫 행에서 하나로 합쳐 비운다.
   *
   * @returns 합계 행 목록
   */
  function renderFootRowList() {
    return footRowList.map((row, rowIndex) => {
      const cellList = getElementList(row.props.children).map(
        (cell, cellIndex) => {
          const column =
            footPosition.startList[rowIndex][cellIndex] + insertedCount;
          const { frozenClass, frozenStyle } = getFrozenCell(
            column,
            toSpan(cell.props.colSpan),
            false,
          );

          return cloneElement(cell, {
            className: `${bodyCellClass} px-3.5 ${frozenClass} ${cell.props.className ?? ""}`,
            style: { ...frozenStyle, ...cell.props.style },
          });
        },
      );

      // Grid가 넣은 열이 있으면 첫 합계 행에 빈칸 하나로 합쳐 둠
      const insertedCell =
        rowIndex === 0 && insertedCount > 0 ? (
          <td
            key="grid-inserted"
            colSpan={insertedCount}
            rowSpan={footRowList.length}
            className={bodyCellClass}
          />
        ) : null;

      return cloneElement(
        row,
        { className: `${ROW_BG_CLASS} ${row.props.className ?? ""}` },
        [insertedCell, ...cellList],
      );
    });
  }

  /**
   * 표를 그린다. 구획마다 Grid의 기능을 붙이고, 열 너비를 조절했으면 열 너비 묶음(colgroup)을 넣는다.
   *
   * @returns 표
   */
  function renderTable() {
    // 헤더는 카드에서 숨기고(화면 낭독기는 읽음), 표에서는 정하면 위에 고정
    let headClass = "";
    if (frozenHeader) headClass = "sticky top-0 z-2";
    if (isCard) headClass = "sr-only";

    const sectionNodeList = sectionList.map((section) => {
      // 화면이 준 열 너비 묶음은 조절한 너비로 바꿈
      if (section.type === "colgroup" && resizedWidthList) return null;

      // 헤더
      if (section === head) {
        return cloneElement(
          section,
          { className: `${headClass} ${section.props.className ?? ""}` },
          renderHeadRowList(),
        );
      }

      // 본문
      if (section === body) {
        return cloneElement(
          section,
          {
            className: `${isCard ? CARD_BODY_CLASS : ""} ${section.props.className ?? ""}`,
          },
          renderBodyRowList(),
        );
      }

      // 합계
      if (section === foot) {
        return cloneElement(section, undefined, renderFootRowList());
      }

      // 그 밖의 요소(caption 등)는 그대로
      return section;
    });

    // 조절한 너비가 있으면 열마다 너비를 정하고, 표 너비는 그 합. 화면이 준 최소 너비보다 우선
    const colgroup = resizedWidthList ? (
      <colgroup key="grid-colgroup">
        {resizedWidthList.map((width, i) => (
          <col key={`grid-col-${i}`} style={{ width }} />
        ))}
      </colgroup>
    ) : null;
    const resizedStyle: CSSProperties | undefined = resizedWidthList
      ? {
          width: resizedWidthList.reduce((sum, width) => sum + width, 0),
          minWidth: 0,
        }
      : undefined;

    // 카드는 화면 폭에 맞춤. 화면이 표에 준 최소 너비(가로 스크롤용)를 무시함
    const cardStyle: CSSProperties | undefined = isCard
      ? { width: "100%", minWidth: 0 }
      : undefined;

    return cloneElement(
      children,
      {
        ref: listRef,
        className: `${isCard ? CARD_TABLE_CLASS : `${TABLE_CLASS} ${tableLayoutClass}`} ${children.props.className ?? ""}`,
        style: { ...children.props.style, ...resizedStyle, ...cardStyle },
        "aria-label": children.props["aria-label"] ?? title,
      },
      colgroup,
      ...sectionNodeList,
    );
  }

  /**
   * 목록(`ul`, `ol`)을 그린다.
   *
   * @returns 목록
   */
  function renderList() {
    return cloneElement(
      children,
      {
        ref: listRef,
        "aria-label": children.props["aria-label"] ?? title,
      },
      renderBodyRowList(),
    );
  }

  // 린트는 ref를 그릴 때 읽는 것으로 보지만, 표·목록에 ref 객체를 붙여 줄 뿐 current 값을 읽지 않으므로 해당 없음
  // oxlint-disable-next-line react/refs
  const listNode = isTable ? renderTable() : renderList();

  return (
    <section
      className={`min-w-0 overflow-hidden rounded-card border border-border bg-surface shadow-surface ${className}`}
    >
      {/* 제목이나 버튼이 있을 때만 제목 영역을 둠 */}
      {(showTitle || hasButton) && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4.5 py-3.5">
          {/* 제목을 숨기면 aria-label로만 씀 */}
          {showTitle && (
            <h2 className="text-grid-title font-bold tracking-tight text-text">
              {title}
            </h2>
          )}

          {/* 버튼을 넘긴 그리드만 버튼 자리를 둠. 제목이 없어도 오른쪽에 붙임 */}
          {hasButton && (
            <div className="ml-auto flex shrink-0 flex-wrap gap-2">
              {buttons.map(({ id, label, ...button }) => (
                <Button key={id} size="sm" {...button}>
                  {label}
                </Button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 스크롤 영역. height를 주면 높이가 정해지고 넘치는 행은 안에서 스크롤 */}
      <div ref={viewportRef} className="flex flex-col overflow-auto">
        {/* 순서를 바꾸는 그리드만 끌기 영역으로 감쌈. 세로로만 움직임 */}
        {sortable ? (
          <DragDropProvider
            modifiers={[RestrictToVerticalAxis]}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
          >
            {listNode}
          </DragDropProvider>
        ) : (
          listNode
        )}

        {/* 행이 없으면 안내. height가 있으면 남은 높이의 가운데. 가로 스크롤해도 보이는 영역의 가운데에 고정 */}
        {isEmpty && (
          <p className="sticky left-0 flex flex-1 items-center justify-center py-10 text-sm text-text-subtle">
            {EMPTY_MESSAGE}
          </p>
        )}
      </div>

      {/* 페이징 정보를 넘긴 그리드만 아래에 페이징을 둠. 0건이면 빈 목록 안내만 보이도록 자리도 두지 않음 */}
      {paging && onChangePage && paging.total > 0 && (
        <div
          className={isMobile ? "p-3" : "border-t border-border px-4.5 py-3"}
        >
          <Paging
            paging={paging}
            onChange={onChangePage}
            showTotal={showTotal}
            showPageSize={showPageSize}
            pageSizeList={pageSizeList}
          />
        </div>
      )}

      {/* 모바일에서 스크롤하는 동안 오른쪽 가운데에 보고 있는 페이지를 보여줌. 더보기 버튼에도 있는 값이라 낭독기에는 읽히지 않음 */}
      {isScrollPageEnabled && (
        <div
          aria-hidden="true"
          className={`${SCROLL_PAGE_CLASS} ${isScrollPageVisible ? SCROLL_PAGE_SHOWN_CLASS : SCROLL_PAGE_HIDDEN_CLASS}`}
        >
          {formatNumber(scrollPageNo)}
        </div>
      )}
    </section>
  );
}
