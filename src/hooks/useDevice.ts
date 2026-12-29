/**
 * 화면이 PC인지 모바일인지 읽는 훅(`useDevice`)과, 가이드 예제의 모바일 미리보기가 쓰는 표시(`MobilePreviewContext`)를 제공한다.
 *
 * 스크립트로 PC·모바일을 나눌 때는 모두 이 훅을 쓴다. 판단 기준을 바꿀 때 이 파일만 고치게 하기 위해서다.
 * 모양은 Tailwind의 `lg:` 클래스로 나누고, 이 훅과 같은 기준 폭(`--breakpoint-lg`)을 쓴다.
 * 태블릿은 모바일로 본다.
 *
 * 화면 모드는 창 폭으로 정하므로, PC 화면 안에 그린 가이드 예제의 모바일 상자 안에서도 PC로 나온다.
 * 예제 카드가 모바일 상자를 `MobilePreviewContext`로 감싸면, 그 안에서는 이 훅이 모바일로 돌려준다.
 */
import { createContext, useContext } from "react";
import { useLayoutStore } from "@/components/layout/layoutStore";

/** 화면 모드 */
export type DeviceType = {
  /** PC 화면인지 여부. 폭이 `--breakpoint-lg`(1024px) 이상 */
  isPC: boolean;

  /** 모바일 화면인지 여부. PC보다 좁은 화면(태블릿 포함) */
  isMobile: boolean;
};

/** 가이드 예제의 모바일 미리보기 상자 안인지 여부. 예제 카드가 모바일 상자를 감싸 `true`로 넘김 */
export const MobilePreviewContext = createContext(false);

/**
 * 화면이 PC인지 모바일인지 읽는다. 가이드 예제의 모바일 미리보기 상자 안이면 창 폭과 상관없이 모바일로 본다.
 *
 * @returns 화면 모드
 * - `isPC`: PC 화면인지 여부
 * - `isMobile`: 모바일 화면인지 여부 (태블릿 포함)
 */
export function useDevice(): DeviceType {
  const isPreviewMobile = useContext(MobilePreviewContext);
  const isMobileWidth = useLayoutStore((state) => state.isMobile);
  const isMobile = isPreviewMobile || isMobileWidth;

  return { isPC: !isMobile, isMobile };
}
