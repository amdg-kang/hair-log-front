/**
 * 알림창, 확인창, 업무 팝업을 그리는 컴포넌트(`LayerModal`)와 업무 팝업의 하단 버튼 영역(`PopupLayerFooter`)을 정의한다.
 *
 * 창은 `alertLayer()`, `confirmLayer()`, `popupLayer()`로 연다. 구현은 `layerModalStore.ts`에 있고, 화면이 쓰는 함수와 타입은 이 파일에서 다시 내보낸다.
 *
 * 화면은 이 파일에서만 가져온다. (`components/common/layerModal/` 안의 다른 파일을 직접 가져오면 린트 에러)
 *
 * @example
 * import { alertLayer, confirmLayer } from "@/components/common/layerModal/LayerModal";
 */
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent, ReactNode, RefObject } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Button, ButtonGroup } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { useLayerModalStore } from "@/components/common/layerModal/layerModalStore";
import type {
  AlertLayerItemType,
  ConfirmButtonType,
  ConfirmButtonValueType,
  ConfirmLayerItemType,
  LayerItemType,
  LayerTypeType,
  MessageLayerSizeType,
  PopupLayerItemType,
  PopupLayerSizeType,
} from "@/components/common/layerModal/layerModalStore";
import { useDevice } from "@/hooks/useDevice";

// 화면이 이 파일에서 가져오게 하려고 다시 내보냄. 이 파일을 고치면 빠른 새로고침 대신 화면 전체가 새로 그려짐
/* oxlint-disable react/only-export-components */
export {
  alertLayer,
  confirmLayer,
  popupLayer,
} from "@/components/common/layerModal/layerModalStore";
/* oxlint-enable react/only-export-components */
export type {
  AlertLayerOptions,
  ConfirmButtonType,
  ConfirmButtonValueType,
  ConfirmLayerOptions,
  LayerTypeType,
  MessageLayerSizeType,
  PopupLayerOptions,
  PopupLayerProps,
  PopupLayerSizeType,
} from "@/components/common/layerModal/layerModalStore";

/** 알림창 또는 확인창 */
type MessageLayerItemType = AlertLayerItemType | ConfirmLayerItemType;

/** 창 하나를 그리는 컴포넌트의 props */
type LayerWindowProps<TLayer> = {
  /** 그릴 창 */
  layer: TLayer;

  /** 맨 위 창인지 여부. 맨 위 창만 뒤에 어두운 배경을 깖 */
  topmost: boolean;
};

/** `PopupLayerFooter`의 props */
type PopupLayerFooterProps = {
  /** 하단에 둘 버튼 */
  children: ReactNode;
};

/** 끌어 옮기기를 시작한 순간의 위치 */
type DragStartType = {
  /** 시작할 때 포인터의 가로 위치(px) */
  pointerX: number;

  /** 시작할 때 포인터의 세로 위치(px) */
  pointerY: number;

  /** 시작할 때까지 옮겨 둔 가로 거리(px) */
  offsetX: number;

  /** 시작할 때까지 옮겨 둔 세로 거리(px) */
  offsetY: number;

  /** 시작할 때 창의 위치와 크기 */
  rect: DOMRect;
};

/** 업무 팝업을 열 때 처음 포커스를 줄 입력칸 */
const FIRST_INPUT_SELECTOR =
  "input:not([type='hidden']):not(:disabled), select:not(:disabled), textarea:not(:disabled)";

/** 종류별 기본 아이콘 */
const TYPE_ICON: Record<LayerTypeType, string> = {
  I: "info",
  S: "circle-check",
  W: "triangle-exclamation-point",
  D: "circle-exclamation-point",
};

/** 종류별 아이콘 상자의 색 */
const TYPE_ICON_CLASS: Record<LayerTypeType, string> = {
  I: "bg-primary-soft text-primary",
  S: "bg-success-soft text-success",
  W: "bg-warning-soft text-warning",
  D: "bg-danger-soft text-danger",
};

/** 종류별 화면 낭독기용 제목. 제목이 없는 창에 씀 */
const TYPE_LABEL: Record<LayerTypeType, string> = {
  I: "알림",
  S: "완료",
  W: "주의",
  D: "경고",
};

/**
 * 모든 창에 공통인 클래스.
 *
 * 화면 가운데에 놓고, 끌어 옮긴 거리(`--layer-x`, `--layer-y`)만큼 이동함.
 * 화면보다 길면 화면 - 48px까지만 커지고 안쪽이 스크롤됨
 */
const WINDOW_CLASS =
  "fixed top-1/2 left-1/2 z-90 flex max-h-[calc(100%-3rem)] translate-x-[calc(-50%+var(--layer-x))] translate-y-[calc(-50%+var(--layer-y))] animate-pop flex-col overflow-hidden rounded-layer bg-surface shadow-layer outline-none";

/** 알림·확인창의 크기 단계별 너비 */
const MESSAGE_SIZE_CLASS: Record<MessageLayerSizeType, string> = {
  xs: "w-70 max-w-[calc(100%-2rem)]",
  sm: "w-80 max-w-[calc(100%-2rem)]",
  md: "w-100 max-w-[calc(100%-2rem)]",
  lg: "w-130 max-w-[calc(100%-2rem)]",
  xl: "w-160 max-w-[calc(100%-2rem)]",
};

/** 크기를 정하지 않은 알림·확인창의 너비. 내용에 맞추되 320~480px */
const MESSAGE_AUTO_SIZE_CLASS = "w-max min-w-80 max-w-120";

/** 모바일의 알림·확인창. 크기와 관계없이 양옆 16px 여백을 둔 카드 */
const MESSAGE_MOBILE_CLASS =
  "max-md:w-[calc(100%-2rem)] max-md:min-w-0 max-md:max-w-none";

/** 업무 팝업의 크기 단계별 너비 */
const POPUP_SIZE_CLASS: Record<PopupLayerSizeType, string> = {
  xs: "w-90 max-w-[calc(100%-3rem)]",
  sm: "w-120 max-w-[calc(100%-3rem)]",
  md: "w-180 max-w-[calc(100%-3rem)]",
  lg: "w-240 max-w-[calc(100%-3rem)]",
  xl: "w-300 max-w-[calc(100%-3rem)]",
  full: "h-[calc(100%-3rem)] w-[calc(100%-3rem)]",
};

/** 크기를 정하지 않은 업무 팝업의 너비. 내용에 맞추되 최소 360px, 최대 화면 - 48px */
const POPUP_AUTO_SIZE_CLASS = "w-max min-w-90 max-w-[calc(100%-3rem)]";

/** 모바일의 업무 팝업. 크기와 관계없이 전체 화면 */
const POPUP_MOBILE_CLASS =
  "max-md:inset-0 max-md:size-full max-md:max-h-none max-md:max-w-none max-md:min-w-0 max-md:translate-none max-md:rounded-none";

/**
 * 크기 옵션 값을 CSS 값으로 바꾼다.
 *
 * @param value 크기. 숫자는 px
 * @returns CSS 값 (예: `400px`, `50%`)
 */
function formatCssSize(value: number | string) {
  // 숫자만 넘긴 경우는 px로 처리
  if (typeof value === "number") return `${value}px`;

  return value;
}

/**
 * 값을 최솟값과 최댓값 사이로 맞춘다.
 *
 * @param value 맞출 값
 * @param min 최솟값
 * @param max 최댓값
 * @returns 범위 안으로 맞춘 값
 */
function getNumberInRange(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/**
 * 알림·확인창의 너비 클래스를 고른다. `width`, `size`, 내용에 맞춤 순서로 적용한다.
 *
 * @param layer 알림창 또는 확인창
 * @returns 너비 클래스
 */
function getMessageSizeClass(layer: MessageLayerItemType) {
  const { width, size } = layer.options;

  // 너비를 직접 지정하면 크기 단계는 무시
  if (width !== undefined) return "w-(--layer-width) max-w-[calc(100%-2rem)]";

  if (size !== undefined) return MESSAGE_SIZE_CLASS[size];

  return MESSAGE_AUTO_SIZE_CLASS;
}

/**
 * 업무 팝업의 크기 클래스를 고른다. `width`·`height`, `size`, 내용에 맞춤 순서로 적용한다.
 *
 * @param layer 업무 팝업
 * @returns 크기 클래스
 */
function getPopupSizeClass(layer: PopupLayerItemType) {
  const { width, height, size } = layer.options;

  // 너비를 직접 지정하면 크기 단계는 무시
  const widthClass =
    width !== undefined ? "w-(--layer-width) max-w-[calc(100%-3rem)]" : "";

  // 높이를 지정하지 않으면 내용에 맞춤
  const heightClass = height !== undefined ? "h-(--layer-height)" : "";

  if (width !== undefined) return `${widthClass} ${heightClass}`;

  if (size !== undefined) return `${POPUP_SIZE_CLASS[size]} ${heightClass}`;

  return `${POPUP_AUTO_SIZE_CLASS} ${heightClass}`;
}

/**
 * 창의 위치와 크기를 CSS 변수로 만든다. 클래스(`WINDOW_CLASS`, 크기 클래스)가 이 변수를 읽는다.
 *
 * 인라인 스타일에 값을 직접 넣지 않고 변수로 넘기는 이유는, 모바일에서 클래스로 위치와 크기를 덮어쓸 수 있어야 하기 때문이다.
 *
 * @param offset 끌어 옮긴 거리
 * @param offset.x 가로 거리(px)
 * @param offset.y 세로 거리(px)
 * @param width 너비 옵션
 * @param height 높이 옵션
 * @returns 창에 넣을 인라인 스타일
 */
function buildWindowStyle(
  offset: { x: number; y: number },
  width?: number | string,
  height?: number | string,
) {
  const style: Record<string, string> = {
    "--layer-x": `${offset.x}px`,
    "--layer-y": `${offset.y}px`,
  };

  // 지정한 크기만 변수로 넘김
  if (width !== undefined) style["--layer-width"] = formatCssSize(width);
  if (height !== undefined) style["--layer-height"] = formatCssSize(height);

  // CSS 변수 이름은 CSSProperties에 없으므로 단언
  return style as CSSProperties;
}

/**
 * 알림·확인창에 그릴 버튼 목록을 만든다.
 *
 * @param layer 알림창 또는 확인창
 * @param type 창의 종류
 * @returns 왼쪽부터 놓을 버튼 목록
 * - `text`: 버튼 글자
 * - `value`: 눌렀을 때 돌려줄 값
 * - `variant`: 모양
 * - `action`: 작업의 종류
 * - `icon`: 글자 앞 아이콘
 */
function buildMessageButtonList(
  layer: MessageLayerItemType,
  type: LayerTypeType,
): ConfirmButtonType[] {
  // 알림창은 확인 버튼 하나
  if (layer.kind === "alert") {
    return [
      {
        text: layer.options.confirmText ?? "확인",
        value: true,
        variant: "fill",
      },
    ];
  }

  const { buttons, confirmText, cancelText } = layer.options;

  // 버튼을 직접 정한 경우는 그대로 사용
  if (buttons !== undefined) return buttons;

  // 위험(D) 확인창의 확인 버튼은 위험 색으로 채움
  const confirmAction = type === "D" ? "delete" : undefined;

  return [
    { text: cancelText ?? "취소", value: false },
    {
      text: confirmText ?? "확인",
      value: true,
      variant: "fill",
      action: confirmAction,

      // 위험 색만 쓰고 삭제 아이콘은 붙이지 않음. 확인 문구가 삭제가 아닐 수 있음
      icon: null,
    },
  ];
}

/**
 * 창이 닫힌 뒤, 창을 열 때 포커스가 있던 요소로 포커스를 돌려준다.
 *
 * @param layer 닫힌 창
 * @param event Radix가 포커스를 돌려주기 전에 보내는 이벤트
 * @param event.preventDefault Radix의 기본 포커스 복원을 막는 함수
 */
function restoreFocus(layer: LayerItemType, event: Event) {
  // Radix의 기본 동작은 사용하지 않음. 창이 여러 개 겹치면 돌아갈 곳이 섞이기 때문
  event.preventDefault();

  const isOpen = useLayerModalStore
    .getState()
    .layerList.some((item) => item.id === layer.id);

  // 개발 모드(StrictMode)에서는 열자마자 한 번 호출됨. 아직 열려 있으면 포커스를 그대로 둠
  if (isOpen) return;

  // 창이 열린 동안 화면이 바뀌어 그 요소가 사라진 경우는 돌려줄 곳이 없음
  if (layer.focusElement?.isConnected) {
    layer.focusElement.focus();
  }
}

/**
 * 창이 바깥 클릭과 Esc로 닫히지 않게 막는다.
 *
 * @param event Radix가 창을 닫기 전에 보내는 이벤트
 * @param event.preventDefault 창 닫기를 막는 함수
 */
function preventClose(event: Event) {
  event.preventDefault();
}

/**
 * 창을 끌어 옮기는 기능을 제공한다. 손잡이 요소에 `dragHandleProps`를 붙여 쓴다.
 *
 * 창이 화면 밖으로 나가지 않게 막고, 모바일 화면(태블릿 포함)에서는 옮기지 않는다.
 * 화면 크기가 바뀌면 가운데로 돌아간다.
 *
 * @param windowRef 옮길 창 요소
 * @param draggable 옮길 수 있는지 여부
 * @returns 옮긴 거리와 손잡이에 붙일 속성
 * - `offset`: 가운데에서 옮긴 거리. `x`, `y`(px)
 * - `dragHandleProps`: 손잡이 요소에 붙일 포인터 이벤트 처리 함수와 클래스
 */
function useLayerDrag(
  windowRef: RefObject<HTMLDivElement | null>,
  draggable: boolean,
) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const { isMobile } = useDevice();

  /** 끌어 옮기는 중이면 시작한 순간의 위치. 아니면 `null` */
  const dragStartRef = useRef<DragStartType | null>(null);

  useEffect(() => {
    /**
     * 화면 크기가 바뀌면 옮긴 거리를 버리고 가운데로 돌아간다. 창이 화면 밖에 남지 않게 하기 위함이다.
     */
    function handleResizeWindow() {
      setOffset({ x: 0, y: 0 });
    }

    window.addEventListener("resize", handleResizeWindow);

    return () => window.removeEventListener("resize", handleResizeWindow);
  }, []);

  /**
   * 손잡이를 누르면 끌어 옮기기를 시작한다.
   *
   * @param event 포인터 이벤트
   */
  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    const windowElement = windowRef.current;
    const isMainButton = event.button === 0;

    // 손잡이 안의 X 버튼을 누른 경우는 옮기지 않고 버튼이 동작하게 둠
    const isOnButton =
      event.target instanceof Element &&
      event.target.closest("button") !== null;

    const canStart =
      draggable &&
      !isMobile &&
      isMainButton &&
      !isOnButton &&
      windowElement !== null;

    if (!canStart) return;

    // 포인터가 손잡이 밖으로 빠르게 나가도 계속 따라오도록 포인터를 붙잡음
    event.currentTarget.setPointerCapture(event.pointerId);

    dragStartRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      offsetX: offset.x,
      offsetY: offset.y,
      rect: windowElement.getBoundingClientRect(),
    };
  }

  /**
   * 포인터를 따라 창을 옮긴다. 창이 화면 밖으로 나가지 않게 맞춘다.
   *
   * @param event 포인터 이벤트
   */
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const dragStart = dragStartRef.current;

    // 끌어 옮기는 중이 아니면 무시
    if (dragStart === null) return;

    const { rect } = dragStart;

    // 창이 화면보다 크면 왼쪽·위 끝에 맞춤
    const maxLeft = Math.max(0, window.innerWidth - rect.width);
    const maxTop = Math.max(0, window.innerHeight - rect.height);

    const nextLeft = getNumberInRange(
      rect.left + event.clientX - dragStart.pointerX,
      0,
      maxLeft,
    );
    const nextTop = getNumberInRange(
      rect.top + event.clientY - dragStart.pointerY,
      0,
      maxTop,
    );

    setOffset({
      x: dragStart.offsetX + nextLeft - rect.left,
      y: dragStart.offsetY + nextTop - rect.top,
    });
  }

  /**
   * 포인터를 떼면 끌어 옮기기를 끝낸다.
   */
  function handlePointerUp() {
    dragStartRef.current = null;
  }

  // 옮길 수 있을 때만 이동 커서를 보여주고, 끄는 동안 글자가 선택되거나 화면이 스크롤되지 않게 함
  const dragHandleClass = draggable
    ? "cursor-move touch-none select-none max-md:cursor-auto"
    : "";

  return {
    offset,
    dragHandleProps: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerUp,
      className: dragHandleClass,
    },
  };
}

/**
 * 알림창 또는 확인창 하나를 그린다.
 *
 * @param props 창 정보
 * @param props.layer 그릴 알림창 또는 확인창
 * @param props.topmost 맨 위 창인지 여부
 */
function MessageLayerWindow({
  layer,
  topmost,
}: LayerWindowProps<MessageLayerItemType>) {
  const { options } = layer;

  // 종류를 정하지 않으면 알림창은 정보(I), 확인창은 주의(W)
  const defaultType: LayerTypeType = layer.kind === "alert" ? "I" : "W";
  const type = options.type ?? defaultType;
  const iconName = options.icon ?? TYPE_ICON[type];
  const buttonList = buildMessageButtonList(layer, type);

  const windowRef = useRef<HTMLDivElement>(null);
  const buttonGroupRef = useRef<HTMLDivElement>(null);
  const { offset, dragHandleProps } = useLayerDrag(
    windowRef,
    options.draggable ?? true,
  );

  const sizeClass = getMessageSizeClass(layer);
  const windowStyle = buildWindowStyle(offset, options.width);

  /**
   * 창이 열리면 첫 번째 버튼에 포커스를 준다. 알림창은 확인 버튼, 확인창은 기본으로 취소 버튼이다.
   *
   * @param event Radix가 포커스를 옮기기 전에 보내는 이벤트
   */
  function handleOpenAutoFocus(event: Event) {
    event.preventDefault();
    buttonGroupRef.current?.querySelector("button")?.focus();
  }

  /**
   * 창이 닫히면 창을 열 때의 요소로 포커스를 돌려준다.
   *
   * @param event Radix가 포커스를 돌려주기 전에 보내는 이벤트
   */
  function handleCloseAutoFocus(event: Event) {
    restoreFocus(layer, event);
  }

  /**
   * X 버튼을 누르면 결과 없이(`null`) 닫는다.
   */
  function handleClose() {
    layer.close(null);
  }

  /**
   * 버튼을 누르면 그 버튼의 값으로 닫는다.
   *
   * @param value 누른 버튼의 값
   */
  function handleClickButton(value: ConfirmButtonValueType) {
    // 알림창의 버튼은 하나뿐이고 결과는 항상 true
    if (layer.kind === "alert") {
      layer.close(true);
      return;
    }

    layer.close(value);
  }

  return (
    // 열고 닫는 것은 layerModalStore의 목록이 정함. 목록에 있는 동안 항상 열린 상태
    <Dialog.Root open>
      <Dialog.Portal>
        {/* 어두운 배경은 맨 위 창 뒤에 하나만 */}
        {topmost && (
          <Dialog.Overlay className="fixed inset-0 z-90 animate-fade-in bg-scrim" />
        )}

        <Dialog.Content
          ref={windowRef}
          role="alertdialog"
          style={windowStyle}
          className={`${WINDOW_CLASS} ${sizeClass} ${MESSAGE_MOBILE_CLASS} p-6 ${options.className ?? ""}`}
          onOpenAutoFocus={handleOpenAutoFocus}
          onCloseAutoFocus={handleCloseAutoFocus}
          onEscapeKeyDown={preventClose}
          onInteractOutside={preventClose}
        >
          {/* 끌어 옮기는 손잡이. 아이콘과 제목 영역이고, 본문은 글자를 복사할 수 있게 뺌 */}
          <div
            {...dragHandleProps}
            className={`shrink-0 pr-8 ${dragHandleProps.className}`}
          >
            <div
              className={`mb-3.5 grid size-11 place-items-center rounded-layer-icon ${TYPE_ICON_CLASS[type]}`}
            >
              <Icon name={iconName} size="xl" />
            </div>

            {/* 제목이 없어도 화면 낭독기가 창의 이름을 읽도록 종류 이름을 숨겨 둠 */}
            {options.title ? (
              <Dialog.Title className="mb-1.5 text-layer-title font-bold">
                {options.title}
              </Dialog.Title>
            ) : (
              <Dialog.Title className="sr-only">
                {TYPE_LABEL[type]}
              </Dialog.Title>
            )}
          </div>

          {/* 본문에 목록 같은 블록 요소가 올 수 있으므로 p 대신 div로 그림 */}
          <Dialog.Description asChild>
            <div className="min-h-0 overflow-auto text-layer-body whitespace-pre-line text-text-muted">
              {layer.message}
            </div>
          </Dialog.Description>

          <ButtonGroup
            ref={buttonGroupRef}
            align="right"
            className="mt-5.5 shrink-0"
          >
            {buttonList.map((button) => (
              <Button
                key={String(button.value)}
                variant={button.variant}
                action={button.action}
                icon={button.icon}
                onClick={() => handleClickButton(button.value)}
              >
                {button.text}
              </Button>
            ))}
          </ButtonGroup>

          {/* X 버튼 위치. Button은 스피너 때문에 relative라 absolute를 직접 붙이지 않고 감쌈 */}
          <div className="absolute top-4 right-4">
            <Button
              variant="ghost"
              size="sm"
              icon="x"
              aria-label="닫기"
              onClick={handleClose}
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/**
 * 업무 팝업 하나를 그린다. 머리글(제목, X 버튼)은 여기서 그리고, 본문은 팝업 컴포넌트가 그린다.
 *
 * @param props 창 정보
 * @param props.layer 그릴 업무 팝업
 * @param props.topmost 맨 위 창인지 여부
 */
function PopupLayerWindow({
  layer,
  topmost,
}: LayerWindowProps<PopupLayerItemType>) {
  const { options } = layer;

  // 화면을 가득 채우는 팝업은 옮길 곳이 없으므로 옮기지 않음
  const draggable = (options.draggable ?? true) && options.size !== "full";

  const windowRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const { offset, dragHandleProps } = useLayerDrag(windowRef, draggable);

  const sizeClass = getPopupSizeClass(layer);
  const windowStyle = buildWindowStyle(offset, options.width, options.height);

  /**
   * 팝업이 열리면 첫 입력칸에 포커스를 준다. 입력칸이 없으면 창에 준다.
   *
   * @param event Radix가 포커스를 옮기기 전에 보내는 이벤트
   */
  function handleOpenAutoFocus(event: Event) {
    event.preventDefault();

    const firstInput =
      bodyRef.current?.querySelector<HTMLElement>(FIRST_INPUT_SELECTOR);

    // 입력칸이 없는 팝업(안내, 목록 보기)은 창 자체에 포커스
    if (firstInput) {
      firstInput.focus();
      return;
    }

    windowRef.current?.focus();
  }

  /**
   * 팝업이 닫히면 팝업을 열 때의 요소로 포커스를 돌려준다.
   *
   * @param event Radix가 포커스를 돌려주기 전에 보내는 이벤트
   */
  function handleCloseAutoFocus(event: Event) {
    restoreFocus(layer, event);
  }

  /**
   * X 버튼을 누르면 결과 없이(`null`) 닫는다.
   */
  function handleClose() {
    layer.close(null);
  }

  return (
    // 열고 닫는 것은 layerModalStore의 목록이 정함. 목록에 있는 동안 항상 열린 상태
    <Dialog.Root open>
      <Dialog.Portal>
        {/* 어두운 배경은 맨 위 창 뒤에 하나만 */}
        {topmost && (
          <Dialog.Overlay className="fixed inset-0 z-90 animate-fade-in bg-scrim" />
        )}

        <Dialog.Content
          ref={windowRef}
          // 팝업은 설명 문구가 없으므로 Radix의 설명 연결을 끔
          aria-describedby={undefined}
          style={windowStyle}
          className={`${WINDOW_CLASS} ${sizeClass} ${POPUP_MOBILE_CLASS} ${options.className ?? ""}`}
          onOpenAutoFocus={handleOpenAutoFocus}
          onCloseAutoFocus={handleCloseAutoFocus}
          onEscapeKeyDown={preventClose}
          onInteractOutside={preventClose}
        >
          {/* 머리글. 끌어 옮기는 손잡이 */}
          <div
            {...dragHandleProps}
            className={`flex shrink-0 items-center gap-3 border-b border-border py-3.5 pr-4 pl-6 ${dragHandleProps.className}`}
          >
            <Dialog.Title className="min-w-0 flex-1 truncate text-layer-title font-bold">
              {options.title}
            </Dialog.Title>
            <Button
              variant="ghost"
              size="sm"
              icon="x"
              aria-label="닫기"
              onClick={handleClose}
            />
          </div>

          {/* 본문. 길면 이 영역만 스크롤되고 머리글은 고정 */}
          <div ref={bodyRef} className="min-h-0 flex-1 overflow-auto">
            {/* 하단 버튼 영역이 있으면 아래 여백은 그 영역이 대신함 */}
            <div className="px-6 pt-5 pb-6 has-data-popup-layer-footer:pb-0">
              {layer.content}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/**
 * 열려 있는 알림창, 확인창, 업무 팝업을 모두 그린다. 나중에 연 창이 위에 놓인다.
 *
 * `main.tsx`에 한 번만 둔다. 여는 것은 `alertLayer()`, `confirmLayer()`, `popupLayer()`로 한다.
 */
export function LayerModal() {
  const layerList = useLayerModalStore((state) => state.layerList);
  const topLayerId = layerList.at(-1)?.id;

  return layerList.map((layer) => {
    const isTop = layer.id === topLayerId;

    // 업무 팝업은 머리글과 본문 구조가 달라 따로 그림
    if (layer.kind === "popup") {
      return <PopupLayerWindow key={layer.id} layer={layer} topmost={isTop} />;
    }

    return <MessageLayerWindow key={layer.id} layer={layer} topmost={isTop} />;
  });
}

/**
 * 업무 팝업의 하단 버튼 영역을 그린다. 팝업 본문의 맨 아래에 둔다.
 *
 * 본문이 길어 스크롤돼도 창 아래에 붙어 있고, 버튼은 오른쪽에 8px 간격으로 놓인다.
 *
 * @param props 영역 속성
 * @param props.children 하단에 둘 버튼
 *
 * @example
 * <PopupLayerFooter>
 *   <Button action="cancel" onClick={handleClickCancel}>취소</Button>
 *   <Button action="save" onClick={handleSave}>저장</Button>
 * </PopupLayerFooter>
 */
export function PopupLayerFooter({ children }: PopupLayerFooterProps) {
  return (
    // 본문의 좌우 여백(px-6)을 넘어 창 너비를 채우도록 바깥 여백을 음수로 둠
    <div
      data-popup-layer-footer
      className="sticky bottom-0 -mx-6 mt-6 border-t border-border bg-surface px-6 py-4"
    >
      <ButtonGroup align="right">{children}</ButtonGroup>
    </div>
  );
}
