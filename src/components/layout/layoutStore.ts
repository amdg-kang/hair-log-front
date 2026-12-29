/**
 * 화면 틀의 상태(화면 모드)를 제공한다.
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

/** 화면 틀의 상태 */
type LayoutState = {
  /** 모바일 화면인지 여부 (PC 폭보다 좁음, 태블릿 포함). 화면에서는 직접 읽지 않고 `useDevice()`로 읽음 */
  isMobile: boolean;
};

/** PC 폭인지 알려 주는 브라우저 미디어 쿼리 */
const pcMedia = window.matchMedia(PC_MEDIA_QUERY);

/** 화면 틀의 상태. 화면 틀 부품이 읽음 */
export const useLayoutStore = create<LayoutState>(() => ({
  isMobile: !pcMedia.matches,
}));

// 창 폭이 바뀌어 모드가 바뀌면 반영
pcMedia.addEventListener("change", (event) => {
  useLayoutStore.setState({ isMobile: !event.matches });
});
