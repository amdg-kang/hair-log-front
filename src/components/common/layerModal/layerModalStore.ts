/**
 * 알림창, 확인창, 업무 팝업의 상태와, 이를 여는 `alertLayer()`, `confirmLayer()`, `popupLayer()`를 제공한다.
 *
 * 창은 `LayerModal` 컴포넌트가 그린다. 여러 창이 열리면 나중에 연 창이 위에 놓인다.
 */
import { createElement } from "react";
import type { ComponentType, ReactElement, ReactNode } from "react";
import { create } from "zustand";
import type {
  ButtonActionType,
  ButtonVariantType,
} from "@/components/common/Button";

/**
 * 알림·확인창의 종류. 아이콘과 색을 정함.
 *
 * - `I`: 정보 (파랑)
 * - `S`: 성공 (초록)
 * - `W`: 주의 (주황)
 * - `D`: 위험, 오류 (빨강). 삭제 확인도 여기에 해당
 */
export type LayerTypeType = "I" | "S" | "W" | "D";

/** 알림·확인창의 크기 단계. `xs` 280px, `sm` 320px, `md` 400px, `lg` 520px, `xl` 640px */
export type MessageLayerSizeType = "xs" | "sm" | "md" | "lg" | "xl";

/**
 * 업무 팝업의 크기 단계.
 *
 * `xs` 360px, `sm` 480px, `md` 720px, `lg` 960px, `xl` 1200px, `full` 화면에서 사방 24px만 남김
 */
export type PopupLayerSizeType = "xs" | "sm" | "md" | "lg" | "xl" | "full";

/** 확인창 버튼을 눌렀을 때 돌려주는 값 */
export type ConfirmButtonValueType = string | number | boolean;

/** 확인창의 `buttons`에 넣는 버튼 하나 */
export type ConfirmButtonType = {
  /** 버튼 글자 */
  text: string;

  /** 눌렀을 때 돌려줄 값 */
  value: ConfirmButtonValueType;

  /** 모양. 기본 `line` */
  variant?: Exclude<ButtonVariantType, "ghost">;

  /** 작업의 종류. 기본 아이콘을 붙이고, `delete`면 위험 색 */
  action?: ButtonActionType;

  /** 글자 앞에 둘 Lucide 아이콘 이름. `null`이면 `action`의 기본 아이콘도 두지 않음 */
  icon?: string | null;
};

/** `alertLayer()`의 옵션 */
export type AlertLayerOptions = {
  /** 제목. 없으면 본문만 표시 */
  title?: string;

  /** 종류. 기본 `I` */
  type?: LayerTypeType;

  /** 아이콘을 바꿀 때 쓰는 Lucide 아이콘 이름. 기본은 `type`에 따름 */
  icon?: string;

  /** 버튼 글자. 기본 `확인` */
  confirmText?: string;

  /** 크기 단계. 없으면 내용에 맞춤 (최소 320px, 최대 480px) */
  size?: MessageLayerSizeType;

  /** 너비. 숫자는 px. 있으면 `size` 무시 */
  width?: number | string;

  /** 끌어 옮길 수 있는지 여부. 기본 `true` */
  draggable?: boolean;

  /** 창에 붙일 클래스. 크기는 `size`, `width`로 정하고 이것으로 바꾸지 않음 */
  className?: string;

  /** 닫힌 뒤 실행할 함수. 버튼을 누르면 `true`, X로 닫으면 `null`을 받음 */
  callback?: (result: true | null) => void;
};

/** `confirmLayer()`의 옵션 */
export type ConfirmLayerOptions = {
  /** 제목. 없으면 본문만 표시 */
  title?: string;

  /** 종류. 기본 `W`. `D`면 기본 확인 버튼이 위험 색 */
  type?: LayerTypeType;

  /** 아이콘을 바꿀 때 쓰는 Lucide 아이콘 이름. 기본은 `type`에 따름 */
  icon?: string;

  /** 기본 확인 버튼의 글자. 기본 `확인`. `buttons`가 있으면 무시 */
  confirmText?: string;

  /** 기본 취소 버튼의 글자. 기본 `취소`. `buttons`가 있으면 무시 */
  cancelText?: string;

  /** 버튼을 직접 정할 때 쓰는 버튼 목록. 배열 순서대로 왼쪽부터 놓임 */
  buttons?: ConfirmButtonType[];

  /** 크기 단계. 없으면 내용에 맞춤 (최소 320px, 최대 480px) */
  size?: MessageLayerSizeType;

  /** 너비. 숫자는 px. 있으면 `size` 무시 */
  width?: number | string;

  /** 끌어 옮길 수 있는지 여부. 기본 `true` */
  draggable?: boolean;

  /** 창에 붙일 클래스. 크기는 `size`, `width`로 정하고 이것으로 바꾸지 않음 */
  className?: string;

  /** 닫힌 뒤 실행할 함수. 누른 버튼의 `value`, X로 닫으면 `null`을 받음 */
  callback?: (result: ConfirmButtonValueType | null) => void;
};

/**
 * `popupLayer()`의 옵션.
 *
 * `TData`는 팝업에 넘길 값, `TResult`는 팝업이 돌려줄 값의 타입. 팝업 컴포넌트에서 자동으로 정해짐
 */
export type PopupLayerOptions<TData, TResult> = {
  /** 머리글 제목 */
  title: string;

  /** 팝업에 넘길 값. 팝업이 `data`를 받으면 반드시 넘김 */
  data?: TData;

  /** 크기 단계. 없으면 내용에 맞춤 (최소 360px, 최대 화면 - 48px) */
  size?: PopupLayerSizeType;

  /** 너비. 숫자는 px. 있으면 `size` 무시 */
  width?: number | string;

  /** 높이. 숫자는 px. 없으면 내용에 맞춤 */
  height?: number | string;

  /** 머리글을 잡고 끌어 옮길 수 있는지 여부. 기본 `true` */
  draggable?: boolean;

  /** 창에 붙일 클래스. 크기는 `size`, `width`, `height`로 정하고 이것으로 바꾸지 않음 */
  className?: string;

  /** 닫힌 뒤 실행할 함수. 팝업이 넘긴 값, 값 없이 닫으면 `null`을 받음 */
  callback?: (result: TResult | null) => void;
};

/**
 * 업무 팝업 컴포넌트가 받는 props.
 *
 * @example
 * type UserSelectPopupProps = PopupLayerProps<{ roleCd: string }, User>;
 */
export type PopupLayerProps<TData = undefined, TResult = undefined> = {
  /** `popupLayer()`의 `data`로 넘겨받은 값 */
  data: TData;

  /** 팝업을 닫는 함수. 값을 넘기면 `popupLayer()`의 결과가 되고, 없으면 결과는 `null` */
  close: (result?: TResult) => void;
};

/** 열려 있는 알림창 하나. `layerModalStore`가 만들고 `LayerModal`이 그림 */
export type AlertLayerItemType = {
  /** 창 id */
  id: string;

  /** 창 종류 */
  kind: "alert";

  /** 본문 */
  message: ReactNode;

  /** 연 쪽이 넘긴 옵션 */
  options: AlertLayerOptions;

  /** 창을 열 때 포커스가 있던 요소. 닫은 뒤 이 요소로 포커스를 돌려줌 */
  focusElement: HTMLElement | null;

  /** 창을 닫고 결과를 돌려주는 함수 */
  close: (result: true | null) => void;
};

/** 열려 있는 확인창 하나. `layerModalStore`가 만들고 `LayerModal`이 그림 */
export type ConfirmLayerItemType = {
  /** 창 id */
  id: string;

  /** 창 종류 */
  kind: "confirm";

  /** 본문 */
  message: ReactNode;

  /** 연 쪽이 넘긴 옵션 */
  options: ConfirmLayerOptions;

  /** 창을 열 때 포커스가 있던 요소. 닫은 뒤 이 요소로 포커스를 돌려줌 */
  focusElement: HTMLElement | null;

  /** 창을 닫고 결과를 돌려주는 함수 */
  close: (result: ConfirmButtonValueType | null) => void;
};

/** 열려 있는 업무 팝업 하나. `layerModalStore`가 만들고 `LayerModal`이 그림 */
export type PopupLayerItemType = {
  /** 창 id */
  id: string;

  /** 창 종류 */
  kind: "popup";

  /** 팝업 컴포넌트에 `data`, `close`를 넣어 만든 요소 */
  content: ReactElement;

  /** 연 쪽이 넘긴 옵션 중 창 모양에 쓰는 것 */
  options: Omit<PopupLayerOptions<unknown, unknown>, "data" | "callback">;

  /** 창을 열 때 포커스가 있던 요소. 닫은 뒤 이 요소로 포커스를 돌려줌 */
  focusElement: HTMLElement | null;

  /** 결과 없이 창을 닫는 함수. X 버튼과 전체 닫기에서 씀 */
  close: (result: null) => void;
};

/** 열려 있는 레이어 하나 */
export type LayerItemType =
  AlertLayerItemType | ConfirmLayerItemType | PopupLayerItemType;

/** 레이어의 상태 */
type LayerModalState = {
  /** 열려 있는 창 목록. 뒤에 있을수록 위에 놓인 창 */
  layerList: LayerItemType[];
};

/**
 * 레이어의 상태. `LayerModal`, `LoadingBar` 컴포넌트가 읽음.
 *
 * 화면에서는 이 store를 직접 쓰지 않고 `alertLayer()`, `confirmLayer()`, `popupLayer()`를 사용.
 */
export const useLayerModalStore = create<LayerModalState>(() => ({
  layerList: [],
}));

/**
 * 지금 포커스가 있는 요소를 찾는다. 창을 닫은 뒤 이 요소로 포커스를 돌려주기 위해 쓴다.
 *
 * @returns 포커스가 있는 요소. 없으면 `null`
 */
function findFocusElement() {
  const activeElement = document.activeElement;

  // 포커스가 없으면 body가 잡히므로 돌려줄 곳이 없는 것으로 처리
  if (!(activeElement instanceof HTMLElement)) return null;
  if (activeElement === document.body) return null;

  return activeElement;
}

/**
 * 창을 목록 맨 뒤(맨 위)에 추가한다.
 *
 * @param layer 추가할 창
 */
function addLayer(layer: LayerItemType) {
  const { layerList } = useLayerModalStore.getState();

  useLayerModalStore.setState({ layerList: [...layerList, layer] });
}

/**
 * 창을 목록에서 뺀다.
 *
 * @param id 뺄 창의 id
 * @returns 뺐으면 `true`. 이미 닫힌 창이면 `false`
 */
function deleteLayer(id: string) {
  const { layerList } = useLayerModalStore.getState();
  const hasLayer = layerList.some((layer) => layer.id === id);

  // 버튼을 빠르게 두 번 누르는 등 이미 닫힌 창. 결과를 두 번 돌려주지 않도록 알림
  if (!hasLayer) return false;

  useLayerModalStore.setState({
    layerList: layerList.filter((layer) => layer.id !== id),
  });

  return true;
}

/**
 * 알림창을 연다.
 *
 * @param message 본문. 문자열의 `\n`은 줄바꿈으로 표시. 강조가 필요하면 JSX도 넘길 수 있음
 * @param options 옵션
 * @param options.title 제목. 없으면 본문만 표시
 * @param options.type 종류(`I` 정보, `S` 성공, `W` 주의, `D` 위험). 기본 `I`
 * @param options.icon 아이콘을 바꿀 때 쓰는 Lucide 아이콘 이름
 * @param options.confirmText 버튼 글자. 기본 `확인`
 * @param options.size 크기 단계(`xs`, `sm`, `md`, `lg`, `xl`). 없으면 내용에 맞춤
 * @param options.width 너비. 숫자는 px. 있으면 `size` 무시
 * @param options.draggable 끌어 옮길 수 있는지 여부. 기본 `true`
 * @param options.className 창에 붙일 클래스
 * @param options.callback 닫힌 뒤 실행할 함수. 돌려주는 값과 같은 값을 받음
 * @returns 버튼을 누르면 `true`, X로 닫으면 `null`
 *
 * @example
 * await alertLayer("저장했습니다.", { type: "S" });
 */
export function alertLayer(
  message: ReactNode,
  options: AlertLayerOptions = {},
) {
  return new Promise<true | null>((resolve) => {
    const id = crypto.randomUUID();

    /**
     * 창을 닫고 결과를 돌려준다.
     *
     * @param result 버튼을 누르면 `true`, X로 닫으면 `null`
     */
    function close(result: true | null) {
      // 이미 닫힌 창이면 결과를 다시 돌려주지 않음
      if (!deleteLayer(id)) return;

      resolve(result);
      options.callback?.(result);
    }

    addLayer({
      id,
      kind: "alert",
      message,
      options,
      focusElement: findFocusElement(),
      close,
    });
  });
}

/**
 * 확인창을 연다.
 *
 * @param message 본문. 문자열의 `\n`은 줄바꿈으로 표시. 강조가 필요하면 JSX도 넘길 수 있음
 * @param options 옵션
 * @param options.title 제목. 없으면 본문만 표시
 * @param options.type 종류(`I` 정보, `S` 성공, `W` 주의, `D` 위험). 기본 `W`
 * @param options.icon 아이콘을 바꿀 때 쓰는 Lucide 아이콘 이름
 * @param options.confirmText 기본 확인 버튼의 글자. 기본 `확인`
 * @param options.cancelText 기본 취소 버튼의 글자. 기본 `취소`
 * @param options.buttons 버튼을 직접 정할 때 쓰는 버튼 목록. 있으면 `confirmText`, `cancelText` 무시
 * @param options.buttons[].text 버튼 글자
 * @param options.buttons[].value 눌렀을 때 돌려줄 값
 * @param options.buttons[].variant 모양(`line`, `fill`, `soft`). 기본 `line`
 * @param options.buttons[].action 작업의 종류. 기본 아이콘을 붙이고, `delete`면 위험 색
 * @param options.buttons[].icon 글자 앞에 둘 아이콘 이름. `null`이면 `action`의 기본 아이콘도 두지 않음
 * @param options.size 크기 단계(`xs`, `sm`, `md`, `lg`, `xl`). 없으면 내용에 맞춤
 * @param options.width 너비. 숫자는 px. 있으면 `size` 무시
 * @param options.draggable 끌어 옮길 수 있는지 여부. 기본 `true`
 * @param options.className 창에 붙일 클래스
 * @param options.callback 닫힌 뒤 실행할 함수. 돌려주는 값과 같은 값을 받음
 * @returns 누른 버튼의 `value`(기본 버튼은 확인 `true`, 취소 `false`). X로 닫으면 `null`
 *
 * @example
 * const isConfirmed = await confirmLayer("하위 메뉴도 함께 삭제됩니다.", {
 *   title: "메뉴를 삭제할까요?",
 *   type: "D",
 *   icon: "trash",
 *   confirmText: "삭제",
 * });
 * if (!isConfirmed) return;
 */
export function confirmLayer(
  message: ReactNode,
  options: ConfirmLayerOptions = {},
) {
  return new Promise<ConfirmButtonValueType | null>((resolve) => {
    const id = crypto.randomUUID();

    /**
     * 창을 닫고 결과를 돌려준다.
     *
     * @param result 누른 버튼의 `value`. X로 닫으면 `null`
     */
    function close(result: ConfirmButtonValueType | null) {
      // 이미 닫힌 창이면 결과를 다시 돌려주지 않음
      if (!deleteLayer(id)) return;

      resolve(result);
      options.callback?.(result);
    }

    addLayer({
      id,
      kind: "confirm",
      message,
      options,
      focusElement: findFocusElement(),
      close,
    });
  });
}

/**
 * 업무 팝업을 연다.
 *
 * 팝업 컴포넌트는 `PopupLayerProps`(`data`, `close`)를 받고, 하단 버튼은 `PopupLayerFooter` 안에 둔다.
 *
 * @param component 팝업 컴포넌트
 * @param options 옵션
 * @param options.title 머리글 제목
 * @param options.data 팝업에 넘길 값
 * @param options.size 크기 단계(`xs`, `sm`, `md`, `lg`, `xl`, `full`). 없으면 내용에 맞춤
 * @param options.width 너비. 숫자는 px. 있으면 `size` 무시
 * @param options.height 높이. 숫자는 px. 없으면 내용에 맞춤
 * @param options.draggable 머리글을 잡고 끌어 옮길 수 있는지 여부. 기본 `true`
 * @param options.className 창에 붙일 클래스
 * @param options.callback 닫힌 뒤 실행할 함수. 돌려주는 값과 같은 값을 받음
 * @returns 팝업이 `close(값)`으로 넘긴 값. X로 닫거나 값 없이 닫으면 `null`
 *
 * @example
 * const user = await popupLayer(UserSelectPopup, {
 *   title: "사용자 선택",
 *   size: "md",
 *   data: { roleCd: "ADMIN" },
 * });
 * if (user === null) return;
 */
export function popupLayer<TData, TResult>(
  component: ComponentType<PopupLayerProps<TData, TResult>>,
  options: PopupLayerOptions<TData, TResult>,
) {
  return new Promise<TResult | null>((resolve) => {
    const id = crypto.randomUUID();
    const { data, callback, ...viewOptions } = options;

    /**
     * 창을 닫고 결과를 돌려준다. 팝업 컴포넌트에 `close`로 넘어간다.
     *
     * @param result 팝업이 돌려줄 값. 없으면 `null`
     */
    function close(result?: TResult) {
      // 이미 닫힌 창이면 결과를 다시 돌려주지 않음
      if (!deleteLayer(id)) return;

      const finalResult = result ?? null;

      resolve(finalResult);
      callback?.(finalResult);
    }

    // data를 받지 않는 팝업은 data 없이 열므로 undefined가 들어갈 수 있음. 받는 팝업은 반드시 넘기는 것을 약속으로 둠
    const content = createElement(component, { data: data as TData, close });

    addLayer({
      id,
      kind: "popup",
      content,
      options: viewOptions,
      focusElement: findFocusElement(),
      close: () => close(),
    });
  });
}

/**
 * 열려 있는 창을 모두 결과 없이(`null`) 닫는다.
 *
 * 화면을 이동할 때 화면 틀에서 부른다. 화면에서는 쓰지 않는다.
 */
export function closeAllLayer() {
  const { layerList } = useLayerModalStore.getState();

  // 위에 있는 창부터 닫음
  [...layerList].reverse().forEach((layer) => layer.close(null));
}
