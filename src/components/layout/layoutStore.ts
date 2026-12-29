/**
 * 화면 틀의 상태(화면 모드, 왼쪽 메뉴 접힘, 모바일 전체 메뉴, 빠른 이동 창)와 이를 바꾸는 함수를 제공한다.
 */
import { create } from "zustand";

/**
 * PC 화면으로 보는 폭. Tailwind의 `lg`와 같은 CSS 변수(`--breakpoint-lg`, `theme.css`)에서 읽어 화면 배치와 기준을 맞춤.
 *
 * CSS를 읽지 못하면(전역 CSS보다 먼저 실행된 경우) 같은 값인 64rem
 */
const PC_MIN_WIDTH =
  getComputedStyle(document.documentElement)
    .getPropertyValue("--breakpoint-lg")
    .trim() || "64rem";

/** PC 화면으로 보는 폭의 미디어 쿼리 */
const PC_MEDIA_QUERY = `(min-width: ${PC_MIN_WIDTH})`;

/** 왼쪽 메뉴를 접었는지 저장하는 localStorage 키. 새로고침해도 유지 */
const LEFT_COLLAPSED_KEY = "aws.leftCollapsed";

/** 화면 틀의 상태 */
type LayoutState = {
  /** 모바일 화면인지 여부 (PC 폭보다 좁음, 태블릿 포함). 화면에서는 직접 읽지 않고 `useDevice()`로 읽음 */
  isMobile: boolean;

  /** PC 왼쪽 메뉴를 아이콘 레일로 접었는지 여부 */
  isLeftCollapsed: boolean;

  /** 모바일 전체 메뉴가 열렸는지 여부 */
  isMenuMOOpen: boolean;

  /** 빠른 이동 창이 열렸는지 여부 */
  isMenuSearchOpen: boolean;
};

/** PC 폭인지 알려 주는 브라우저 미디어 쿼리 */
const pcMedia = window.matchMedia(PC_MEDIA_QUERY);

/** 화면 틀의 상태. 화면 틀 부품이 읽음 */
export const useLayoutStore = create<LayoutState>(() => ({
  isMobile: !pcMedia.matches,
  isLeftCollapsed: localStorage.getItem(LEFT_COLLAPSED_KEY) === "Y",
  isMenuMOOpen: false,
  isMenuSearchOpen: false,
}));

// 창 폭이 바뀌어 모드가 바뀌면 반영. 모바일 전체 메뉴는 PC에서 쓰지 않으므로 닫음
pcMedia.addEventListener("change", (event) => {
  useLayoutStore.setState({ isMobile: !event.matches, isMenuMOOpen: false });
});

/**
 * PC 왼쪽 메뉴를 접거나 펼친다. 접은 상태는 저장해 새로고침해도 유지한다.
 */
export function toggleLeftCollapsed() {
  const isLeftCollapsed = !useLayoutStore.getState().isLeftCollapsed;

  useLayoutStore.setState({ isLeftCollapsed });
  localStorage.setItem(LEFT_COLLAPSED_KEY, isLeftCollapsed ? "Y" : "N");
}

/**
 * 모바일 전체 메뉴를 연다.
 */
export function openMenuMO() {
  useLayoutStore.setState({ isMenuMOOpen: true });
}

/**
 * 모바일 전체 메뉴를 닫는다.
 */
export function closeMenuMO() {
  useLayoutStore.setState({ isMenuMOOpen: false });
}

/**
 * 빠른 이동 창을 연다.
 */
export function openMenuSearch() {
  useLayoutStore.setState({ isMenuSearchOpen: true });
}

/**
 * 빠른 이동 창을 닫는다.
 */
export function closeMenuSearch() {
  useLayoutStore.setState({ isMenuSearchOpen: false });
}
