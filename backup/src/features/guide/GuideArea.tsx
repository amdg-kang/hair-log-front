/**
 * 화면을 흉내 낸 그림과 그 영역을 설명하는 표를 그리는 가이드 컴포넌트를 정의한다.
 *
 * - `GuideAreaView`: 그림과 영역 표를 함께 그리고, 마우스를 올린 영역을 둘 다에 표시한다.
 * - `GuideAreaMap`: 표 없이 그림만 그리고, 정한 영역 하나를 늘 표시한다. 위치를 알려주는 작은 그림에 쓴다. 번호는 링크가 아니다.
 * - `GuideArea`: 그림의 영역 하나. `GuideAreaLabel`: 영역 안 왼쪽 위의 번호와 이름. `GuideAreaNo`: 영역 번호.
 * - `GuideBar`: 그림 안의 흉내 낸 내용(회색 막대). `GuidePhone`: 휴대폰 모양의 틀.
 * - `GuideDeviceHead`: 왼쪽에 설명, 오른쪽에 PC·모바일 고르기를 둔 줄.
 *
 * 그림의 영역과 표의 행은 마우스를 올리면 서로 같은 영역을 표시하고, 번호를 누르면 서로 옮겨 간다.
 * 번호로도 잇는 것은 마우스를 올릴 수 없는 모바일에서도 오갈 수 있게 하기 위해서다.
 * 표는 마우스를 올린 행을 표시해야 하므로 행을 children이 아니라 배열(`rowList`)로 받는다.
 */
import { createContext, use, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { Grid } from "@/components/common/Grid";
import { Tab, TabGroup } from "@/components/common/Tab";
import { Icon } from "@/components/common/Icon";
import type { GuideDeviceType } from "@/features/guide/GuideExample";
import {
  getAreaProps,
  getAreaRowProps,
  getAreaRowTarget,
  getAreaTarget,
} from "@/features/guide/guideAreaUtil";
import { useGuidePage, useGuidePreview } from "@/features/guide/GuidePage";

/** 영역 표의 행 하나 */
export type GuideAreaRowType = {
  /** 그림과 표의 번호. 그림의 `GuideArea`와 같은 번호 */
  no: number;

  /** 강조할 영역(개발하는 영역 등)인지 여부. 연한 강조 바탕으로 그림 */
  dev?: boolean;

  /** 번호 뒤의 칸들. `columnList`와 같은 순서 */
  cellList: ReactNode[];
};

/** 그림과 표 안의 가이드 컴포넌트가 함께 읽는 값 */
type GuideAreaContextType = {
  /** 그림 이름. 바로가기 대상 이름에 씀 */
  group: string;

  /** 표시할 영역의 번호. 없으면 0 */
  currentNo: number;

  /** 번호를 링크로 그리지 않고 바로가기 대상도 붙이지 않는지 여부. `GuideAreaMap` 안이면 true */
  linkless: boolean;
};

/** `GuideAreaMap`의 props */
type GuideAreaMapProps = {
  /** 늘 표시할 영역의 번호 */
  markedNo: number;

  /** 그림. 안에 `GuideArea`를 둠 */
  children: ReactNode;
};

/** `GuideAreaView`의 props */
type GuideAreaViewProps = {
  /** 그림 이름. 한 화면에 그림이 여럿이면 그림마다 다르게 줌 (예: `frame`) */
  group: string;

  /** 표 이름. 화면에는 보이지 않고 화면 낭독기가 읽음 */
  title: string;

  /** 번호 뒤 열의 제목 목록 */
  columnList: ReactNode[];

  /** 표의 행 목록 */
  rowList: GuideAreaRowType[];

  /** 표를 그림보다 먼저 그리는지 여부. 기본은 그림이 먼저 */
  tableFirst?: boolean;

  /** 그림. 안에 `GuideArea`를 둠 */
  children: ReactNode;
};

/** `GuideAreaNo`의 props */
type GuideAreaNoProps = {
  /** 영역 번호 */
  no: number;

  /** 옮겨 갈 곳. `area`는 그림의 영역, `row`는 표의 행 */
  to: "area" | "row";

  /** 강조할 영역의 번호인지 여부. 강조색으로 그림 */
  dev?: boolean;
};

/** `GuideArea`의 props */
type GuideAreaProps = {
  /** 영역 번호. 표의 행과 같은 번호 */
  no: number;

  /** 표시했을 때 오른쪽 위에 보여줄 꼬리표 (예: 파일 이름) */
  tag?: string;

  /** 꼬리표의 위치 클래스. 기본은 오른쪽 위 */
  tagClassName?: string;

  /** 강조할 영역(개발하는 영역 등)인지 여부. 강조색 점선으로 그림 */
  dev?: boolean;

  /**
   * 같은 번호의 영역이 이미 있는 두 번째 자리인지 여부. 바로가기 대상을 붙이지 않음.
   *
   * 한 영역이 그림의 두 곳에 나올 때(목차 항목과 그 본문 제목 등) 한쪽에 줌. 표의 번호는 다른 쪽으로 감
   */
  mirror?: boolean;

  /** 배치, 테두리를 둘 변, 크기에 쓸 클래스 */
  className?: string;

  /** 영역 안의 내용 */
  children?: ReactNode;
};

/** `GuideAreaLabel`의 props */
type GuideAreaLabelProps = {
  /** 번호 */
  no: number;

  /** 영역 이름 */
  name: string;

  /** 강조할 영역인지 여부. 개발 영역 표시를 붙임 */
  dev?: boolean;
};

/** `GuideBar`의 props */
type GuideBarProps = {
  /** 너비와 바깥 여백 클래스 */
  className?: string;
};

/** `GuidePhone`의 props */
type GuidePhoneProps = {
  /** 높이 클래스. 기본 `h-150` */
  className?: string;

  /** 휴대폰 화면 안의 내용 */
  children: ReactNode;
};

/** `GuideDeviceHead`의 props */
type GuideDeviceHeadProps = {
  /** 고른 기기 */
  device: GuideDeviceType;

  /** 기기를 바꿀 때. 고른 기기를 받음 */
  onChangeDevice: (device: GuideDeviceType) => void;

  /** 배치(바깥 여백)에 쓸 클래스 */
  className?: string;

  /** 왼쪽 설명 */
  children: ReactNode;
};

/** 그림을 담는 판의 클래스 */
const BOARD_CLASS =
  "flex flex-wrap justify-center gap-7 rounded-2xl border border-border bg-surface-soft p-4 sm:p-7";

/** 영역 상자의 기본 테두리색 */
const AREA_BASE_CLASS = "relative border-border-strong transition duration-150";

/** 마우스를 올린 영역의 표시. 테두리가 한 변뿐인 영역도 있어 안쪽 그림자로 네 변을 다 그림 */
const AREA_MARKED_CLASS = "bg-warning-soft ring-2 ring-warning ring-inset";

const GuideAreaContext = createContext<GuideAreaContextType>({
  group: "",
  currentNo: 0,
  linkless: false,
});

/**
 * 그림과 영역 표를 함께 그리고, 마우스를 올린 영역을 둘 다에 표시한다.
 *
 * 표의 첫 열은 그림의 영역으로 가는 번호다. 그림의 영역은 `GuideArea`로 그린다.
 *
 * @param props 그림·표 속성
 * @param props.group 그림 이름
 * @param props.title 표 이름
 * @param props.columnList 번호 뒤 열의 제목 목록
 * @param props.rowList 표의 행 목록
 * @param props.tableFirst 표를 그림보다 먼저 그리는지 여부
 * @param props.children 그림
 *
 * @example
 * <GuideAreaView group="frame" title="화면 틀의 영역" columnList={["영역"]} rowList={rowList}>
 *   <GuideArea no={1} className="border p-3"><GuideAreaLabel no={1} name="LeftPC" /></GuideArea>
 * </GuideAreaView>
 */
export function GuideAreaView({
  group,
  title,
  columnList,
  rowList,
  tableFirst = false,
  children,
}: GuideAreaViewProps) {
  const [currentNo, setCurrentNo] = useState(0);

  /**
   * 마우스 아래의 가장 안쪽 영역을 표시한다. 영역이 겹쳐 있으면 안쪽 영역만 표시한다.
   *
   * @param event 마우스 이벤트
   */
  function handleMouseOver(event: MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    const areaElement = target.closest<HTMLElement>("[data-area]");

    setCurrentNo(Number(areaElement?.dataset.area ?? 0));
  }

  /**
   * 마우스가 그림과 표를 벗어나면 표시를 지운다.
   */
  function handleMouseLeave() {
    setCurrentNo(0);
  }

  const board = <div className={BOARD_CLASS}>{children}</div>;
  const table = (
    <Grid title={title} showTitle={false} wrap>
      <table>
        <thead>
          <tr>
            <th scope="col">번호</th>
            {columnList.map((column, i) => (
              <th key={i} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rowList.map((row) => {
            const rowProps = getAreaRowProps(group, row.no);
            const isMarked = row.no === currentNo;

            // 마우스를 올린 행은 그림과 같은 색, 강조할 행은 연한 강조 바탕
            let rowColorClass = "";
            if (isMarked) {
              rowColorClass = "bg-warning-soft";
            } else if (row.dev) {
              rowColorClass = "bg-primary-soft/50";
            }

            return (
              <tr
                key={row.no}
                {...rowProps}
                data-area={row.no}
                className={`${rowProps.className} transition duration-150 ${rowColorClass}`}
              >
                <td>
                  <GuideAreaNo no={row.no} to="area" dev={row.dev} />
                </td>
                {row.cellList.map((cell, i) => (
                  <td key={i}>{cell}</td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </Grid>
  );

  return (
    <GuideAreaContext value={{ group, currentNo, linkless: false }}>
      <div
        className="flex flex-col gap-4.5"
        onMouseOver={handleMouseOver}
        onMouseLeave={handleMouseLeave}
      >
        {/* 표로 먼저 설명할 화면은 표를 위에 둠 */}
        {tableFirst ? (
          <>
            {table}
            {board}
          </>
        ) : (
          <>
            {board}
            {table}
          </>
        )}
      </div>
    </GuideAreaContext>
  );
}

/**
 * 표 없이 그림만 그리고, 정한 영역 하나를 늘 표시한다. 그림 안의 번호는 링크가 아니고 바로가기 대상도 붙이지 않는다.
 *
 * 같은 그림을 한 화면에 여러 번 그려 위치를 알려줄 때(가이드 컴포넌트 화면의 화면의 위치) 쓴다. 바로가기 대상을 붙이지 않으므로 이름이 겹치지 않는다.
 *
 * @param props 그림 속성
 * @param props.markedNo 늘 표시할 영역의 번호
 * @param props.children 그림
 *
 * @example
 * <GuideAreaMap markedNo={2}>
 *   <GuideArea no={2} className="border p-3"><GuideAreaLabel no={2} name="화면" /></GuideArea>
 * </GuideAreaMap>
 */
export function GuideAreaMap({ markedNo, children }: GuideAreaMapProps) {
  return (
    <GuideAreaContext
      value={{ group: "", currentNo: markedNo, linkless: true }}
    >
      {children}
    </GuideAreaContext>
  );
}

/**
 * 그림의 영역 하나를 그린다. 마우스를 올린 영역이면 강조하고 꼬리표를 보여준다. `GuideAreaView` 안에 둔다.
 *
 * @param props 영역 속성
 * @param props.no 영역 번호
 * @param props.tag 표시했을 때 보여줄 꼬리표
 * @param props.tagClassName 꼬리표의 위치 클래스
 * @param props.dev 강조할 영역인지 여부
 * @param props.mirror 같은 번호의 영역이 이미 있는 두 번째 자리인지 여부
 * @param props.className 배치, 테두리를 둘 변, 크기에 쓸 클래스
 * @param props.children 영역 안의 내용
 */
export function GuideArea({
  no,
  tag,
  tagClassName = "top-1.5 right-1.5",
  dev = false,
  mirror = false,
  className = "",
  children,
}: GuideAreaProps) {
  const { group, currentNo, linkless } = use(GuideAreaContext);

  // 두 번째 자리와 위치 그림은 바로가기 대상을 붙이지 않아 대상 이름이 겹치지 않게 함
  const areaProps =
    mirror || linkless ? { className: "" } : getAreaProps(group, no);
  const isMarked = no === currentNo;

  // 표시한 영역은 주의 색, 강조할 영역은 강조색 점선, 나머지는 흰 바탕
  let colorClass = "bg-surface";
  if (isMarked) {
    colorClass = AREA_MARKED_CLASS;
  } else if (dev) {
    colorClass = "border-2 border-dashed border-primary bg-primary-soft";
  }

  return (
    <div
      {...areaProps}
      data-area={no}
      className={`${areaProps.className} ${AREA_BASE_CLASS} ${className} ${colorClass}`}
    >
      {children}

      {/* 표시한 영역만 꼬리표를 보여줌 */}
      {isMarked && tag && (
        <span
          className={`pointer-events-none absolute z-10 rounded-md bg-warning px-1.5 py-0.5 font-mono text-xs font-semibold whitespace-nowrap text-white ${tagClassName}`}
        >
          {tag}
        </span>
      )}
    </div>
  );
}

/**
 * 영역 안 왼쪽 위의 번호와 이름을 그린다. 번호를 누르면 표의 그 행으로 간다.
 *
 * @param props 이름 속성
 * @param props.no 번호
 * @param props.name 영역 이름
 * @param props.dev 강조할 영역인지 여부
 */
export function GuideAreaLabel({ no, name, dev = false }: GuideAreaLabelProps) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-text">
      <GuideAreaNo no={no} to="row" dev={dev} />
      {name}

      {/* 강조할 영역은 표시를 붙임 */}
      {dev && (
        <span className="inline-flex items-center gap-1 rounded-md bg-primary px-2 py-0.5 text-white">
          <Icon name="code-xml" size="xs" />
          개발 영역
        </span>
      )}
    </div>
  );
}

/**
 * 그림의 영역과 표의 행을 오가는 둥근 영역 번호를 그린다. `GuideAreaView` 안에 둔다.
 *
 * 옮겨 갈 곳이 화면에 없으면 그 자리에 고칠 곳을 알린다.
 *
 * @param props 영역 번호 속성
 * @param props.no 영역 번호
 * @param props.to 옮겨 갈 곳
 * @param props.dev 강조할 영역의 번호인지 여부
 *
 * @example
 * <GuideAreaNo no={9} to="row" />
 */
export function GuideAreaNo({ no, to, dev = false }: GuideAreaNoProps) {
  const { targetList, scrollToTarget } = useGuidePage();
  const isPreview = useGuidePreview();
  const { group, linkless } = use(GuideAreaContext);
  const colorClass = dev ? "bg-primary" : "bg-text-muted";
  const target =
    to === "area" ? getAreaTarget(group, no) : getAreaRowTarget(group, no);
  const label =
    to === "area" ? `그림의 ${no}번 영역으로` : `표의 ${no}번 행으로`;

  // 위치 그림의 번호는 옮겨 갈 곳이 없으므로 글자로만 그림
  if (linkless) {
    return (
      <span
        className={`inline-grid size-5 shrink-0 place-items-center rounded-full text-xs font-bold text-white ${colorClass}`}
      >
        {no}
      </span>
    );
  }

  // 그린 뒤에 옮겨 갈 곳이 화면에 없으면 알림. 그리기 전에는 아직 모르고, 예제 결과 안의 대상은 화면의 대상 목록에 없음
  const isMissing =
    !isPreview && targetList.length > 0 && !targetList.includes(target);

  if (isMissing) {
    return (
      <span className="text-xs font-semibold whitespace-nowrap text-danger-ink">
        {to === "area" ? "영역 없음" : "행 없음"}: {no}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={() => scrollToTarget(target)}
      aria-label={label}
      title={label}
      className={`inline-grid size-5 shrink-0 cursor-pointer place-items-center rounded-full text-xs font-bold text-white hover:ring-3 hover:ring-primary/30 ${colorClass}`}
    >
      {no}
    </button>
  );
}

/**
 * 그림 안의 흉내 낸 내용(회색 막대)을 그린다.
 *
 * @param props 막대 속성
 * @param props.className 너비와 바깥 여백 클래스
 */
export function GuideBar({ className = "w-full" }: GuideBarProps) {
  return <div className={`h-2 rounded-full bg-surface-strong ${className}`} />;
}

/**
 * 휴대폰 모양의 틀을 그린다.
 *
 * @param props 틀 속성
 * @param props.className 높이 클래스
 * @param props.children 휴대폰 화면 안의 내용
 */
export function GuidePhone({ className = "h-150", children }: GuidePhoneProps) {
  return (
    <div
      className={`relative flex w-75 flex-col overflow-hidden rounded-4xl border-8 border-text bg-surface shadow-layer ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * 왼쪽에 설명, 오른쪽에 PC·모바일 고르기를 둔 줄을 그린다.
 *
 * @param props 줄 속성
 * @param props.device 고른 기기
 * @param props.onChangeDevice 기기를 바꿀 때
 * @param props.className 배치(바깥 여백)에 쓸 클래스
 * @param props.children 왼쪽 설명
 */
export function GuideDeviceHead({
  device,
  onChangeDevice,
  className = "",
  children,
}: GuideDeviceHeadProps) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <p className="min-w-0 flex-1 text-sm leading-relaxed text-text-muted">
        {children}
      </p>
      <TabGroup
        variant="seg"
        size="xs"
        value={device}
        onChange={(value) => onChangeDevice(value as GuideDeviceType)}
      >
        <Tab value="pc" label="PC" />
        <Tab value="mobile" label="모바일" />
      </TabGroup>
    </div>
  );
}
