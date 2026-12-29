/**
 * 가이드 화면의 틀(`GuidePage`), 구역(`GuideSection`), 제목 아래 설명(`GuideDescription`), 소제목(`GuideHeading`),
 * 제목 순번(`GuideTocNo`), 화면 안 바로가기(`GuideLink`)를 정의한다.
 *
 * 모든 가이드 화면은 `GuidePage`로 시작한다. 공통 컴포넌트·유틸 화면은 이 틀을 쓰는 `GuideComponentPage`·`GuideUtilPage`로 시작한다.
 * 구역과 소제목의 제목이 바로가기 대상 이름이 된다. 한 화면에 같은 제목이 둘이면 화면 위에 알린다.
 * 그린 뒤에 화면의 바로가기 대상을 모아, 다른 곳을 가리키는 가이드 컴포넌트(예제 칸, prop 버튼 등)가 대상이 있는지 확인하게 한다.
 *
 * 오른쪽 목차는 구역과 예제, props 표의 제목으로 자동으로 만든다. 바로가기는 주소(#)를 바꾸지 않고 화면 안에서 스크롤한다.
 * 넓은 화면에서 구역 제목은 스크롤해도 그 구역을 다 지날 때까지 위에 붙어 있다.
 * 목차는 접어서 본문을 넓게 볼 수 있다. 접으면 번호만 남고, 번호에 마우스를 올리면 제목을 툴팁으로 보여준다.
 * 오른쪽 목차를 둘 자리가 없는 좁은 화면(모바일 포함)은 본문 위에 붙는 목차 줄을 쓴다. 지금 보는 제목을 보여주고, 누르면 목차가 펼쳐진다.
 * 좁은 화면에서는 목차 줄이 지금 위치를 알려주므로 구역 제목은 붙이지 않는다.
 * 예제 카드의 실행 결과 안에 그린 틀과 구역(가이드 컴포넌트 화면의 예제)은 제목·목차·목차 줄을 위에 붙이지 않는다. 붙으면 바깥 화면의 제목을 가려, 목차와 다른 제목이 보인다.
 * 열린 메뉴 탭마다 화면이 따로 그려지므로, 위치는 문서 전체가 아니라 이 틀 안에서만 찾는다.
 * 예제 카드의 실행 결과 안에 그린 가이드 컴포넌트(가이드 컴포넌트 화면의 예제)는 이 화면의 목차와 바로가기 대상으로 모으지 않는다.
 */
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import * as Popover from "@radix-ui/react-popover";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { Tooltip } from "@/components/common/Tooltip";
import { PageHeader } from "@/components/layout/PageHeader";
import { GuideNote } from "@/features/guide/GuideTable";
import type { GuideKindType } from "@/features/guide/guideImportUtil";
import { pickFirstSlot } from "@/features/guide/guideSlotUtil";

/** 목차 항목 하나 */
export type GuideTocType = {
  /** 바로가기 대상 이름 */
  target: string;

  /** 목차에 보여줄 이름 */
  label: string;

  /** 단계. 1은 구역, 2는 예제·props 표 등 구역 안의 소제목 */
  level: number;

  /** 순번. 구역은 `1`, 구역 안의 소제목은 `1.1`. 목차와 본문 제목 앞에 붙음 */
  no: string;
};

/** 가이드 틀이 안쪽 컴포넌트에 넘기는 값 */
type GuidePageContextType = {
  /** 목차 항목 목록. 구역(1단계)과 구역 안의 소제목(2단계) */
  tocList: GuideTocType[];

  /**
   * 화면에 있는 바로가기 대상 이름 목록. 목차에 넣지 않는 대상(props 표의 행 등)도 들어감.
   *
   * 다른 곳을 가리키는 가이드 컴포넌트가 그 대상이 있는지 확인할 때 씀. 그리기 전에는 빈 배열
   */
  targetList: string[];

  /**
   * 예제를 가리키는 표의 행 목록. 예제 카드가 자기를 가리키는 행으로 가는 버튼(prop·함수 버튼)을 그릴 때 씀.
   *
   * 그리기 전에는 빈 배열
   */
  exampleLinkList: GuideExampleLinkType[];

  /** 화면의 종류. 공통 컴포넌트·유틸 화면이 아니면 `undefined` */
  kind?: GuideKindType;

  /** 화면이 보여주는 파일의 경로 목록. 공통 컴포넌트·유틸 화면이 아니면 빈 배열 */
  pathList: string[];

  /**
   * 바로가기 대상으로 스크롤한다.
   *
   * @param target 바로가기 대상 이름
   */
  scrollToTarget: (target: string) => void;
};

/** 예제를 가리키는 표의 행 하나 */
export type GuideExampleLinkType = {
  /** 가리키는 예제의 파일 이름 */
  example: string;

  /** 행의 바로가기 대상 이름 */
  target: string;

  /** 버튼에 보여줄 이름 (prop 이름, 함수 이름) */
  label: string;
};

/** `GuidePage`의 props */
type GuidePageProps = {
  /** 화면의 종류. `GuideComponentPage`·`GuideUtilPage`가 넘김 */
  kind?: GuideKindType;

  /** 화면이 보여주는 파일의 경로 목록. `GuideComponentPage`·`GuideUtilPage`가 넘김 */
  pathList?: string[];

  /** 구역들 */
  children: ReactNode;
};

/** `GuideSection`의 props */
type GuideSectionProps = {
  /** 제목. 목차에 보이고 바로가기 대상 이름이 됨 */
  title: string;

  /** 설명(`GuideDescription`, 첫 번째 자식)과 내용 */
  children: ReactNode;
};

/** `GuideDescription`의 props */
type GuideDescriptionProps = {
  /** 설명 */
  children: ReactNode;
};

/** `GuideHeading`의 props */
type GuideHeadingProps = {
  /** 소제목. 목차에 보이고 바로가기 대상 이름이 됨 */
  children: string;
};

/** `GuideTitle`의 props */
type GuideTitleProps = {
  /** 바로가기 대상 이름 */
  target: string;

  /** 목차의 단계. 1은 구역, 2는 구역 안의 소제목 */
  level: 1 | 2;

  /** 제목 글자. 목차에도 이 이름이 보임 */
  title: string;

  /** 제목 요소에 더할 클래스 */
  className: string;

  /** 제목 글자 뒤에 붙일 것 (예: 고정폭 글자의 이름) */
  children?: ReactNode;
};

/** `GuideTocNo`의 props */
type GuideTocNoProps = {
  /** 순번을 보여줄 제목의 바로가기 대상 이름 */
  target: string;
};

/** `GuideLink`의 props */
type GuideLinkProps = {
  /** 옮겨 갈 바로가기 대상 이름 */
  target: string;

  /** 모양. `chip`은 둥근 꼬리표, `text`는 글자 링크. 기본 `text` */
  variant?: "chip" | "text";

  /** 링크 글자 */
  children: ReactNode;
};

/** 바로가기 대상을 표시하는 속성 이름. 값은 대상 이름 */
export const GUIDE_TARGET_ATTR = "data-guide-target";

/** 목차에 넣을 대상의 단계를 표시하는 속성 이름 */
export const GUIDE_TOC_LEVEL_ATTR = "data-guide-toc-level";

/** 목차에 보여줄 이름을 표시하는 속성 이름 */
export const GUIDE_TOC_LABEL_ATTR = "data-guide-toc-label";

/** 표의 행이 가리키는 예제의 파일 이름을 표시하는 속성 이름. 여럿이면 공백으로 나눔 */
export const GUIDE_EXAMPLE_ATTR = "data-guide-example";

/** 예제 카드의 버튼에 보여줄 행의 이름(prop 이름, 함수 이름)을 표시하는 속성 이름 */
export const GUIDE_LINK_LABEL_ATTR = "data-guide-link-label";

/** 예제 카드의 실행 결과를 표시하는 속성 이름. 이 안의 제목과 바로가기 대상은 화면의 목차로 모으지 않음 */
export const GUIDE_PREVIEW_ATTR = "data-guide-preview";

/** 제목이 멈추는 자리를 지났다고 볼 여유(px). 소수점 px로 멈춰도 그 제목이 현재 위치가 되게 함 */
const TARGET_TOP_TOLERANCE = 8;

/** 페이지 끝에 닿았다고 볼 여유(px). 화면 배율에 따라 끝까지 내려도 1px 안쪽에서 멈추는 경우가 있음 */
const PAGE_END_TOLERANCE = 2;

/** 바로가기 이동이 끝났다고 볼, 마지막 스크롤 이벤트 뒤의 시간(ms) */
const TARGET_SCROLL_END_DELAY = 150;

/** 목차를 접었는지 저장하는 localStorage 키. 다른 가이드 화면과 새로고침에도 유지 */
const TOC_COLLAPSED_KEY = "aws.guideTocCollapsed";

/** 제목 아래 설명의 클래스. 구역과 표가 함께 씀 */
export const DESCRIPTION_CLASS = "text-sm leading-relaxed text-text-muted";

/** 구역 안 소제목(목차 2단계)의 클래스. 소제목, props 표·함수 표의 제목이 함께 씀 */
export const HEADING_CLASS =
  "scroll-mt-32 rounded-lg text-base font-bold text-text lg:scroll-mt-48";

/** 링크 모양별 클래스 */
const LINK_VARIANT_CLASS: Record<
  NonNullable<GuideLinkProps["variant"]>,
  string
> = {
  chip: "inline-flex h-7 items-center rounded-full border border-border bg-surface px-3 text-xs font-semibold text-text-muted hover:border-primary hover:text-primary",
  text: "font-semibold text-primary hover:underline",
};

/**
 * 목차에 넣을 제목 요소들로 목차 항목 목록을 만든다. 순번은 구역은 `1`, 구역 안의 소제목은 `1.1`처럼 매긴다.
 *
 * @param elementList 목차에 넣을 제목 요소 목록. 화면에 놓인 순서
 * @returns 목차 항목 목록
 * - `target`: 바로가기 대상 이름
 * - `label`: 목차에 보여줄 이름
 * - `level`: 단계
 * - `no`: 순번
 */
function buildTocList(elementList: HTMLElement[]) {
  const tocList: GuideTocType[] = [];
  let sectionNo = 0;
  let subNo = 0;

  for (const element of elementList) {
    const level = Number(element.getAttribute(GUIDE_TOC_LEVEL_ATTR));
    let no = "";

    // 구역이 바뀌면 소제목 순번을 처음부터 다시 매김
    if (level === 1) {
      sectionNo += 1;
      subNo = 0;
      no = String(sectionNo);
    } else {
      subNo += 1;
      no = `${sectionNo}.${subNo}`;
    }

    tocList.push({
      target: element.getAttribute(GUIDE_TARGET_ATTR) ?? "",
      label: element.getAttribute(GUIDE_TOC_LABEL_ATTR) ?? "",
      level,
      no,
    });
  }

  return tocList;
}

/**
 * 예제를 가리키는 표의 행 요소들로 예제 바로가기 목록을 만든다.
 *
 * @param elementList 예제를 가리키는 행 요소 목록 (`GUIDE_EXAMPLE_ATTR`가 있는 요소)
 * @returns 예제 바로가기 목록. 행이 예제 여러 개를 가리키면 예제마다 하나
 */
function buildExampleLinkList(elementList: HTMLElement[]) {
  return elementList.flatMap((element) => {
    const target = element.getAttribute(GUIDE_TARGET_ATTR) ?? "";
    const label = element.getAttribute(GUIDE_LINK_LABEL_ATTR) ?? "";
    const exampleText = element.getAttribute(GUIDE_EXAMPLE_ATTR) ?? "";

    return exampleText
      .split(" ")
      .filter((example) => example !== "")
      .map((example) => ({ example, target, label }));
  });
}

/**
 * 틀 안에서 속성으로 요소를 찾는다. 예제 카드의 실행 결과 안에 있는 요소는 뺀다.
 *
 * 실행 결과 안에 다른 틀(`GuidePage`)이 있으면 그 틀은 자기 안의 요소를 그대로 찾는다.
 * 요소를 감싼 실행 결과가 이 틀 안에 있을 때만 빼기 때문이다.
 *
 * @param container 틀의 요소
 * @param attr 찾을 속성 이름
 * @returns 찾은 요소 목록. 화면에 놓인 순서
 */
function findOwnElementList(container: HTMLElement, attr: string) {
  return [...container.querySelectorAll<HTMLElement>(`[${attr}]`)].filter(
    (element) => {
      const preview = element.closest(`[${GUIDE_PREVIEW_ATTR}]`);

      // 실행 결과 밖이거나, 실행 결과가 이 틀 밖(이 틀을 감싼 쪽)에 있으면 이 틀의 요소
      return !preview || !container.contains(preview);
    },
  );
}

/**
 * 한 화면에 두 번 이상 나온 바로가기 대상 이름을 찾는다.
 *
 * @param targetList 바로가기 대상 이름 목록
 * @returns 겹치는 이름 목록
 */
function findDuplicateTargetList(targetList: string[]) {
  const duplicateList = targetList.filter(
    (target, i) => targetList.indexOf(target) !== i,
  );

  return [...new Set(duplicateList)];
}

const GuidePageContext = createContext<GuidePageContextType>({
  tocList: [],
  targetList: [],
  exampleLinkList: [],
  pathList: [],
  scrollToTarget() {},
});

/** 예제 카드의 실행 결과 안인지 여부. 예제 카드가 실행 결과를 감싸 `true`로 넘김 */
// 예제 카드가 실행 결과를 감쌀 때 써야 해서 내보냄
// oxlint-disable-next-line react/only-export-components
export const GuidePreviewContext = createContext(false);

/**
 * 가이드 틀이 넘기는 값을 읽는다.
 *
 * @returns 가이드 틀이 넘기는 값
 * - `tocList`: 목차 항목 목록
 * - `targetList`: 화면에 있는 바로가기 대상 이름 목록
 * - `exampleLinkList`: 예제를 가리키는 표의 행 목록
 * - `kind`: 화면의 종류
 * - `pathList`: 화면이 보여주는 파일의 경로 목록
 * - `scrollToTarget`: 바로가기 대상으로 스크롤하는 함수
 */
// 틀과 함께 써야 의미가 있는 훅이라 같은 파일에 둠
// oxlint-disable-next-line react/only-export-components
export function useGuidePage() {
  return useContext(GuidePageContext);
}

/**
 * 예제 카드의 실행 결과 안에 그려졌는지 읽는다.
 *
 * 실행 결과 안의 바로가기 대상은 화면의 대상 목록에 모으지 않으므로, 대상이 있는지 확인하는 가이드 컴포넌트가 확인을 건너뛸 때 쓴다.
 *
 * @returns 실행 결과 안이면 `true`
 */
// 틀과 함께 써야 의미가 있는 훅이라 같은 파일에 둠
// oxlint-disable-next-line react/only-export-components
export function useGuidePreview() {
  return useContext(GuidePreviewContext);
}

/**
 * 화면 머리, 본문, 오른쪽 목차로 가이드 화면을 그린다. 모든 가이드 화면의 맨 바깥에 둔다.
 *
 * @param props 틀 속성
 * @param props.kind 화면의 종류
 * @param props.pathList 화면이 보여주는 파일의 경로 목록
 * @param props.children 구역들
 *
 * @example
 * <GuidePage>
 *   <GuideSection title="코드 규칙">...</GuideSection>
 * </GuidePage>
 */
export function GuidePage({ kind, pathList = [], children }: GuidePageProps) {
  const isPreview = useGuidePreview();
  const containerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [tocList, setTocList] = useState<GuideTocType[]>([]);
  const [targetList, setTargetList] = useState<string[]>([]);
  const [exampleLinkList, setExampleLinkList] = useState<
    GuideExampleLinkType[]
  >([]);
  const [currentTarget, setCurrentTarget] = useState("");
  const [isTocCollapsed, setIsTocCollapsed] = useState(
    () => localStorage.getItem(TOC_COLLAPSED_KEY) === "Y",
  );

  const [isTocBarOpen, setIsTocBarOpen] = useState(false);

  /** 목차 줄에서 고른 바로가기 대상. 펼친 목차가 닫힌 뒤에 스크롤함 */
  const barTargetRef = useRef("");

  /** 바로가기로 옮겨 가는 중인지 여부. 이동 중에는 스크롤 위치로 현재 항목을 바꾸지 않음 */
  const isTargetScrollingRef = useRef(false);

  /** 바로가기 이동이 끝났는지 볼 타이머 */
  const targetScrollTimerRef = useRef(0);

  // 그린 뒤에 목차에 넣을 제목을 모아 목차를 만들고, 보이는 위치를 따라 현재 항목을 표시
  useEffect(() => {
    const container = containerRef.current;

    // 그리기 전에는 찾을 곳이 없음
    if (!container) return;

    const elementList = findOwnElementList(container, GUIDE_TOC_LEVEL_ATTR);
    setTocList(buildTocList(elementList));
    setTargetList(
      findOwnElementList(container, GUIDE_TARGET_ATTR).map(
        (element) => element.getAttribute(GUIDE_TARGET_ATTR) ?? "",
      ),
    );
    setExampleLinkList(
      buildExampleLinkList(findOwnElementList(container, GUIDE_EXAMPLE_ATTR)),
    );

    /**
     * 스크롤 위치로 현재 목차 항목을 정한다.
     *
     * 바로가기로 옮겨 갔을 때 제목이 멈추는 자리(`scroll-margin-top`)를 지난 마지막 제목이 현재 위치다.
     * 페이지 끝에서는 뒤쪽 제목이 그 자리까지 올라오지 못하므로 마지막 제목을 현재 위치로 본다.
     */
    function selectCurrentTarget() {
      // 바로가기로 옮겨 가는 중에는 누른 항목을 그대로 두고, 스크롤이 멈출 때까지 기다림
      if (isTargetScrollingRef.current) {
        restartTargetScrollTimer();
        return;
      }

      // 다른 메뉴 탭에 있어 숨겨진 화면은 위치를 잴 수 없음
      if (!container || container.getClientRects().length === 0) return;

      // 탭 안에 숨겨진 제목은 위치를 잴 수 없으므로 뺌
      const visibleElementList = elementList.filter(
        (element) => element.getClientRects().length > 0,
      );

      // 보이는 제목이 없으면 앞의 현재 위치를 그대로 둠
      if (visibleElementList.length === 0) return;

      const scrollBottom = window.scrollY + window.innerHeight;
      const isPageEnd =
        scrollBottom >=
        document.documentElement.scrollHeight - PAGE_END_TOLERANCE;
      let currentElement = visibleElementList[0];

      // 페이지 끝이면 마지막 제목, 아니면 멈추는 자리를 지난 마지막 제목
      if (isPageEnd) {
        currentElement = visibleElementList[visibleElementList.length - 1];
      } else {
        for (const element of visibleElementList) {
          const top = element.getBoundingClientRect().top;
          const scrollMarginTop = parseFloat(
            getComputedStyle(element).scrollMarginTop,
          );
          const isPassed = top <= scrollMarginTop + TARGET_TOP_TOLERANCE;

          // 제목은 위에서부터 순서대로 있으므로 아직 지나지 않은 제목에서 멈춤
          if (!isPassed) break;

          currentElement = element;
        }
      }

      setCurrentTarget(currentElement.getAttribute(GUIDE_TARGET_ATTR) ?? "");
    }

    selectCurrentTarget();
    window.addEventListener("scroll", selectCurrentTarget, { passive: true });
    window.addEventListener("resize", selectCurrentTarget);

    return () => {
      window.removeEventListener("scroll", selectCurrentTarget);
      window.removeEventListener("resize", selectCurrentTarget);
      window.clearTimeout(targetScrollTimerRef.current);
    };
  }, []);

  // 현재 항목이 목차의 스크롤 범위 밖에 있으면 보이도록 목차만 스크롤. 목차를 다시 펼쳤을 때도 맞춤
  useEffect(() => {
    const nav = navRef.current;
    const currentButton = nav?.querySelector<HTMLElement>(
      '[aria-current="location"]',
    );

    // 목차를 그리기 전이거나 현재 항목이 없으면 맞출 것이 없음
    if (!nav || !currentButton) return;

    // 페이지까지 스크롤되지 않도록 scrollIntoView 대신 목차의 scrollTop만 바꿈
    const navRect = nav.getBoundingClientRect();
    const buttonRect = currentButton.getBoundingClientRect();
    const isAbove = buttonRect.top < navRect.top;
    const isBelow = buttonRect.bottom > navRect.bottom;

    // 위로 벗어나면 위쪽에, 아래로 벗어나면 아래쪽에 맞춤
    if (isAbove) {
      nav.scrollTop -= navRect.top - buttonRect.top;
    } else if (isBelow) {
      nav.scrollTop += buttonRect.bottom - navRect.bottom;
    }
  }, [currentTarget, isTocCollapsed]);

  /**
   * 목차를 접거나 펼친다. 접은 상태는 저장해 다른 가이드 화면에서도 유지한다.
   */
  function handleClickCollapse() {
    const nextCollapsed = !isTocCollapsed;

    setIsTocCollapsed(nextCollapsed);
    localStorage.setItem(TOC_COLLAPSED_KEY, nextCollapsed ? "Y" : "N");
  }

  /**
   * 바로가기 이동이 끝났는지 볼 타이머를 다시 건다.
   *
   * 스크롤 이벤트가 정해진 시간 동안 오지 않으면 이동이 끝난 것으로 보고, 다시 스크롤 위치로 현재 항목을 정하게 한다.
   */
  function restartTargetScrollTimer() {
    window.clearTimeout(targetScrollTimerRef.current);
    targetScrollTimerRef.current = window.setTimeout(() => {
      isTargetScrollingRef.current = false;
    }, TARGET_SCROLL_END_DELAY);
  }

  /**
   * 바로가기 대상으로 스크롤하고 잠깐 강조한다.
   *
   * @param target 바로가기 대상 이름
   */
  function scrollToTarget(target: string) {
    // 대상 이름은 제목이라 따옴표 같은 글자가 들어갈 수 있음
    const element = containerRef.current?.querySelector<HTMLElement>(
      `[${GUIDE_TARGET_ATTR}="${CSS.escape(target)}"]`,
    );

    // 없는 대상이면 움직이지 않음
    if (!element) return;

    // 페이지 끝 근처의 대상은 맨 위까지 올라오지 못해 스크롤 위치로는 다른 항목이 잡히므로, 누른 항목을 바로 표시함
    setCurrentTarget(target);
    isTargetScrollingRef.current = true;

    // 붙어 있는(sticky) 구역 제목은 지금 위치가 구역의 처음이 아니므로, 제목을 품은 구역으로 스크롤
    const isSticky = getComputedStyle(element).position === "sticky";
    const scrollElement = isSticky
      ? (element.parentElement ?? element)
      : element;
    scrollElement.scrollIntoView({ behavior: "smooth", block: "start" });

    // 스크롤할 필요가 없어 스크롤 이벤트가 오지 않아도 풀리도록 여기서도 타이머를 검
    restartTargetScrollTimer();

    // 옮겨 간 곳을 잠깐 강조. 같은 곳을 다시 눌러도 다시 보이도록 효과를 지웠다 붙임
    element.classList.remove("animate-flash");
    requestAnimationFrame(() => element.classList.add("animate-flash"));
  }

  /**
   * 목차 줄에서 항목을 누르면 펼친 목차를 닫는다. 스크롤은 목차가 닫힌 뒤에 한다.
   *
   * @param target 바로가기 대상 이름
   */
  function handleClickBarToc(target: string) {
    barTargetRef.current = target;
    setIsTocBarOpen(false);
  }

  /**
   * 목차 줄의 목차가 닫힌 뒤, 고른 항목이 있으면 그곳으로 스크롤한다.
   *
   * 닫힐 때 Radix가 목차 줄로 포커스를 돌려주는데, 포커스가 옮겨 가면 브라우저가 부드러운 스크롤을 멈춰 중간에 서 버린다.
   * 그래서 항목을 골랐을 때는 포커스를 돌려주지 않고, 닫힌 뒤에 스크롤을 시작한다.
   *
   * @param event 닫힐 때의 포커스 이벤트
   */
  function handleCloseAutoFocusBar(event: Event) {
    const target = barTargetRef.current;

    // 항목을 고르지 않고 닫았으면 Radix가 목차 줄로 포커스를 돌려주게 둠
    if (!target) return;

    event.preventDefault();
    barTargetRef.current = "";
    scrollToTarget(target);
  }

  /**
   * 목차 줄의 목차가 펼쳐지면 지금 보는 항목이 보이게 목차를 스크롤한다.
   *
   * @param event 열릴 때의 포커스 이벤트
   */
  function handleOpenAutoFocusBar(event: Event) {
    // 첫 항목으로 포커스가 가면 목차가 맨 위로 스크롤되므로 막음
    event.preventDefault();

    const content = event.currentTarget;

    // 펼친 목차 요소가 아니면 찾을 곳이 없음
    if (!(content instanceof HTMLElement)) return;

    content
      .querySelector('[aria-current="location"]')
      ?.scrollIntoView({ block: "center" });
  }

  /**
   * 제목을 보여주는 목차 항목을 그린다. 펼친 오른쪽 목차와 목차 줄이 함께 쓴다.
   *
   * @param toc 목차 항목
   * @param onClick 항목을 누를 때
   * @returns 목차 항목 버튼
   */
  function renderTocItem(toc: GuideTocType, onClick: () => void) {
    const isCurrent = toc.target === currentTarget;
    const stateClass = isCurrent
      ? "border-primary font-semibold text-primary"
      : "border-transparent text-text-muted hover:text-text";

    return (
      <button
        key={toc.target}
        type="button"
        onClick={onClick}
        aria-current={isCurrent ? "location" : undefined}
        className={`-ml-px flex gap-1.5 border-l-2 py-1 text-left text-sm ${toc.level === 2 ? "pl-7" : "pl-4"} ${stateClass}`}
      >
        <span className="shrink-0 tabular-nums">{toc.no}</span>
        <span className="min-w-0">{toc.label}</span>
      </button>
    );
  }

  /** 지금 보는 목차 항목. 목차 줄에 보여줌 */
  const currentToc =
    tocList.find((toc) => toc.target === currentTarget) ?? tocList[0];

  /** 한 화면에 두 번 이상 나온 바로가기 대상 이름. 바로가기가 앞의 것으로만 가므로 알림 */
  const duplicateTargetList = findDuplicateTargetList(targetList);

  return (
    <GuidePageContext.Provider
      value={{
        tocList,
        targetList,
        exampleLinkList,
        kind,
        pathList,
        scrollToTarget,
      }}
    >
      {/* 첫 구역 제목에 위쪽 여백(12px)이 있어, 머리말과 내용 사이가 업무 화면(Page)과 비슷하게 보이도록 간격을 좁게 둠 */}
      <section className="flex flex-col gap-1">
        <PageHeader />

        {duplicateTargetList.length > 0 && (
          <GuideNote type="error">
            같은 제목이 두 번 이상 있습니다.{" "}
            <code>{duplicateTargetList.join(", ")}</code>의 제목을 다르게
            합니다.
          </GuideNote>
        )}

        <div className="flex items-start gap-10">
          <div className="min-w-0 flex-1">
            {/* 오른쪽 목차가 없는 좁은 화면의 목차 줄. Header·메뉴 탭 바로 아래에 붙고, 누르면 목차가 줄 아래에 펼쳐짐 */}
            <Popover.Root open={isTocBarOpen} onOpenChange={setIsTocBarOpen}>
              {/* 예제 결과 안에 그린 틀은 바깥 화면 위에 붙지 않게 하고 쌓임 순서(z)도 주지 않음. 바깥 화면의 제목·목차를 가리지 않게 하기 위해서 */}
              <div
                className={`bg-bg py-2 xl:hidden ${isPreview ? "" : "sticky top-15 z-5 lg:top-31"}`}
              >
                <Popover.Trigger asChild>
                  <button
                    type="button"
                    className="group flex h-11 w-full items-center gap-2 rounded-xl border border-border bg-surface px-3.5 text-sm shadow-surface"
                  >
                    <span className="shrink-0 text-xs font-bold text-text-subtle">
                      목차
                    </span>
                    <span className="min-w-0 flex-1 truncate text-left font-semibold text-text">
                      {currentToc && `${currentToc.no} ${currentToc.label}`}
                    </span>
                    <Icon
                      name="chevron-down"
                      size="sm"
                      className="shrink-0 text-text-muted group-aria-expanded:rotate-180"
                    />
                  </button>
                </Popover.Trigger>
              </div>

              <Popover.Portal>
                <Popover.Content
                  align="start"
                  sideOffset={4}
                  aria-label="이 화면의 목차"
                  // 목차 줄과 같은 너비. 길면 목차 안에서 스크롤함
                  className="z-40 max-h-[45dvh] w-(--radix-popover-trigger-width) animate-fade-in overflow-y-auto overscroll-contain rounded-xl border border-border bg-surface px-3 py-2 shadow-layer outline-none"
                  onOpenAutoFocus={handleOpenAutoFocusBar}
                  onCloseAutoFocus={handleCloseAutoFocusBar}
                >
                  <div className="flex flex-col gap-0.5 border-l border-border py-1">
                    {tocList.map((toc) =>
                      renderTocItem(toc, () => handleClickBarToc(toc.target)),
                    )}
                  </div>
                </Popover.Content>
              </Popover.Portal>
            </Popover.Root>

            {/* 설명 글 안의 <code>는 연한 바탕의 고정폭 글자로 보여줌 */}
            <div
              ref={containerRef}
              className="flex flex-col gap-14 [&_code]:rounded [&_code]:bg-surface-strong [&_code]:px-1 [&_code]:font-mono [&_code]:text-xs"
            >
              {children}
            </div>
          </div>

          {/* 오른쪽 목차. 좁은 화면에서는 숨기고 본문 위의 목차 줄을 씀. 화면보다 길면 목차 안에서 스크롤함. 접으면 번호만 남은 좁은 띠가 됨 예제 결과 안에 그린 틀의 목차는 붙이지 않음 */}
          <nav
            ref={navRef}
            aria-label="이 화면의 목차"
            className={`hidden max-h-[calc(100dvh-10rem)] shrink-0 overflow-y-auto overscroll-contain xl:block ${isPreview ? "" : "sticky top-34"} ${isTocCollapsed ? "w-12" : "w-48"}`}
          >
            {/* 세로선은 안쪽에 그림. 목차에 스크롤이 생기면 가로도 잘려서, 세로선 위에 겹친 현재 항목 표시가 잘리기 때문 */}
            <div className="flex flex-col gap-0.5 border-l border-border py-1">
              <div
                className={`mb-2 flex items-center ${isTocCollapsed ? "justify-center" : "justify-between pl-4"}`}
              >
                {/* 접으면 제목을 숨기고 펼치기 버튼만 둠 */}
                {!isTocCollapsed && (
                  <span className="text-xs font-bold text-text-subtle">
                    이 화면의 목차
                  </span>
                )}

                <Button
                  variant="line"
                  size="xs"
                  icon={
                    isTocCollapsed ? "panel-right-open" : "panel-right-close"
                  }
                  aria-label={isTocCollapsed ? "목차 펼치기" : "목차 접기"}
                  title={isTocCollapsed ? "목차 펼치기" : "목차 접기"}
                  aria-expanded={!isTocCollapsed}
                  onClick={handleClickCollapse}
                />
              </div>
              {tocList.map((toc) => {
                const isCurrent = toc.target === currentTarget;
                const stateClass = isCurrent
                  ? "border-primary font-semibold text-primary"
                  : "border-transparent text-text-muted hover:text-text";

                // 펼치면 제목을, 접으면 번호만 보여주고 제목은 툴팁으로 보여줌
                if (!isTocCollapsed) {
                  return renderTocItem(toc, () => scrollToTarget(toc.target));
                }

                return (
                  <Tooltip
                    key={toc.target}
                    content={toc.label}
                    position="left"
                    align="center"
                  >
                    <button
                      type="button"
                      onClick={() => scrollToTarget(toc.target)}
                      aria-current={isCurrent ? "location" : undefined}
                      aria-label={toc.label}
                      className={`-ml-px border-l-2 py-1 pl-3 text-left tabular-nums ${toc.level === 2 ? "text-xs" : "text-sm"} ${stateClass}`}
                    >
                      {toc.no}
                    </button>
                  </Tooltip>
                );
              })}
            </div>
          </nav>
        </div>
      </section>
    </GuidePageContext.Provider>
  );
}

/**
 * 제목과 설명이 있는 가이드의 구역을 그린다. 제목은 목차의 1단계 항목이자 바로가기 대상 이름이 된다.
 *
 * 첫 번째 자식이 `GuideDescription`이면 제목 아래 설명으로 그린다.
 *
 * @param props 구역 속성
 * @param props.title 제목
 * @param props.children 설명과 내용
 *
 * @example
 * <GuideSection title="기술 구성">
 *   <GuideDescription>버전과 설치 방법은 개발 환경에 있습니다.</GuideDescription>
 *   ...
 * </GuideSection>
 */
export function GuideSection({ title, children }: GuideSectionProps) {
  const isPreview = useGuidePreview();
  const { slot: description, restList } = pickFirstSlot(
    children,
    GuideDescription,
  );

  return (
    // 바로가기로 오면 구역의 처음이 좁은 화면은 목차 줄 아래에, 넓은 화면은 제목이 붙는 자리(Header·메뉴 탭 바로 아래)에 오게 함
    <section className="flex scroll-mt-30 flex-col lg:scroll-mt-46 xl:scroll-mt-31">
      {/* 넓은 화면에서 제목은 구역을 다 지날 때까지 Header·메뉴 탭 바로 아래에 붙어 있음. 뒤 내용이 비치지 않게 바탕을 칠함. 좁은 화면은 목차 줄이 그 자리에 붙으므로 붙이지 않음. 예제 결과 안의 구역은 붙이지 않고 쌓임 순서(z)도 주지 않음. 같은 z면 문서에서 뒤에 있는 예제 안의 제목이 위에 붙은 바깥 제목 위로 그려지기 때문 */}
      <GuideTitle
        target={title}
        level={1}
        title={title}
        className={`scroll-mt-30 bg-bg py-3 text-xl font-bold text-text lg:scroll-mt-46 xl:scroll-mt-31 ${isPreview ? "" : "z-5 xl:sticky xl:top-31"}`}
      />

      {description && (
        <div className={DESCRIPTION_CLASS}>{description.children}</div>
      )}

      <div className="mt-4 flex flex-col gap-4">{restList}</div>
    </section>
  );
}

/**
 * 제목 아래 설명을 둔다. 제목이 있는 가이드 컴포넌트(화면 틀, 구역, 표)의 첫 번째 자식으로 두면 그 컴포넌트가 제목 아래에 그린다.
 *
 * 첫 번째 자식이 아닌 곳에 두면 그 자리에 고칠 곳을 알린다.
 *
 * @param props 설명 속성
 * @param props.children 설명
 *
 * @example
 * <GuideSection title="기술 구성">
 *   <GuideDescription>버전과 설치 방법은 개발 환경에 있습니다.</GuideDescription>
 * </GuideSection>
 */
export function GuideDescription({ children }: GuideDescriptionProps) {
  return (
    <GuideNote type="error">
      <code>GuideDescription</code>은 제목이 있는 가이드 컴포넌트의 첫 번째
      자식으로 둡니다. ({children})
    </GuideNote>
  );
}

/**
 * 구역 안의 소제목을 그린다. 목차의 2단계 항목이자 바로가기 대상 이름이 된다.
 *
 * @param props 소제목 속성
 * @param props.children 소제목
 *
 * @example
 * <GuideHeading>환경</GuideHeading>
 */
export function GuideHeading({ children }: GuideHeadingProps) {
  return (
    <GuideTitle
      target={children}
      level={2}
      title={children}
      className={HEADING_CLASS}
    />
  );
}

/**
 * 목차에 넣는 제목을 그린다. 제목 앞에 목차와 같은 순번을 붙인다. 구역, 소제목, 표 제목 등 가이드 컴포넌트가 쓴다.
 *
 * @param props 제목 속성
 * @param props.target 바로가기 대상 이름
 * @param props.level 목차의 단계
 * @param props.title 제목 글자
 * @param props.className 제목 요소에 더할 클래스
 * @param props.children 제목 글자 뒤에 붙일 것
 */
export function GuideTitle({
  target,
  level,
  title,
  className,
  children,
}: GuideTitleProps) {
  const targetProps = {
    [GUIDE_TARGET_ATTR]: target,
    [GUIDE_TOC_LEVEL_ATTR]: level,
    [GUIDE_TOC_LABEL_ATTR]: title,
  };
  const Tag = level === 1 ? "h2" : "h3";

  return (
    <Tag {...targetProps} className={className}>
      <GuideTocNo target={target} />
      {title}
      {children}
    </Tag>
  );
}

/**
 * 본문 제목 앞에 목차와 같은 순번을 그린다. 목차에 넣는 제목(목차 단계 속성을 단 요소)의 제목 글자 앞에 둔다.
 *
 * @param props 순번 속성
 * @param props.target 순번을 보여줄 제목의 바로가기 대상 이름
 *
 * @example
 * <h3 {...targetProps}>
 *   <GuideTocNo target="env" />
 *   환경
 * </h3>
 */
export function GuideTocNo({ target }: GuideTocNoProps) {
  const { tocList } = useGuidePage();
  const toc = tocList.find((tocItem) => tocItem.target === target);

  // 목차를 만들기 전(첫 그리기)에는 순번이 없음
  if (!toc) return null;

  return <span className="mr-2 text-primary tabular-nums">{toc.no}</span>;
}

/**
 * 같은 화면의 바로가기 대상으로 옮겨 가는 링크를 그린다.
 *
 * @param props 링크 속성
 * @param props.target 옮겨 갈 바로가기 대상 이름
 * @param props.variant 모양
 * @param props.children 링크 글자
 *
 * @example
 * <GuideLink target="prop-variant">variant</GuideLink>
 */
export function GuideLink({
  target,
  variant = "text",
  children,
}: GuideLinkProps) {
  const { scrollToTarget } = useGuidePage();

  return (
    <button
      type="button"
      onClick={() => scrollToTarget(target)}
      className={LINK_VARIANT_CLASS[variant]}
    >
      {children}
    </button>
  );
}
