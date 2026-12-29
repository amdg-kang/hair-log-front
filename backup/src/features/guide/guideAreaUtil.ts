/**
 * 화면을 흉내 낸 그림의 영역과 그 영역을 설명하는 표의 행을 잇는 바로가기 대상 이름을 만드는 함수를 제공한다.
 *
 * 그림의 영역과 표의 행에는 같은 그림 이름(`group`)과 번호(`no`)로 바로가기 대상을 붙인다.
 * 영역 번호(`GuideAreaNo`)가 이 이름으로 서로 옮겨 간다.
 */
import { GUIDE_TARGET_ATTR } from "@/features/guide/GuidePage";

/** 바로가기로 옮겨 온 행과 영역이 Header·메뉴 탭에 가리지 않게 두는 위쪽 여백 */
const AREA_SCROLL_CLASS = "scroll-mt-32 lg:scroll-mt-48";

/**
 * 그림의 영역의 바로가기 대상 이름을 만든다.
 *
 * @param group 그림 이름. 한 화면에 그림이 여럿이면 그림마다 다르게 줌 (예: `component`)
 * @param no 영역 번호
 * @returns 바로가기 대상 이름 (예: `area-component-3`)
 */
export function getAreaTarget(group: string, no: number) {
  return `area-${group}-${no}`;
}

/**
 * 표의 행의 바로가기 대상 이름을 만든다.
 *
 * @param group 그림 이름
 * @param no 영역 번호
 * @returns 바로가기 대상 이름 (예: `area-row-component-3`)
 */
export function getAreaRowTarget(group: string, no: number) {
  return `area-row-${group}-${no}`;
}

/**
 * 그림의 영역 요소에 펼칠 속성을 만든다. 영역의 클래스는 이 속성의 `className` 뒤에 이어 붙인다.
 *
 * @param group 그림 이름
 * @param no 영역 번호
 * @returns 영역 요소의 속성
 * - `data-guide-target`: 바로가기 대상 이름
 * - `className`: 옮겨 왔을 때의 위쪽 여백 클래스
 */
export function getAreaProps(group: string, no: number) {
  return {
    [GUIDE_TARGET_ATTR]: getAreaTarget(group, no),
    className: AREA_SCROLL_CLASS,
  };
}

/**
 * 표의 행(`<tr>`)에 펼칠 속성을 만든다.
 *
 * @param group 그림 이름
 * @param no 영역 번호
 * @returns 행의 속성
 * - `data-guide-target`: 바로가기 대상 이름
 * - `className`: 옮겨 왔을 때의 위쪽 여백 클래스
 */
export function getAreaRowProps(group: string, no: number) {
  return {
    [GUIDE_TARGET_ATTR]: getAreaRowTarget(group, no),
    className: AREA_SCROLL_CLASS,
  };
}
