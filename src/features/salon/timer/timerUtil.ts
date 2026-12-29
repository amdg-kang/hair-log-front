/**
 * 시술 타이머의 상태를 정하는 함수를 제공한다.
 */
import type { ProgressRingColorType } from "@/components/common/ProgressRing";
import type { TimerType } from "@/features/salon/timer/timerType";

/** 곧 끝난다고 알리기 시작하는 남은 시간 (초) */
const ENDING_SEC = 180;

/** 끝날 때가 가까워졌다고 보는 남은 시간 (초) */
const NEAR_END_SEC = 360;

/** 좌석 번호. 새 시술에 이 순서로 빈 좌석을 줌 */
const SEAT_NO_LIST = ["04", "01", "02", "03"];

/**
 * 비어 있는 좌석을 찾는다.
 *
 * @param timerList 진행 중인 타이머 목록
 * @returns 좌석 번호. 빈 좌석이 없으면 `undefined`
 */
export function findEmptySeatNo(timerList: TimerType[]) {
  return SEAT_NO_LIST.find((seatNo) =>
    timerList.every((timer) => timer.seatNo !== seatNo),
  );
}

/**
 * 곧 끝나는 타이머인지 확인한다.
 *
 * @param timer 타이머
 * @param timer.remainSec 남은 시간 (초)
 * @returns 남은 시간이 3분 이하면 `true`
 */
export function isEndingTimer({ remainSec = 0 }: TimerType) {
  return remainSec <= ENDING_SEC;
}

/**
 * 남은 시간에 맞는 타이머 색을 고른다.
 *
 * @param timer 타이머
 * @param timer.remainSec 남은 시간 (초)
 * @returns 3분 이하면 `danger`, 6분 미만이면 `primary`, 그 밖은 `success`
 */
export function getTimerColor(timer: TimerType): ProgressRingColorType {
  const { remainSec = 0 } = timer;

  // 곧 끝나는 타이머를 가장 먼저 눈에 띄게 함
  if (isEndingTimer(timer)) return "danger";

  // 끝날 때가 가까워짐
  if (remainSec < NEAR_END_SEC) return "primary";

  return "success";
}

/**
 * 타이머의 지금 단계를 보여줄 문구를 고른다.
 *
 * @param timer 타이머
 * @param timer.remainSec 남은 시간 (초)
 * @param timer.pauseYn 일시 정지했는지 여부
 * @param timer.stepNm 지금 단계 이름
 * @returns 끝났으면 `시간 종료`, 멈췄으면 `일시 정지`, 그 밖은 단계 이름
 */
export function getTimerStepText({ remainSec, pauseYn, stepNm }: TimerType) {
  // 끝난 타이머는 멈췄는지와 상관없이 종료로 알림
  if (!remainSec) return "시간 종료";

  // 멈춘 타이머는 시간이 가지 않는 이유를 알림
  if (pauseYn === "Y") return "일시 정지";

  return stepNm;
}

/**
 * 타이머의 배지에 보여줄 문구를 고른다.
 *
 * @param timer 타이머
 * @returns 끝났으면 `시간 종료`, 멈췄으면 `일시 정지`, 3분 이하로 남았으면 `곧 종료`, 그 밖은 단계 이름
 */
export function getTimerStatusText(timer: TimerType) {
  const { remainSec, pauseYn } = timer;
  const isRunning = Boolean(remainSec) && pauseYn !== "Y";

  // 시간이 가고 있는 타이머만 곧 끝난다고 알림
  if (isRunning && isEndingTimer(timer)) return "곧 종료";

  return getTimerStepText(timer);
}

/**
 * 시간이 지난 뒤의 타이머 목록을 구한다.
 *
 * @param timerList 타이머 목록
 * @param elapsedSec 지난 시간 (초)
 * @returns 남은 시간을 줄인 타이머 목록. 순서는 그대로
 */
export function getElapsedTimerList(
  timerList: TimerType[],
  elapsedSec: number,
): TimerType[] {
  return timerList.map((timer) => {
    const { remainSec = 0, pauseYn } = timer;

    // 일시 정지했거나 이미 끝난 타이머는 그대로 둠
    if (pauseYn === "Y" || remainSec === 0) return timer;

    return { ...timer, remainSec: Math.max(remainSec - elapsedSec, 0) };
  });
}
