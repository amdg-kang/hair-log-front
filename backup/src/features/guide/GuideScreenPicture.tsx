/**
 * 가이드 작성법·가이드 컴포넌트 화면이 함께 쓰는 가이드 화면 그림을 정의한다.
 *
 * - `GuideStartScreenPC`: 시작하기 화면(개발 환경)을 PC 배치로 작게 그린 그림
 * - `GuideComponentScreenPC` / `GuideComponentScreenMO`: Badge 가이드 화면을 PC·모바일 배치로 작게 그린 그림
 * - `GuideUtilScreenPC`: 날짜 유틸 가이드 화면을 PC 배치로 작게 그린 그림
 * - `GuideScreenLocator`: 위 그림에서 한 영역만 칠해, 가이드 컴포넌트가 화면의 어디인지 보여주는 위치 그림
 * - `GuideMockCode`, `GuideMockTocBar`: 그림 안의 코드 상자와 목차 줄. 가이드 작성법의 목차 그림도 씀
 *
 * 그림의 영역 번호는 가이드 작성법 화면의 가이드 화면 구성 표의 번호와 같다. 번호를 바꾸면 그 표와 위치 그림도 함께 고친다.
 */
import type { ReactNode } from "react";
import { Badge } from "@/components/common/Badge";
import { Icon } from "@/components/common/Icon";
import { Logo } from "@/components/layout/Logo";
import {
  GuideArea,
  GuideAreaLabel,
  GuideAreaMap,
  GuidePhone,
} from "@/features/guide/GuideArea";
import type { GuideDeviceType } from "@/features/guide/GuideExample";

/** 위치 그림이 보여주는 화면. `start`는 개발 환경 화면, `component`는 Badge 화면, `util`은 날짜 유틸 화면 */
type GuideScreenType = "start" | "component" | "util";

/** `GuideScreenLocator`의 props */
type GuideScreenLocatorProps = {
  /** 보여줄 화면 */
  screen: GuideScreenType;

  /** 칠할 영역의 번호. 가이드 작성법의 가이드 화면 구성 표의 번호 */
  no: number;
};

/** 위치 그림이 보여주는 화면의 이름. 그림 아래 설명에 씀 */
const SCREEN_LABEL: Record<GuideScreenType, string> = {
  start: "시작하기 화면",
  component: "공통 컴포넌트 화면",
  util: "유틸 화면",
};

/** 표의 번호를 원 숫자로 보여줄 글자. 1부터 */
const CIRCLED_NO_LIST = "①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬";

/**
 * 가이드 화면 그림에서 한 영역만 칠해, 가이드 컴포넌트가 화면의 어디인지 보여준다. 그림은 본문 폭에 맞춰 원래 크기로 그린다.
 *
 * 그림 안의 번호는 링크가 아니다. 한 화면에 여러 번 그려도 바로가기 대상이 겹치지 않는다. (`GuideAreaMap`)
 *
 * @param props 위치 그림 속성
 * @param props.screen 보여줄 화면
 * @param props.no 칠할 영역의 번호
 *
 * @example
 * <GuideScreenLocator screen="component" no={5} />
 */
export function GuideScreenLocator({ screen, no }: GuideScreenLocatorProps) {
  return (
    <figure className="flex flex-col items-center gap-2.5 rounded-2xl border border-border bg-surface-soft p-4">
      <figcaption className="self-start text-xs font-bold text-text-subtle">
        화면의 위치
      </figcaption>

      {/* 본문 폭에 맞춰 그림. 그림이 찌그러지지 않게 폭 720px보다 좁은 화면에서는 가로로 스크롤 */}
      <div className="w-full overflow-x-auto">
        <div className="flex min-w-180 justify-center">
          <GuideAreaMap markedNo={no}>
            {/* 보여줄 화면의 그림만 그림. 셋 중 하나 */}
            {screen === "start" && <GuideStartScreenPC />}

            {screen === "component" && <GuideComponentScreenPC />}
            {screen === "util" && <GuideUtilScreenPC />}
          </GuideAreaMap>
        </div>
      </div>

      <span className="text-xs text-text-muted">
        가이드 작성법 &gt; 가이드 화면 구성의 {SCREEN_LABEL[screen]}{" "}
        {CIRCLED_NO_LIST[no - 1]}
      </span>
    </figure>
  );
}

/** 그림 안 영역 상자의 클래스 */
const AREA_CLASS = "flex min-w-0 flex-col gap-2 rounded-lg border p-2.5";

/** `MockTitle`의 props */
type MockTitleProps = {
  /** 목차 순번 */
  no: string;

  /** 제목 */
  children: string;
};

/**
 * 그림 안의 구역 제목을 목차 순번과 함께 그린다.
 *
 * @param props 제목 속성
 * @param props.no 목차 순번
 * @param props.children 제목
 */
function MockTitle({ no, children }: MockTitleProps) {
  return (
    <b className="text-sm text-text">
      <span className="mr-1.5 text-primary">{no}</span>
      {children}
    </b>
  );
}

/** `GuideMockCode`의 props */
type MockCodeProps = {
  /** 코드 한 줄 */
  children: ReactNode;
};

/**
 * 그림 안의 코드 상자(짙은 상자)에 코드 한 줄을 그린다. 넘치는 글자는 자른다.
 *
 * @param props 코드 상자 속성
 * @param props.children 코드 한 줄
 */
export function GuideMockCode({ children }: MockCodeProps) {
  return (
    <div className="truncate rounded-md bg-code px-2.5 py-2 font-mono text-xs text-code-text">
      {children}
    </div>
  );
}

/** `MockToc`의 props */
type MockTocProps = {
  /** 목차 항목 목록. 순번과 제목 */
  itemList: [string, string][];
};

/**
 * PC 그림 오른쪽의 목차를 그린다. 첫 항목을 지금 보는 항목으로 표시한다.
 *
 * @param props 목차 속성
 * @param props.itemList 목차 항목 목록
 */
function MockToc({ itemList }: MockTocProps) {
  return (
    <div className="flex w-32 shrink-0 flex-col gap-1 border-l border-border pl-3 text-xs">
      <span className="mb-1 font-bold text-text-subtle">이 화면의 목차</span>
      {itemList.map(([no, label], i) => (
        <span
          key={no}
          className={`truncate ${no.includes(".") ? "pl-3" : ""} ${i === 0 ? "font-semibold text-primary" : "text-text-muted"}`}
        >
          {no} {label}
        </span>
      ))}
    </div>
  );
}

/** `GuideMockTocBar`의 props */
type MockTocBarProps = {
  /** 지금 보는 항목 */
  children: string;
};

/**
 * 모바일 그림 본문 위의 목차 줄을 그린다.
 *
 * @param props 목차 줄 속성
 * @param props.children 지금 보는 항목
 */
export function GuideMockTocBar({ children }: MockTocBarProps) {
  return (
    <div className="flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-2.5 text-xs">
      <span className="font-bold text-text-subtle">목차</span>
      <span className="flex-1 font-semibold text-text">{children}</span>
      <Icon name="chevron-down" size="xs" className="text-text-muted" />
    </div>
  );
}

/** `MockDeviceSeg`의 props */
type MockDeviceSegProps = {
  /** 결과를 보여주는 기기 */
  device: GuideDeviceType;
};

/**
 * 예제 카드의 PC·모바일 고르기를 그린다.
 *
 * @param props 고르기 속성
 * @param props.device 결과를 보여주는 기기
 */
function MockDeviceSeg({ device }: MockDeviceSegProps) {
  const onClass =
    "rounded bg-surface px-1.5 font-semibold text-text shadow-surface";
  const offClass = "px-1.5 text-text-subtle";

  return (
    <span className="inline-flex rounded-md bg-surface-strong p-0.5 text-xs">
      <span className={device === "pc" ? onClass : offClass}>PC</span>
      <span className={device === "mobile" ? onClass : offClass}>모바일</span>
    </span>
  );
}

/**
 * Badge 화면의 가져오기 구역을 그린다. PC·모바일 그림이 함께 쓴다.
 */
function ComponentImportArea() {
  return (
    <GuideArea no={2} className={AREA_CLASS}>
      <GuideAreaLabel no={2} name="가져오기 구역 (자동)" />
      <MockTitle no="1">가져오기</MockTitle>
      <GuideMockCode>
        <span className="text-code-keyword">import</span> {"{ Badge }"}{" "}
        <span className="text-code-keyword">from</span>{" "}
        <span className="text-code-string">
          &quot;@/components/common/Badge&quot;
        </span>
        ;
      </GuideMockCode>
      <span className="text-xs text-text-muted">
        파일 components/common/Badge.tsx · 종류 태그로 쓰는 컴포넌트
      </span>
    </GuideArea>
  );
}

/** PC·모바일 그림의 구역이 함께 받는 props */
type MockSectionProps = {
  /** 모바일 배치로 그리는지 여부 */
  mobile?: boolean;
};

/**
 * Badge 화면의 Props 구역을 그린다. 모바일은 표를 카드로 그린다.
 *
 * @param props 구역 속성
 * @param props.mobile 모바일 배치로 그리는지 여부
 */
function ComponentPropsArea({ mobile = false }: MockSectionProps) {
  return (
    <GuideArea no={3} className={AREA_CLASS}>
      <GuideAreaLabel no={3} name="GuidePropsSection" />
      <MockTitle no="2">Props</MockTitle>
      <GuideArea no={4} className={AREA_CLASS}>
        <GuideAreaLabel no={4} name="GuideDescription" />
        <span className="text-xs text-text-muted">
          표의 예제를 누르면 그 값을 쓰는 예제로 갑니다. 표에 없는 span 속성도
          그대로 받습니다.
        </span>
      </GuideArea>
      <GuideArea no={5} className={AREA_CLASS}>
        <GuideAreaLabel no={5} name="GuidePropsTable" />
        <b className="text-xs text-text">
          <span className="mr-1.5 text-primary">2.1</span>Badge
        </b>

        {/* 모바일은 행마다 카드, PC는 표 */}
        {mobile ? (
          <>
            <GuideArea no={6} className={AREA_CLASS}>
              <GuideAreaLabel no={6} name="GuideProp" />
              <MockPropCard name="color" type='"primary" | …' />
            </GuideArea>
            <div className="rounded-lg border border-border p-2.5">
              <MockPropCard name="dot" type="boolean" />
            </div>
          </>
        ) : (
          <div className="flex flex-col text-xs">
            <div className="grid grid-cols-[4rem_1fr_3.5rem_1fr_3.5rem] gap-2 border-b border-border px-2.5 py-1.5 text-text-subtle">
              <span>이름</span>
              <span>타입</span>
              <span>기본</span>
              <span>설명</span>
              <span>예제</span>
            </div>
            <GuideArea
              no={6}
              className="flex flex-col gap-1.5 rounded-md border p-2.5"
            >
              <GuideAreaLabel no={6} name="GuideProp" />
              <MockPropRow
                name="color"
                type='"primary" | …'
                defaultValue='"gray"'
                description="색"
              />
            </GuideArea>
            <div className="px-2.5 py-1.5">
              <MockPropRow
                name="dot"
                type="boolean"
                defaultValue="false"
                description="점"
              />
            </div>
          </div>
        )}
      </GuideArea>
    </GuideArea>
  );
}

/** `MockPropRow`의 props */
type MockPropRowProps = {
  /** prop 이름 */
  name: string;

  /** 타입 */
  type: string;

  /** 기본값 */
  defaultValue: string;

  /** 설명이자 예제 제목 */
  description: string;
};

/**
 * PC 그림의 props 표 한 줄을 그린다.
 *
 * @param props 줄 속성
 * @param props.name prop 이름
 * @param props.type 타입
 * @param props.defaultValue 기본값
 * @param props.description 설명이자 예제 제목
 */
function MockPropRow({
  name,
  type,
  defaultValue,
  description,
}: MockPropRowProps) {
  return (
    <div className="grid grid-cols-[4rem_1fr_3.5rem_1fr_3.5rem] gap-2 text-xs">
      <span className="font-mono font-semibold text-primary-ink">{name}</span>
      <span className="truncate font-mono text-violet-ink">{type}</span>
      <span className="font-mono">{defaultValue}</span>
      <span className="text-text-muted">{description}</span>
      <span className="font-semibold text-primary">{description} ↓</span>
    </div>
  );
}

/** `MockPropCard`의 props */
type MockPropCardProps = {
  /** prop 이름 */
  name: string;

  /** 타입 */
  type: string;
};

/**
 * 모바일 그림의 props 카드 안을 그린다. 칸 앞에 열 제목을 둔다.
 *
 * @param props 카드 속성
 * @param props.name prop 이름
 * @param props.type 타입
 */
function MockPropCard({ name, type }: MockPropCardProps) {
  return (
    <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-xs">
      <dt className="text-text-subtle">이름</dt>
      <dd className="text-right font-mono font-semibold text-primary-ink">
        {name}
      </dd>
      <dt className="text-text-subtle">타입</dt>
      <dd className="truncate text-right font-mono text-violet-ink">{type}</dd>
      <dt className="text-text-subtle">예제</dt>
      <dd className="text-right font-semibold text-primary">예제 ↓</dd>
    </dl>
  );
}

/**
 * Badge 화면의 예제 구역을 그린다. 모바일은 prop 버튼을 제목 아래로 내린다.
 *
 * @param props 구역 속성
 * @param props.mobile 모바일 배치로 그리는지 여부
 */
function ComponentExampleArea({ mobile = false }: MockSectionProps) {
  return (
    <GuideArea no={7} className={AREA_CLASS}>
      <GuideAreaLabel no={7} name="GuideExampleSection" />
      <MockTitle no="3">예제</MockTitle>
      <GuideArea no={8} className={AREA_CLASS}>
        <GuideAreaLabel no={8} name="GuideExample" />
        <div
          className={`flex gap-2 ${mobile ? "flex-col items-start" : "items-center justify-between"}`}
        >
          <b className="text-xs text-text">
            <span className="mr-1.5 text-primary">3.1</span>색
          </b>
          <span className="rounded-full border border-border px-2 text-xs text-text-muted">
            color
          </span>
        </div>
        <div className="flex flex-col gap-2 rounded-md border border-border bg-surface-soft p-2.5">
          <MockDeviceSeg device={mobile ? "mobile" : "pc"} />
          <div className="flex flex-wrap gap-1.5">
            <Badge color="primary">primary</Badge>
            <Badge color="success">success</Badge>
            <Badge color="danger">danger</Badge>
          </div>
        </div>
        <GuideArea no={9} className={AREA_CLASS}>
          <GuideAreaLabel no={9} name="GuideHint" />
          <span className="text-xs text-text-muted">
            color 값을 바꿔 보세요
          </span>
        </GuideArea>
        <GuideMockCode>
          <span className="text-code-tag">&lt;Badge</span>{" "}
          <span className="text-code-attr">color</span>=
          <span className="text-code-string">&quot;primary&quot;</span>
          <span className="text-code-tag">&gt;</span>primary
          <span className="text-code-tag">&lt;/Badge&gt;</span>
        </GuideMockCode>
      </GuideArea>
    </GuideArea>
  );
}

/**
 * Badge 화면의 이렇게 쓰세요 구역을 그린다. 모바일은 맞는 예와 틀린 예를 위아래로 둔다.
 *
 * @param props 구역 속성
 * @param props.mobile 모바일 배치로 그리는지 여부
 */
function ComponentUsageArea({ mobile = false }: MockSectionProps) {
  return (
    <GuideArea no={10} className={AREA_CLASS}>
      <GuideAreaLabel no={10} name="GuideUsageSection" />
      <MockTitle no="4">이렇게 쓰세요</MockTitle>
      <GuideArea no={11} className={AREA_CLASS}>
        <GuideAreaLabel no={11} name="GuideUsage" />
        <div className={`grid gap-2 ${mobile ? "" : "grid-cols-2"}`}>
          <GuideArea no={12} className={AREA_CLASS}>
            <GuideAreaLabel no={12} name="GuideGood" />
            <span className="flex items-center gap-1 text-xs font-semibold text-success-ink">
              <Icon name="check" size="xs" />
              색은 props로
            </span>
            <GuideMockCode>
              &lt;Badge color=&quot;danger&quot; dot&gt;
            </GuideMockCode>
          </GuideArea>
          <GuideArea no={13} className={AREA_CLASS}>
            <GuideAreaLabel no={13} name="GuideBad" />
            <span className="flex items-center gap-1 text-xs font-semibold text-danger-ink">
              <Icon name="x" size="xs" />
              클래스로 색 덮어쓰기
            </span>
            <GuideMockCode>
              &lt;Badge className=&quot;bg-red-100&quot;&gt;
            </GuideMockCode>
          </GuideArea>
        </div>
      </GuideArea>
    </GuideArea>
  );
}

/**
 * 시작하기 화면(개발 환경)을 PC 배치로 작게 그린다. 화면 파일(`StartXxx.tsx`)이 `GuidePage`를 직접 쓰는 화면이다.
 */
export function GuideStartScreenPC() {
  return (
    <GuideArea
      no={1}
      className="flex w-full max-w-225 flex-col gap-3 rounded-2xl border-2 p-4 shadow-layer"
    >
      <GuideAreaLabel no={1} name="GuidePage" />
      <div className="flex gap-4">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex items-center gap-1">
            <b className="text-lg text-text">개발 환경</b>
            <Icon
              name="circle-question-mark"
              size="sm"
              className="text-text-subtle"
            />
          </div>

          <GuideArea no={2} className={AREA_CLASS}>
            <GuideAreaLabel no={2} name="GuideSection" />
            <MockTitle no="1">기술 구성</MockTitle>
            <GuideArea no={3} className={AREA_CLASS}>
              <GuideAreaLabel no={3} name="GuideDescription" />
              <span className="text-xs text-text-muted">
                버전과 설치 방법은 아래에 있습니다.
              </span>
            </GuideArea>
            <GuideArea no={5} className={AREA_CLASS}>
              <GuideAreaLabel no={5} name="GuideTable" />
              <div className="grid grid-cols-[6rem_1fr] gap-x-3 gap-y-1.5 text-xs">
                <span className="text-text-subtle">기술</span>
                <span className="text-text-subtle">버전</span>
                <b className="text-text">React</b>
                <span>19</span>
                <b className="text-text">Vite</b>
                <span>8</span>
              </div>
            </GuideArea>
            <GuideArea no={7} className={AREA_CLASS}>
              <GuideAreaLabel no={7} name="GuideNote" />
              <span className="flex items-center gap-1.5 rounded-md bg-primary-soft px-2.5 py-1.5 text-xs text-primary-ink">
                <Icon name="info" size="xs" />
                .env.local은 로컬 환경 파일이 아닙니다.
              </span>
            </GuideArea>
          </GuideArea>

          <div className="flex flex-col gap-2 rounded-lg border border-border p-2.5">
            <MockTitle no="2">명령</MockTitle>
            <GuideArea no={4} className="flex rounded-md border px-2 py-1">
              <GuideAreaLabel no={4} name="GuideHeading" />
              <b className="ml-2 text-xs text-text">
                <span className="mr-1.5 text-primary">2.1</span>실행
              </b>
            </GuideArea>
            <GuideArea no={6} className={AREA_CLASS}>
              <GuideAreaLabel no={6} name="GuideCode" />
              <GuideMockCode>npm run dev</GuideMockCode>
            </GuideArea>
          </div>
        </div>
        <MockToc
          itemList={[
            ["1", "기술 구성"],
            ["2", "명령"],
            ["2.1", "실행"],
          ]}
        />
      </div>
    </GuideArea>
  );
}

/**
 * Badge 가이드 화면을 PC 배치로 작게 그린다. 오른쪽에 목차가 있다.
 */
export function GuideComponentScreenPC() {
  return (
    <GuideArea
      no={1}
      className="flex w-full max-w-225 flex-col gap-3 rounded-2xl border-2 p-4 shadow-layer"
    >
      <GuideAreaLabel no={1} name="GuideComponentPage" />
      <div className="flex gap-4">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex items-center gap-1">
            <b className="text-lg text-text">Badge</b>
            <Icon
              name="circle-question-mark"
              size="sm"
              className="text-text-subtle"
            />
          </div>
          <ComponentImportArea />
          <ComponentPropsArea />
          <ComponentExampleArea />
          <ComponentUsageArea />
        </div>
        <MockToc
          itemList={[
            ["1", "가져오기"],
            ["2", "Props"],
            ["2.1", "Badge"],
            ["3", "예제"],
            ["3.1", "색"],
            ["4", "이렇게 쓰세요"],
          ]}
        />
      </div>
    </GuideArea>
  );
}

/**
 * Badge 가이드 화면을 모바일 배치로 작게 그린다. 본문 위에 목차 줄이 있다.
 */
export function GuideComponentScreenMO() {
  return (
    <GuidePhone className="h-auto">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-border px-3">
        <Logo markOnly />
        <b className="text-sm text-text">Badge</b>
      </div>
      <GuideArea
        no={1}
        className="m-2 flex flex-col gap-2.5 rounded-xl border-2 p-2.5"
      >
        <GuideAreaLabel no={1} name="GuideComponentPage" />
        <div className="flex items-center gap-1">
          <b className="text-base text-text">Badge</b>
          <Icon
            name="circle-question-mark"
            size="sm"
            className="text-text-subtle"
          />
        </div>
        <GuideMockTocBar>1 가져오기</GuideMockTocBar>
        <ComponentImportArea />
        <ComponentPropsArea mobile />
        <ComponentExampleArea mobile />
        <ComponentUsageArea mobile />
      </GuideArea>
    </GuidePhone>
  );
}

/**
 * 날짜 유틸 가이드 화면을 PC 배치로 작게 그린다.
 */
export function GuideUtilScreenPC() {
  return (
    <GuideArea
      no={1}
      className="flex w-full max-w-225 flex-col gap-3 rounded-2xl border-2 p-4 shadow-layer"
    >
      <GuideAreaLabel no={1} name="GuideUtilPage" />
      <div className="flex gap-4">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex items-center gap-1">
            <b className="text-lg text-text">날짜 (dateUtil)</b>
            <Icon
              name="circle-question-mark"
              size="sm"
              className="text-text-subtle"
            />
          </div>

          <GuideArea no={2} className={AREA_CLASS}>
            <GuideAreaLabel no={2} name="가져오기 구역 (자동)" />
            <MockTitle no="1">가져오기</MockTitle>
            <GuideMockCode>
              <span className="text-code-keyword">import</span>{" "}
              {"{ addMonths, today, … }"}{" "}
              <span className="text-code-keyword">from</span>{" "}
              <span className="text-code-string">
                &quot;@/utils/dateUtil&quot;
              </span>
              ;
            </GuideMockCode>
          </GuideArea>

          <GuideArea no={3} className={AREA_CLASS}>
            <GuideAreaLabel no={3} name="GuideFunctionSection" />
            <MockTitle no="2">함수</MockTitle>
            <GuideArea no={4} className={AREA_CLASS}>
              <GuideAreaLabel no={4} name="GuideFunctionTable" />
              <b className="text-xs text-text">
                <span className="mr-1.5 text-primary">2.1</span>dateUtil
              </b>
              <div className="grid grid-cols-[5rem_1fr_6rem_1.3fr_4.5rem] gap-2 border-b border-border px-2.5 py-1.5 text-xs text-text-subtle">
                <span>함수</span>
                <span>파라미터</span>
                <span>반환</span>
                <span>설명</span>
                <span>예제</span>
              </div>
              <GuideArea
                no={5}
                className="flex flex-col gap-1.5 rounded-md border p-2.5"
              >
                <GuideAreaLabel no={5} name="GuideFunction" />
                <div className="grid grid-cols-[5rem_1fr_6rem_1.3fr_4.5rem] items-start gap-2 text-xs">
                  <span className="font-mono font-semibold text-primary-ink">
                    addMonths()
                  </span>
                  <GuideArea
                    no={6}
                    className="flex flex-col gap-1 rounded border p-1.5"
                  >
                    <GuideAreaLabel no={6} name="GuideParam" />
                    <span className="font-mono">value: string</span>
                    <span className="font-mono">monthCount: number</span>
                  </GuideArea>
                  <GuideArea
                    no={7}
                    className="flex flex-col gap-1 rounded border p-1.5"
                  >
                    <GuideAreaLabel no={7} name="GuideReturn" />
                    <span className="font-mono text-violet-ink">string</span>
                  </GuideArea>
                  <div className="flex flex-col gap-1">
                    <span className="text-text-muted">
                      날짜에 개월 수를 더합니다.
                    </span>
                    <GuideArea
                      no={8}
                      className="flex flex-col gap-1 rounded border p-1.5"
                    >
                      <GuideAreaLabel no={8} name="GuideSee" />
                      <span>
                        함께 보기{" "}
                        <span className="font-semibold text-primary">
                          addDays
                        </span>
                      </span>
                    </GuideArea>
                  </div>
                  <span className="font-semibold text-primary">
                    개월 수 더하기 ↓
                  </span>
                </div>
              </GuideArea>
            </GuideArea>
          </GuideArea>

          <GuideArea no={9} className={AREA_CLASS}>
            <GuideAreaLabel no={9} name="GuideExampleSection" />
            <MockTitle no="3">예제</MockTitle>
            <GuideArea no={10} className={AREA_CLASS}>
              <GuideAreaLabel no={10} name="GuideExample" />
              <div className="flex items-center justify-between gap-2">
                <b className="text-xs text-text">
                  <span className="mr-1.5 text-primary">3.1</span>개월 수 더하기
                </b>
                <span className="rounded-full border border-border px-2 text-xs text-text-muted">
                  addMonths
                </span>
              </div>
              <GuideArea no={11} className={AREA_CLASS}>
                <GuideAreaLabel no={11} name="GuideCase" />
                <div className="grid grid-cols-[1.4fr_1fr_1.4fr] gap-2 font-mono text-xs">
                  <span>addMonths(&quot;20260331&quot;, -1)</span>
                  <span>&quot;20260228&quot;</span>
                  <span className="font-sans text-text-muted">
                    그 달의 마지막 날
                  </span>
                </div>
              </GuideArea>
              <div className="rounded-md border border-border bg-surface-soft p-2.5 text-xs text-text">
                결과: 2026-02-28
              </div>
              <GuideMockCode>
                <span className="text-code-keyword">const</span> resultDt =
                addMonths(baseDt, monthCnt);
              </GuideMockCode>
            </GuideArea>
          </GuideArea>

          <GuideArea no={12} className={AREA_CLASS}>
            <GuideAreaLabel no={12} name="GuideUsageSection" />
            <MockTitle no="4">이렇게 쓰세요</MockTitle>
            <div className="grid grid-cols-2 gap-2">
              <GuideMockCode>addMonths(&quot;20260331&quot;, -1)</GuideMockCode>
              <GuideMockCode>날짜를 직접 계산</GuideMockCode>
            </div>
          </GuideArea>
        </div>
        <MockToc
          itemList={[
            ["1", "가져오기"],
            ["2", "함수"],
            ["2.1", "dateUtil"],
            ["3", "예제"],
            ["3.1", "개월 수 더하기"],
            ["4", "이렇게 쓰세요"],
          ]}
        />
      </div>
    </GuideArea>
  );
}
