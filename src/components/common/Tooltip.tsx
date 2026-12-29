/**
 * 공통 툴팁(`Tooltip`)을 정의한다.
 *
 * 설명을 붙일 요소 하나(대상 요소)를 children으로 감싸면, 마우스를 올리거나 키보드로 포커스할 때 설명을 띄운다.
 * 위치 계산(화면 밖이면 반대쪽으로 뒤집기, 스크롤 따라가기)은 `@floating-ui/react`가 한다.
 */
import { cloneElement, useRef, useState } from "react";
import type {
  CSSProperties,
  HTMLAttributes,
  PointerEvent,
  ReactElement,
  ReactNode,
  Ref,
} from "react";
import {
  FloatingFocusManager,
  FloatingPortal,
  autoUpdate,
  flip,
  offset,
  shift,
  size,
  useClick,
  useClientPoint,
  useDismiss,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
  useMergeRefs,
  useRole,
  useTransitionStatus,
} from "@floating-ui/react";
import type { OpenChangeReason, Placement } from "@floating-ui/react";
import { Icon } from "@/components/common/Icon";

/**
 * 툴팁을 여는 방식.
 *
 * - `hover`: 마우스를 올리거나 키보드로 포커스할 때
 * - `click`: 대상 요소를 누를 때. 다시 누르거나 바깥을 누르면 닫힘
 * - `focus`: 대상 요소에 포커스가 있는 동안 (입력칸 안내)
 */
export type TooltipTriggerType = "hover" | "click" | "focus";

/**
 * 툴팁 모양.
 *
 * - `basic`: 버튼 설명처럼 짧은 한두 줄
 * - `help`: 입력 항목의 도움말처럼 읽을 거리가 있는 설명. 한 줄이 길어지지 않게 최대 너비가 좁음
 *
 * 지금은 두 모양의 색과 크기가 같고 최대 너비만 다름
 */
export type TooltipVariantType = "basic" | "help";

/** 툴팁이 나타나는 쪽. `move`는 마우스를 따라감 */
export type TooltipPositionType = "top" | "bottom" | "left" | "right" | "move";

/** 대상 요소에 대해 툴팁을, 또는 툴팁에서 꼭지를 맞추는 쪽 */
export type TooltipAlignType = "left" | "center" | "right";

/** 툴팁이 감싸는 대상 요소의 props. 툴팁이 이벤트와 ref를 붙임 */
type TooltipChildProps = HTMLAttributes<HTMLElement> & {
  /** 대상 요소의 ref. 툴팁의 ref와 합쳐 붙임 */
  ref?: Ref<HTMLElement>;
};

/** `Tooltip`의 props */
type TooltipProps = {
  /**
   * 툴팁을 붙일 요소 하나 (대상 요소).
   *
   * ref와 이벤트를 받을 수 있어야 함 (`<button>`, `<a>`, `Button`, `tabIndex`를 준 `<span>`)
   */
  children: ReactElement<TooltipChildProps>;

  /** 표시할 내용. 비어 있으면(`""`, `null`) 띄우지 않음. 문자열의 `\n`은 줄바꿈 */
  content: ReactNode;

  /**
   * 내용 위의 제목 줄에 굵게 보여줄 제목. 주로 `help` 모양에서 항목 이름을 씀.
   *
   * 닫기 버튼도 이 줄에 둠
   */
  title?: string;

  /** 내용 앞에 둘 Lucide 아이콘 이름 (예: `info`). `title`이 있으면 제목 앞에 둠 */
  icon?: string;

  /** 모양. 기본 `basic` */
  variant?: TooltipVariantType;

  /** 여는 방식. 기본 `hover` */
  trigger?: TooltipTriggerType;

  /** 나타나는 쪽. 공간이 모자라면 반대쪽으로 뒤집힘. 기본 `bottom` */
  position?: TooltipPositionType;

  /** 대상 요소에 대해 툴팁을 맞추는 쪽. 기본 `left` */
  align?: TooltipAlignType;

  /** 꼭지 표시 여부. 기본 `true` */
  arrow?: boolean;

  /** 툴팁에서 꼭지가 놓일 자리. 기본은 `align`과 같음 */
  arrowPosition?: TooltipAlignType;

  /** 닫기(X) 버튼 표시 여부. 주로 `trigger="click"`과 함께 씀 */
  closeButton?: boolean;

  /**
   * 마우스가 대상 요소를 벗어난 뒤 닫힐 때까지 기다리는 시간(ms). 기본 `0`.
   *
   * 그 사이에 툴팁 위로 옮겨 가면 닫히지 않음
   */
  closeDelay?: number;

  /** 띄우지 않는지 여부. 메뉴 패널이 열려 있을 때처럼 잠시 끌 때 씀 */
  disabled?: boolean;

  /** 대상 요소의 글자가 잘렸을(말줄임) 때만 띄우는지 여부 */
  overflowOnly?: boolean;

  /**
   * 너비. 숫자는 px, 문자열은 그 단위 그대로. 기본은 내용에 맞춤 (최대 `basic` 512px, `help` 300px, `boundary`를 주면 그 영역).
   *
   * `"target"`이면 대상 요소와 같은 너비
   */
  width?: number | string;

  /**
   * 툴팁이 벗어나지 않을 영역. 없으면 화면.
   *
   * 주면 너비는 내용에 맞추되 모양별 최대 너비 대신 이 영역 안에 남은 너비까지 늘고, 위치도 이 영역 안으로 옮김
   */
  boundary?: HTMLElement | null;
};

/**
 * 모양별 툴팁 상자의 모서리, 글자, 색, 그림자.
 *
 * 작고 각지게 두고, 어두운 화면 위에서도 윤곽이 보이게 안쪽에 옅은 흰 테두리를 그림
 */
const VARIANT_CLASS: Record<TooltipVariantType, string> = {
  basic:
    "rounded-lg bg-tooltip text-xs leading-4.5 font-medium text-white shadow-lg ring-1 ring-white/10 ring-inset",
  help: "rounded-lg bg-tooltip text-xs leading-4.5 font-medium text-white shadow-lg ring-1 ring-white/10 ring-inset",
};

/** 모양별 꼭지의 크기 */
const ARROW_SIZE_VARIANT_CLASS: Record<TooltipVariantType, string> = {
  basic: "size-2",
  help: "size-2",
};

/** 모양별 꼭지의 색 */
const ARROW_VARIANT_CLASS: Record<TooltipVariantType, string> = {
  basic: "bg-tooltip",
  help: "bg-tooltip",
};

/** 모양별 제목 줄의 여백과 글자색 */
const HEADER_VARIANT_CLASS: Record<TooltipVariantType, string> = {
  basic: "px-2.5 pt-1.5 text-white",
  help: "px-2.5 pt-1.5 text-white",
};

/** 모양별 내용 영역의 여백 */
const BODY_VARIANT_CLASS: Record<TooltipVariantType, string> = {
  basic: "gap-1.5 px-2.5 py-1.5",
  help: "gap-1.5 px-2.5 py-1.5",
};

/**
 * 너비를 정하지 않았을 때 모양별 최대 너비.
 *
 * 도움말은 읽을 거리라 한 줄이 너무 길어지지 않게 좁게 둠
 */
const MAX_WIDTH_VARIANT_CLASS: Record<TooltipVariantType, string> = {
  basic: "max-w-[min(32rem,calc(100vw-1rem))]",
  help: "max-w-[min(18.75rem,calc(100vw-1rem))]",
};

/** 모양별 내용 앞 아이콘의 색 */
const ICON_VARIANT_CLASS: Record<TooltipVariantType, string> = {
  basic: "text-white/70",
  help: "text-white/70",
};

/** 모양별 닫기 버튼의 색 */
const CLOSE_VARIANT_CLASS: Record<TooltipVariantType, string> = {
  basic:
    "text-white/60 hover:bg-white/10 hover:text-white focus-visible:outline-white",
  help: "text-white/60 hover:bg-white/10 hover:text-white focus-visible:outline-white",
};

/** 꼭지가 있을 때 대상 요소와 툴팁 사이의 간격(px). 꼭지가 튀어나온 만큼 띄움 */
const ARROW_GAP = 10;

/** 꼭지가 없을 때 대상 요소와 툴팁 사이의 간격(px) */
const NO_ARROW_GAP = 6;

/** 마우스를 따라갈 때 커서와 툴팁 사이의 간격(px). 커서가 툴팁을 가리지 않게 넉넉히 둠 */
const MOVE_GAP = 18;

/** 툴팁이 서서히 나타나고 사라지는 데 걸리는 시간(ms) */
const FADE_DURATION = 120;

/** 툴팁이 화면 가장자리와 띄울 최소 간격(px) */
const VIEWPORT_PADDING = 8;

/** 맞추는 쪽별 floating-ui 배치 이름의 뒷부분 */
const ALIGN_PLACEMENT: Record<TooltipAlignType, "" | "-start" | "-end"> = {
  left: "-start",
  center: "",
  right: "-end",
};

/** 맞추는 쪽이 반대로 바뀌었을 때의 자리. 공간이 모자라 툴팁이 대상 요소의 반대쪽 끝에 맞춰질 때 씀 */
const FLIPPED_ALIGN: Record<TooltipAlignType, TooltipAlignType> = {
  left: "right",
  center: "center",
  right: "left",
};

/** 툴팁 가장자리에서 꼭지 중심까지의 거리(px). 둥근 모서리를 피함 */
const ARROW_EDGE_OFFSET = 18;

/** 꼭지 자리별 툴팁 가장자리에서 꼭지 중심까지의 거리 */
const ARROW_OFFSET: Record<TooltipAlignType, string> = {
  left: `${ARROW_EDGE_OFFSET}px`,
  center: "50%",
  right: `calc(100% - ${ARROW_EDGE_OFFSET}px)`,
};

/**
 * 마우스를 따라갈 때 꼭지 끝이 커서 위치에 오도록 툴팁을 옆으로 미는 거리(px).
 *
 * 꼭지가 툴팁 가장자리에서 18px 안쪽에 있으므로 그만큼 반대로 밂
 */
const MOVE_CROSS_OFFSET: Record<TooltipAlignType, number> = {
  left: -18,
  center: 0,
  right: 18,
};

/**
 * 내용이 비어 있는지 확인한다.
 *
 * @param content 툴팁 내용
 * @returns 띄울 내용이 없으면 `true`
 */
function isEmptyContent(content: ReactNode) {
  return (
    content === undefined ||
    content === null ||
    content === false ||
    content === ""
  );
}

/**
 * 요소의 글자가 잘렸는지(말줄임) 확인한다.
 *
 * @param element 확인할 요소
 * @returns 내용이 요소보다 커서 잘렸으면 `true`
 */
function hasOverflow(element: Element) {
  return (
    element.scrollWidth > element.clientWidth ||
    element.scrollHeight > element.clientHeight
  );
}

/**
 * 툴팁이 실제로 놓인 배치에서 대상 요소에 맞춘 쪽을 구한다.
 *
 * 공간이 모자라면 floating-ui가 맞추는 쪽을 반대로 바꾸므로(`bottom-start` → `bottom-end`), 넘긴 `align`과 다를 수 있다.
 *
 * @param placement 툴팁이 실제로 놓인 배치 (예: `bottom-end`)
 * @returns 실제로 맞춘 쪽
 */
function getActualAlign(placement: Placement): TooltipAlignType {
  // 배치 이름 뒤에 -start가 붙으면 왼쪽(위) 끝, -end면 오른쪽(아래) 끝, 없으면 가운데에 맞춘 것
  if (placement.endsWith("-start")) return "left";
  if (placement.endsWith("-end")) return "right";
  return "center";
}

/**
 * 맞추는 쪽이 바뀐 것에 맞춰 꼭지가 놓일 자리를 구한다.
 *
 * @param align 넘긴 맞추는 쪽
 * @param actualAlign 실제로 맞춘 쪽
 * @param arrowPosition 넘긴 꼭지 자리
 * @returns 실제로 꼭지를 둘 자리. 맞추는 쪽이 반대로 바뀌었으면 꼭지 자리도 반대로 바꿈
 */
function getActualArrowPosition(
  align: TooltipAlignType,
  actualAlign: TooltipAlignType,
  arrowPosition: TooltipAlignType,
) {
  // 맞추는 쪽이 그대로면 넘긴 자리를 그대로 씀
  if (actualAlign === align) return arrowPosition;

  return FLIPPED_ALIGN[arrowPosition];
}

/**
 * 대상 요소가 좁을 때 꼭지가 대상 요소의 가운데를 가리키도록 툴팁을 옆으로 미는 거리를 구한다.
 *
 * 툴팁은 대상 요소의 끝에 맞추고 꼭지는 툴팁 끝에서 18px 안쪽에 있어서,
 * 도움말 아이콘처럼 좁은 대상 요소에서는 꼭지가 대상 요소를 벗어난 곳을 가리키기 때문이다.
 *
 * @param align 대상 요소에 대해 툴팁을 맞추는 쪽
 * @param arrowPosition 툴팁에서 꼭지가 놓일 자리
 * @param referenceSize 툴팁이 맞춰지는 방향의 대상 요소 크기(px)
 * @returns 툴팁을 미는 거리(px). 음수는 왼쪽(위), 양수는 오른쪽(아래)
 */
function getArrowAlignOffset(
  align: TooltipAlignType,
  arrowPosition: TooltipAlignType,
  referenceSize: number,
) {
  // 꼭지가 가운데에 있거나 맞추는 쪽과 다른 자리에 있으면 대상 요소의 크기와 상관없음
  if (align === "center" || arrowPosition !== align) return 0;

  const shift = ARROW_EDGE_OFFSET - referenceSize / 2;

  // 대상 요소가 넓으면 꼭지가 이미 대상 요소 위를 가리킴
  if (shift <= 0) return 0;

  // 왼쪽 끝에 맞췄으면 왼쪽으로, 오른쪽 끝에 맞췄으면 오른쪽으로 밂
  return align === "left" ? -shift : shift;
}

/**
 * 툴팁이 실제로 놓인 쪽에 맞춰 꼭지의 위치를 정한다.
 *
 * 화면 가장자리에 막혀 툴팁이 밀려 들어오면, 꼭지가 대상 요소를 계속 가리키도록 밀린 만큼 반대로 옮긴다.
 * 꼭지는 툴팁의 둥근 모서리 밖으로 나가지 않는다.
 *
 * @param side 툴팁이 실제로 놓인 쪽. 공간이 모자라 뒤집힌 결과까지 반영
 * @param arrowPosition 툴팁에서 꼭지가 놓일 자리
 * @param shiftOffset 화면 안으로 밀어 넣느라 툴팁이 옮겨진 거리(px). 위아래에 놓이면 가로, 옆에 놓이면 세로
 * @returns 꼭지의 위치 스타일. 꼭지 중심을 툴팁 가장자리에 둠
 */
function getArrowStyle(
  side: string,
  arrowPosition: TooltipAlignType,
  shiftOffset: number,
): CSSProperties {
  const arrowOffset = `clamp(${ARROW_EDGE_OFFSET}px, calc(${ARROW_OFFSET[arrowPosition]} - ${shiftOffset}px), calc(100% - ${ARROW_EDGE_OFFSET}px))`;
  const transform = "translate(-50%, -50%) rotate(45deg)";

  // 툴팁이 대상 요소 아래에 있으면 꼭지는 툴팁 위쪽 가장자리에 둠
  if (side === "bottom") return { left: arrowOffset, top: 0, transform };

  // 툴팁이 대상 요소 위에 있으면 꼭지는 툴팁 아래쪽 가장자리에 둠
  if (side === "top") return { left: arrowOffset, top: "100%", transform };

  // 툴팁이 대상 요소 오른쪽에 있으면 꼭지는 툴팁 왼쪽 가장자리에 둠
  if (side === "right") return { left: 0, top: arrowOffset, transform };

  return { left: "100%", top: arrowOffset, transform };
}

/**
 * 대상 요소에 설명 툴팁을 붙인다.
 *
 * 터치에서는 `trigger="click"`일 때만 연다. 마우스 오버와 포커스는 터치에서 의도치 않게 일어나기 때문이다.
 *
 * @param props 툴팁 속성
 * @param props.children 툴팁을 붙일 요소 하나
 * @param props.content 표시할 내용
 * @param props.title 내용 위에 보여줄 제목
 * @param props.icon 내용 앞에 둘 아이콘 이름
 * @param props.variant 모양. 기본 `basic`
 * @param props.trigger 여는 방식. 기본 `hover`
 * @param props.position 나타나는 쪽. 기본 `bottom`
 * @param props.align 대상 요소에 대해 맞추는 쪽. 기본 `left`
 * @param props.arrow 꼭지 표시 여부. 기본 `true`
 * @param props.arrowPosition 꼭지가 놓일 자리. 기본은 `align`과 같음
 * @param props.closeButton 닫기 버튼 표시 여부
 * @param props.closeDelay 마우스가 벗어난 뒤 닫힐 때까지의 시간(ms). 기본 `0`
 * @param props.disabled 띄우지 않는지 여부
 * @param props.overflowOnly 글자가 잘렸을 때만 띄우는지 여부
 * @param props.width 너비. 숫자는 px, `"target"`이면 대상 요소와 같은 너비
 * @param props.boundary 툴팁이 벗어나지 않을 영역. 주면 최대 너비가 이 영역 안에 남은 너비
 *
 * @example
 * <Tooltip content="엑셀 다운로드">
 *   <Button variant="ghost" icon="download" aria-label="엑셀 다운로드" />
 * </Tooltip>
 *
 * <Tooltip content={user.userNm} overflowOnly>
 *   <span className="block truncate">{user.userNm}</span>
 * </Tooltip>
 *
 * <Tooltip trigger="click" closeButton icon="info" content="승인 결과는 이메일로 받습니다.">
 *   <Button variant="ghost" size="xs" icon="circle-question-mark" aria-label="도움말" />
 * </Tooltip>
 *
 * <Tooltip variant="help" trigger="click" closeButton icon="circle-question-mark" content="0을 넣으면 만료되지 않습니다.">
 *   <Button variant="ghost" size="xs" icon="circle-question-mark" aria-label="비밀번호 만료일 도움말" />
 * </Tooltip>
 */
export function Tooltip({
  children,
  content,
  title,
  icon,
  variant = "basic",
  trigger = "hover",
  position = "bottom",
  align = "left",
  arrow = true,
  arrowPosition = align,
  closeButton = false,
  closeDelay = 0,
  disabled = false,
  overflowOnly = false,
  width,
  boundary,
}: TooltipProps) {
  const [isOpen, setIsOpen] = useState(false);

  // trigger="click" + position="move"일 때 누른 자리. 툴팁을 그 자리에 고정함
  const [clickPoint, setClickPoint] = useState<{ x: number; y: number } | null>(
    null,
  );

  // 마지막으로 대상 요소를 누른 입력 장치 (mouse, touch, pen). 터치로 열리는 것을 막는 데 씀
  const pointerTypeRef = useRef("");

  const isEmpty = isEmptyContent(content);
  const isMove = position === "move";
  const isTargetWidth = width === "target";

  // 끄거나 내용이 비면 열려 있던 툴팁도 닫음. 다시 켰을 때 이전 툴팁이 되살아나지 않게 함
  if (isOpen && (disabled || isEmpty)) {
    setIsOpen(false);
  }

  /**
   * floating-ui가 열고 닫기를 요청하면, 열면 안 되는 경우를 걸러 반영한다.
   *
   * @param nextOpen 열지 여부
   * @param event 열고 닫기를 일으킨 이벤트
   * @param reason 열고 닫기를 일으킨 이유 (`hover`, `click`, `escape-key` 등)
   */
  function handleChangeOpen(
    nextOpen: boolean,
    event?: Event,
    reason?: OpenChangeReason,
  ) {
    // 닫을 때 포커스가 툴팁 안(닫기 버튼)에 있었으면 대상 요소로 돌려 포커스를 잃지 않게 함
    if (!nextOpen) {
      const floating = refs.floating.current;
      const isFocusInside = floating?.contains(document.activeElement) ?? false;
      if (isFocusInside) {
        const reference = refs.domReference.current;
        if (reference instanceof HTMLElement) {
          reference.focus({ preventScroll: true });
        }
      }
      setIsOpen(false);
      return;
    }

    // 끈 상태이거나 내용이 없으면 열지 않음
    if (disabled || isEmpty) return;

    // 터치에서는 클릭으로 여는 툴팁만 엶. 터치 뒤에 생기는 포커스로 열리는 것을 막음
    const isTouch = pointerTypeRef.current === "touch";
    if (isTouch && trigger !== "click") return;

    // 글자가 잘리지 않았으면 전체 내용을 보여줄 필요가 없음
    const target = refs.domReference.current;
    if (overflowOnly && target && !hasOverflow(target)) return;

    // 마우스로 눌러 연 경우 누른 자리를 기억함. 키보드(Enter)로 누르면 좌표가 0이므로 대상 요소 기준으로 둠
    const isPointerClick =
      reason === "click" && event instanceof MouseEvent && event.detail > 0;
    if (isPointerClick) {
      setClickPoint({ x: event.clientX, y: event.clientY });
    } else {
      setClickPoint(null);
    }

    setIsOpen(true);
  }

  const side = isMove ? "bottom" : position;
  const placement = `${side}${ALIGN_PLACEMENT[align]}` as Placement;
  const gap = arrow ? ARROW_GAP : NO_ARROW_GAP;

  // 영역을 받으면 그 영역 안에, 아니면 화면 가장자리에서 조금 띄워 둠
  const boundaryOptions = boundary
    ? { boundary, padding: 0 }
    : { padding: VIEWPORT_PADDING };

  const { refs, floatingStyles, context, middlewareData } = useFloating({
    open: isOpen,
    onOpenChange: handleChangeOpen,
    placement,
    // 화면 기준으로 배치해 스크롤 영역에 잘리지 않게 함
    strategy: "fixed",
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(({ rects, placement: currentPlacement }) => {
        // 공간이 모자라 맞추는 쪽이 반대로 바뀌면 다시 계산하므로, 넘긴 align이 아니라 지금 배치로 맞춤
        const currentAlign = getActualAlign(currentPlacement);
        const currentArrowPosition = getActualArrowPosition(
          align,
          currentAlign,
          arrowPosition,
        );

        // 마우스를 따라갈 때는 꼭지 끝을 커서에 맞춤
        if (isMove) {
          return {
            mainAxis: MOVE_GAP,
            crossAxis: MOVE_CROSS_OFFSET[currentAlign],
          };
        }

        // 꼭지가 없으면 가리킬 곳이 없으므로 대상 요소 끝에 맞춘 그대로 둠
        if (!arrow) return { mainAxis: gap, crossAxis: 0 };

        // 위아래에 놓이면 대상 요소의 너비, 옆에 놓이면 높이를 기준으로 꼭지를 맞춤
        const isVertical = side === "top" || side === "bottom";
        const referenceSize = isVertical
          ? rects.reference.width
          : rects.reference.height;

        return {
          mainAxis: gap,
          crossAxis: getArrowAlignOffset(
            currentAlign,
            currentArrowPosition,
            referenceSize,
          ),
        };
      }),
      flip(boundaryOptions),
      shift(boundaryOptions),
      size({
        ...boundaryOptions,
        apply({ rects, availableWidth, elements }) {
          // 영역을 받으면 그 영역 안에 남은 너비를 최대 너비로 씀
          if (boundary)
            elements.floating.style.maxWidth = `${availableWidth}px`;

          // 대상 요소와 같은 너비일 때만 너비를 맞춤
          if (!isTargetWidth) return;
          elements.floating.style.width = `${rects.reference.width}px`;
        },
      }),
    ],
  });

  // 클릭으로 연 경우는 누른 자리에 고정하고, 마우스 오버로 연 경우는 커서를 따라감
  const isClickPointUsed = trigger === "click" && clickPoint !== null;
  const isClientPointEnabled =
    isMove && (trigger !== "click" || isClickPointUsed);

  const hover = useHover(context, {
    enabled: trigger === "hover",
    // 마우스만 반응. 터치에서는 열지 않음
    mouseOnly: true,
    delay: { open: 0, close: closeDelay },
  });
  const focus = useFocus(context, {
    enabled: trigger === "hover" || trigger === "focus",
    // hover는 키보드로 옮긴 포커스에만 열고, 마우스로 누른 포커스에는 열지 않음
    visibleOnly: trigger === "hover",
  });
  const click = useClick(context, { enabled: trigger === "click" });
  const clientPoint = useClientPoint(context, {
    enabled: isClientPointEnabled,
    x: isClickPointUsed ? clickPoint.x : null,
    y: isClickPointUsed ? clickPoint.y : null,
  });
  const dismiss = useDismiss(context, {
    // 마우스 오버 툴팁은 대상 요소를 누르거나 스크롤하면 닫음. 클릭 툴팁은 누르면 닫히고 스크롤은 따라감
    referencePress: trigger === "hover",
    ancestorScroll: trigger === "hover",
  });
  const role = useRole(context, { role: "tooltip" });

  // 닫힌 뒤에도 서서히 사라지는 동안은 툴팁을 그려 둠
  const { isMounted, status } = useTransitionStatus(context, {
    duration: FADE_DURATION,
  });

  const { getReferenceProps, getFloatingProps } = useInteractions([
    hover,
    focus,
    click,
    clientPoint,
    dismiss,
    role,
  ]);

  const { ref: childRef, ...childProps } = children.props;
  const setTargetElement = useMergeRefs([refs.setReference, childRef]);

  /**
   * 대상 요소를 누를 때 입력 장치를 기억하고, 대상 요소의 원래 처리도 실행한다.
   *
   * @param event 포인터 이벤트
   */
  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    pointerTypeRef.current = event.pointerType;
    childProps.onPointerDown?.(event);
  }

  /**
   * 닫기 버튼을 누르면 툴팁을 닫고 포커스를 대상 요소로 돌린다.
   */
  function handleClose() {
    handleChangeOpen(false);
  }

  // 대상 요소의 원래 props와 이벤트를 살리면서 툴팁의 이벤트를 합침
  // 린트는 floating-ui의 ref를 그릴 때 읽는 것으로 보지만, getReferenceProps는 이벤트 처리 함수를 묶어 줄 뿐 ref 값을 읽지 않으므로 해당 없음
  // oxlint-disable-next-line react/refs
  const referenceProps = getReferenceProps({
    ...childProps,
    onPointerDown: handlePointerDown,
  }) as TooltipChildProps;
  const target = cloneElement(children, {
    ...referenceProps,
    ref: setTargetElement,
  });

  // 내용이 고정 너비면 줄바꿈 기준이 그 너비가 되고, 아니면 내용에 맞추되 모양별 최대 너비까지. 영역을 받으면 최대 너비는 위치를 잡을 때 정함
  const isFixedWidth = width !== undefined && !isTargetWidth;
  const maxWidthClass = boundary ? "" : MAX_WIDTH_VARIANT_CLASS[variant];
  const widthClass = width === undefined ? `w-max ${maxWidthClass}` : "";
  const widthStyle = isFixedWidth ? { width } : undefined;

  const actualSide = context.placement.split("-")[0];
  const actualArrowPosition = getActualArrowPosition(
    align,
    getActualAlign(context.placement),
    arrowPosition,
  );
  const isActualVertical = actualSide === "top" || actualSide === "bottom";

  // 위아래에 놓이면 가로로, 옆에 놓이면 세로로 밀림
  const shiftOffset = isActualVertical
    ? (middlewareData.shift?.x ?? 0)
    : (middlewareData.shift?.y ?? 0);

  const closeButtonElement = closeButton && (
    <button
      type="button"
      aria-label="툴팁 닫기"
      className={`-mr-1 inline-flex size-5 shrink-0 items-center justify-center rounded-md focus-visible:outline-2 ${CLOSE_VARIANT_CLASS[variant]}`}
      onClick={handleClose}
    >
      <Icon name="x" size="sm" />
    </button>
  );

  // 다 열린 동안만 보이게 함. 열리기 직전과 닫히는 동안은 투명하게 두어 서서히 나타나고 사라짐
  const isVisible = status === "open";
  const fadeClass = isVisible
    ? "pointer-events-auto opacity-100"
    : "pointer-events-none opacity-0";

  const tooltip = (
    <div
      ref={refs.setFloating}
      style={{
        ...floatingStyles,
        ...widthStyle,
        transitionDuration: `${FADE_DURATION}ms`,
      }}
      // 보이는 동안은 모달 안에서도 툴팁을 누를 수 있게 함. 모달이 열리면 body의 포인터 이벤트가 꺼짐
      // 사라지는 동안은 아래 요소를 누를 수 있게 포인터 이벤트를 받지 않음
      className={`z-95 max-w-[calc(100vw-1rem)] transition-opacity ease-out ${fadeClass} ${VARIANT_CLASS[variant]} ${widthClass}`}
      {...getFloatingProps()}
    >
      {/* 꼭지. 본문의 스크롤에 잘리지 않게 본문 바깥에 둠 */}
      {arrow && (
        <span
          aria-hidden="true"
          style={getArrowStyle(actualSide, actualArrowPosition, shiftOffset)}
          className={`pointer-events-none absolute ${ARROW_SIZE_VARIANT_CLASS[variant]} ${ARROW_VARIANT_CLASS[variant]}`}
        />
      )}

      {/* 제목 줄. 닫기 버튼도 이 줄에 둠. 꼭지가 위에 그려지도록 위치를 지정하지 않음 */}
      {title && (
        <div
          className={`flex items-center gap-1.5 font-bold ${HEADER_VARIANT_CLASS[variant]}`}
        >
          {/* 제목 앞 아이콘 */}
          {icon && (
            <Icon
              name={icon}
              size="sm"
              className={`shrink-0 ${ICON_VARIANT_CLASS[variant]}`}
            />
          )}

          <span className="min-w-0 flex-1">{title}</span>
          {closeButtonElement}
        </div>
      )}

      {/* 긴 내용은 화면 높이 안에서 스크롤하고, 띄어쓰기 없는 긴 글자도 줄바꿈함 */}
      <div
        className={`relative flex max-h-[calc(100dvh-2rem)] items-start overflow-auto overscroll-contain ${BODY_VARIANT_CLASS[variant]}`}
      >
        {/* 내용 앞 아이콘. 제목이 있으면 제목 앞에 두므로 여기는 비움. 첫 줄 글자 높이에 맞춤 */}
        {icon && !title && (
          <Icon
            name={icon}
            // 16px 아이콘을 첫 줄(18px)의 가운데에 맞춤
            className={`mt-px shrink-0 ${ICON_VARIANT_CLASS[variant]}`}
          />
        )}

        <div className="min-w-0 flex-1 whitespace-pre-wrap [overflow-wrap:anywhere]">
          {content}
        </div>

        {/* 닫기 버튼. 제목이 있으면 제목 줄에 둠 */}
        {!title && closeButtonElement}
      </div>
    </div>
  );

  return (
    <>
      {target}

      {/* body에 그려 스크롤 영역과 overflow에 잘리지 않게 함. 끄거나 내용이 비면 빈 상자가 남지 않게 바로 없앰 */}
      {isMounted && !disabled && !isEmpty && (
        <FloatingPortal>
          {/* 닫기 버튼이 있으면 대상 요소 다음 Tab 순서로 툴팁 안에 들어갈 수 있게 함 */}
          {closeButton ? (
            <FloatingFocusManager
              context={context}
              modal={false}
              initialFocus={-1}
              returnFocus={false}
            >
              {tooltip}
            </FloatingFocusManager>
          ) : (
            tooltip
          )}
        </FloatingPortal>
      )}
    </>
  );
}
