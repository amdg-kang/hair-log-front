/**
 * Checkbox·Radio의 선택지를 놓는 배치(`CheckGroupLayout`)를 정의한다.
 *
 * 가로 배치는 선택지의 글자 너비를 재서 한 줄 개수와 열 너비를 정하고, 영역 너비가 바뀌면 다시 계산한다.
 * 폼 입력 컴포넌트 안에서만 쓴다.
 */
import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type {
  OptionDirectionType,
  OptionItemWidthType,
} from "@/components/common/form/formType";

/**
 * 선택지 하나(`<label>`)에 붙이는 클래스. 너비를 잴 때도 같은 클래스로 잼.
 *
 * 글자는 `OPTION_TEXT_CLASS`를 붙인 span으로 감쌈
 */
export const OPTION_ITEM_CLASS =
  "inline-flex min-h-5.5 max-w-full min-w-0 items-center gap-2 text-control whitespace-nowrap";

/** 선택지 글자에 붙이는 클래스. 고정 너비를 넘으면 말줄임 */
export const OPTION_TEXT_CLASS = "min-w-0 truncate";

/** 선택지 사이의 가로 간격(px). `gap-x-6`과 같은 값 */
const COLUMN_GAP_PX = 24;

/** `CheckGroupLayout`의 props */
type CheckGroupLayoutProps = {
  /** 방향 */
  direction: OptionDirectionType;

  /** 가로일 때 한 줄의 최대 개수. 없으면 영역 너비에 따라 정함 */
  columns?: number;

  /** 가로일 때 선택지 하나의 너비 */
  itemWidth: OptionItemWidthType;

  /** 선택지 이름 목록. 너비를 재는 데 씀. `items`와 같은 순서 */
  labelList: string[];

  /** 그릴 선택지 요소 목록 */
  items: ReactNode[];
};

/** 잰 값 */
type OptionMeasureType = {
  /** 선택지를 놓을 영역의 너비(px) */
  areaWidth: number;

  /** 선택지마다 글자 길이 그대로의 너비(px) */
  widthList: number[];
};

/** 가로 배치의 결과. 열 너비를 정한 격자, 또는 줄마다 놓을 선택지 */
type OptionArrangeType =
  | { kind: "grid"; columnWidthList: number[] }
  | { kind: "line"; lineList: number[][] };

/**
 * 한 줄 개수가 정해졌을 때 열마다의 너비를 구한다.
 *
 * @param widthList 선택지마다의 너비
 * @param itemWidth 선택지 너비 방식 (`auto` 제외)
 * @param count 한 줄 개수
 * @returns 열마다의 너비(px)
 */
function getColumnWidthList(
  widthList: number[],
  itemWidth: Exclude<OptionItemWidthType, "auto">,
  count: number,
) {
  const maxWidth = Math.max(...widthList);
  const columnWidthList: number[] = [];

  for (let column = 0; column < count; column++) {
    // 숫자면 모든 열이 그 너비
    if (typeof itemWidth === "number") {
      columnWidthList.push(itemWidth);
      continue;
    }

    // max는 모든 열이 가장 긴 선택지의 너비
    if (itemWidth === "max") {
      columnWidthList.push(maxWidth);
      continue;
    }

    // column은 그 열에 놓이는 선택지(column, column + count, ...) 중 가장 긴 너비
    let columnWidth = 0;
    for (let i = column; i < widthList.length; i += count) {
      columnWidth = Math.max(columnWidth, widthList[i]);
    }
    columnWidthList.push(columnWidth);
  }

  return columnWidthList;
}

/**
 * 열 너비와 간격을 합친 한 줄의 너비를 구한다.
 *
 * @param columnWidthList 열마다의 너비
 * @returns 한 줄의 너비(px)
 */
function getRowWidth(columnWidthList: number[]) {
  let rowWidth = COLUMN_GAP_PX * (columnWidthList.length - 1);
  for (const columnWidth of columnWidthList) {
    rowWidth += columnWidth;
  }
  return rowWidth;
}

/**
 * 가로 배치에서 선택지를 어떻게 놓을지 정한다.
 *
 * `auto`는 앞에서부터 한 줄에 채우다 넘치거나 `columns`에 닿으면 줄을 바꾼다.
 * 나머지는 한 줄 개수를 가장 많은 수부터 줄여 가며, 열 너비의 합이 영역에 들어가는 첫 개수를 쓴다.
 *
 * @param measure 잰 값
 * @param measure.areaWidth 영역의 너비
 * @param measure.widthList 선택지마다의 너비
 * @param columns 한 줄의 최대 개수
 * @param itemWidth 선택지 너비 방식
 * @returns 배치 결과
 * - `kind`: `grid`(열 너비를 정한 격자) 또는 `line`(줄마다 놓을 선택지)
 * - `columnWidthList`: 격자일 때 열마다의 너비
 * - `lineList`: 줄일 때 줄마다 놓을 선택지의 순번
 */
function buildOptionLayout(
  { areaWidth, widthList }: OptionMeasureType,
  columns: number | undefined,
  itemWidth: OptionItemWidthType,
): OptionArrangeType {
  const maxCount = Math.min(columns ?? widthList.length, widthList.length);

  if (itemWidth === "auto") {
    const lineList: number[][] = [];
    let line: number[] = [];
    let lineWidth = 0;

    widthList.forEach((width, i) => {
      const nextWidth =
        lineWidth + (line.length > 0 ? COLUMN_GAP_PX : 0) + width;
      const isLineFull =
        line.length === maxCount || (line.length > 0 && nextWidth > areaWidth);

      // 넘치거나 최대 개수에 닿으면 이 선택지부터 다음 줄
      if (isLineFull) {
        lineList.push(line);
        line = [i];
        lineWidth = width;
      } else {
        line.push(i);
        lineWidth = nextWidth;
      }
    });
    lineList.push(line);

    return { kind: "line", lineList };
  }

  let count = maxCount;
  let columnWidthList = getColumnWidthList(widthList, itemWidth, count);
  while (count > 1 && getRowWidth(columnWidthList) > areaWidth) {
    count--;
    columnWidthList = getColumnWidthList(widthList, itemWidth, count);
  }

  return { kind: "grid", columnWidthList };
}

/**
 * 두 번 잰 값이 같은지 확인한다. 같으면 다시 그리지 않는다.
 *
 * @param prev 이전에 잰 값
 * @param next 새로 잰 값
 * @returns 같으면 `true`
 */
function isSameMeasure(
  prev: OptionMeasureType | null,
  next: OptionMeasureType,
) {
  if (prev === null) return false;
  if (prev.areaWidth !== next.areaWidth) return false;
  if (prev.widthList.length !== next.widthList.length) return false;
  return prev.widthList.every((width, i) => width === next.widthList[i]);
}

/**
 * 선택지를 방향과 너비 방식에 맞게 놓는다.
 *
 * @param props 배치 속성
 * @param props.direction 방향
 * @param props.columns 가로일 때 한 줄의 최대 개수
 * @param props.itemWidth 가로일 때 선택지 하나의 너비
 * @param props.labelList 선택지 이름 목록
 * @param props.items 그릴 선택지 요소 목록
 */
export function CheckGroupLayout({
  direction,
  columns,
  itemWidth,
  labelList,
  items,
}: CheckGroupLayoutProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [measure, setMeasure] = useState<OptionMeasureType | null>(null);

  // 선택지가 바뀌었을 때만 다시 재도록 이름을 한 문자열로 비교
  const labelKey = labelList.join("\n");

  useLayoutEffect(() => {
    const area = areaRef.current;
    const measureBox = measureRef.current;
    if (!area || !measureBox) return;

    /**
     * 영역 너비와 선택지마다의 너비를 잰다.
     */
    function updateMeasure() {
      if (!area || !measureBox) return;
      const next: OptionMeasureType = {
        areaWidth: area.clientWidth,
        widthList: Array.from(measureBox.children, (child) =>
          Math.ceil(child.getBoundingClientRect().width),
        ),
      };
      setMeasure((prev) => (isSameMeasure(prev, next) ? prev : next));
    }

    updateMeasure();

    // 영역 너비가 바뀌거나 글꼴을 늦게 받아 글자 너비가 바뀌면 다시 잼
    const observer = new ResizeObserver(updateMeasure);
    observer.observe(area);
    observer.observe(measureBox);
    return () => observer.disconnect();
  }, [labelKey]);

  return (
    <div ref={areaRef} className="relative min-w-0">
      {/* 너비를 재기 위한 보이지 않는 복사본. 실제 선택지와 같은 클래스로 그림 */}
      <div
        ref={measureRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute top-0 left-0 flex"
      >
        {labelList.map((label, i) => (
          <span key={i} className={OPTION_ITEM_CLASS}>
            <span className="size-4.5 shrink-0" />
            {label}
          </span>
        ))}
      </div>

      <OptionArrange
        direction={direction}
        columns={columns}
        itemWidth={itemWidth}
        measure={measure}
        items={items}
      />
    </div>
  );
}

/** `OptionArrange`의 props */
type OptionArrangeProps = {
  /** 방향 */
  direction: OptionDirectionType;

  /** 가로일 때 한 줄의 최대 개수 */
  columns?: number;

  /** 가로일 때 선택지 하나의 너비 */
  itemWidth: OptionItemWidthType;

  /** 잰 값. 재기 전이면 `null` */
  measure: OptionMeasureType | null;

  /** 그릴 선택지 요소 목록 */
  items: ReactNode[];
};

/**
 * 잰 값으로 정한 배치대로 선택지를 그린다.
 *
 * @param props 배치 속성
 * @param props.direction 방향
 * @param props.columns 가로일 때 한 줄의 최대 개수
 * @param props.itemWidth 가로일 때 선택지 하나의 너비
 * @param props.measure 잰 값
 * @param props.items 그릴 선택지 요소 목록
 */
function OptionArrange({
  direction,
  columns,
  itemWidth,
  measure,
  items,
}: OptionArrangeProps) {
  // 세로는 한 줄에 하나
  if (direction === "V") {
    return <div className="flex flex-col items-start gap-y-3">{items}</div>;
  }

  // 재기 전(처음 그릴 때)에는 영역에 맞춰 줄바꿈만 함
  if (measure === null) {
    return <div className="flex flex-wrap gap-x-6 gap-y-3">{items}</div>;
  }

  const arrange = buildOptionLayout(measure, columns, itemWidth);

  // auto는 줄마다 글자 길이 그대로 놓음
  if (arrange.kind === "line") {
    return (
      <div className="flex flex-col gap-y-3">
        {arrange.lineList.map((line, lineIndex) => (
          <div key={lineIndex} className="flex gap-x-6">
            {line.map((i) => items[i])}
          </div>
        ))}
      </div>
    );
  }

  const style: CSSProperties = {
    gridTemplateColumns: arrange.columnWidthList
      .map((width) => `${width}px`)
      .join(" "),
  };

  return (
    <div style={style} className="grid gap-x-6 gap-y-3">
      {items}
    </div>
  );
}
