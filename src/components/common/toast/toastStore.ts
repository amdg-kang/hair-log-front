/**
 * 화면 아래에 잠깐 떴다 사라지는 토스트의 상태와, 이를 띄우는 `toast()`를 제공한다.
 *
 * 토스트는 `Toast` 컴포넌트가 그린다. 한 번에 하나만 보이고, 떠 있는 동안 새로 부르면 새 내용으로 바뀐다.
 */
import { create } from "zustand";
import type { LayerTypeType } from "@/components/common/layerModal/layerModalStore";

/** `toast()`의 옵션 */
export type ToastOptions = {
  /** 종류(`I` 정보, `S` 성공, `W` 주의, `D` 위험). 아이콘과 색을 정함. 기본 `S` */
  type?: LayerTypeType;

  /** 아이콘을 바꿀 때 쓰는 Lucide 아이콘 이름. 기본은 `type`에 따름 */
  icon?: string;

  /** 떠 있는 시간(ms). 기본 2200 */
  duration?: number;
};

/** 토스트의 상태 */
type ToastState = {
  /** 보여줄 문구 */
  message: string;

  /** 종류 */
  type: LayerTypeType;

  /** 아이콘을 바꿀 때 쓰는 Lucide 아이콘 이름. 없으면 `type`에 따름 */
  icon: string | undefined;

  /** 표시 여부 */
  isVisible: boolean;
};

/** 기본으로 떠 있는 시간(ms) */
const DEFAULT_DURATION = 2200;

/** 닫기를 예약한 타이머. 예약이 없으면 `undefined` */
let hideTimer: ReturnType<typeof setTimeout> | undefined;

/**
 * 토스트의 상태. `Toast` 컴포넌트가 읽음.
 *
 * 화면에서는 이 store를 직접 쓰지 않고 `toast()`를 사용.
 */
export const useToastStore = create<ToastState>(() => ({
  message: "",
  type: "S",
  icon: undefined,
  isVisible: false,
}));

/**
 * 화면 아래에 토스트를 띄운다. 정해진 시간이 지나면 저절로 사라진다.
 *
 * 떠 있는 동안 다시 부르면 내용을 바꾸고 시간을 처음부터 다시 센다.
 *
 * @param message 보여줄 문구
 * @param options 옵션
 * @param options.type 종류(`I` 정보, `S` 성공, `W` 주의, `D` 위험). 기본 `S`
 * @param options.icon 아이콘을 바꿀 때 쓰는 Lucide 아이콘 이름
 * @param options.duration 떠 있는 시간(ms). 기본 2200
 *
 * @example
 * toast("메뉴를 저장했어요");
 * toast("변경한 내용이 없어요", { type: "W" });
 */
export function toast(message: string, options: ToastOptions = {}) {
  // 앞의 토스트가 아직 떠 있으면 그 닫기 예약을 취소하고 새 시간으로 다시 셈
  clearTimeout(hideTimer);

  useToastStore.setState({
    message,
    type: options.type ?? "S",
    icon: options.icon,
    isVisible: true,
  });

  hideTimer = setTimeout(() => {
    hideTimer = undefined;

    // 사라지는 동안 크기가 바뀌지 않도록 문구는 그대로 두고 표시만 끔
    useToastStore.setState({ isVisible: false });
  }, options.duration ?? DEFAULT_DURATION);
}
