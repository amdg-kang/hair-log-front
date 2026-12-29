/**
 * 진행 중인 시술 타이머의 상태와, 이를 서버에서 받아 넣는 `loadTimerList()`, 멈추는 `stopTimerList()`를 제공한다.
 *
 * 화면을 옮겨도 시간이 계속 가야 하고, 상단 막대의 알림과 여러 화면이 함께 쓰므로 store에 둔다.
 */
import { create } from "zustand";
import { toast } from "@/components/common/toast/Toast";
import { getTimerList } from "@/features/salon/timer/timerApi";
import type { TimerType } from "@/features/salon/timer/timerType";
import {
  getElapsedTimerList,
  isEndingTimer,
} from "@/features/salon/timer/timerUtil";

/** 남은 시간을 다시 계산하는 간격(ms) */
const TICK_MS = 1000;

/** 시술 타이머의 상태 */
type TimerState = {
  /** 진행 중인 타이머 목록. 받기 전에는 빈 배열 */
  timerList: TimerType[];

  /** 타이머 받기를 끝냈는지 여부 */
  isLoaded: boolean;
};

/** 시술 타이머의 상태 */
export const useTimerStore = create<TimerState>(() => ({
  timerList: [],
  isLoaded: false,
}));

/** 남은 시간을 줄이는 반복 실행의 번호. 아직 시작하지 않았으면 없음 */
let tickTimer: number | undefined;

/** 남은 시간을 마지막으로 줄인 시각(ms) */
let lastTickMs = 0;

/**
 * 종료 3분 전과 종료를 토스트로 알린다. 그 시간을 지나는 순간에 한 번만 알린다.
 *
 * @param timer 남은 시간을 줄이기 전의 타이머
 * @param nextTimer 남은 시간을 줄인 타이머
 */
function openTimerToast(timer: TimerType, nextTimer: TimerType) {
  const { seatNo, stepNm } = nextTimer;

  // 이번에 시간이 다 됨. 3분 전 알림보다 먼저 봄
  if (timer.remainSec && nextTimer.remainSec === 0) {
    toast(`${seatNo}번 · ${stepNm} 시간이 끝났어요.`, { type: "W" });
    return;
  }

  // 이번에 남은 시간이 3분이 됨
  if (!isEndingTimer(timer) && isEndingTimer(nextTimer)) {
    toast(`${seatNo}번 좌석 · 3분 남았어요.`, { type: "W" });
  }
}

/**
 * 지난 시간만큼 남은 시간을 줄인다.
 *
 * 숨긴 브라우저 탭에서는 반복 실행이 늦어지므로, 부른 횟수가 아니라 실제로 지난 시간으로 계산한다.
 */
function tickTimerList() {
  const elapsedSec = Math.floor((Date.now() - lastTickMs) / 1000);

  // 아직 1초가 지나지 않았으면 다음 차례에 계산함
  if (elapsedSec < 1) return;

  // 1초가 안 되는 나머지는 다음 계산에 넘김
  lastTickMs += elapsedSec * 1000;

  const { timerList } = useTimerStore.getState();
  const nextTimerList = getElapsedTimerList(timerList, elapsedSec);

  useTimerStore.setState({ timerList: nextTimerList });
  timerList.forEach((timer, i) => openTimerToast(timer, nextTimerList[i]));
}

/**
 * 서버에서 타이머 목록을 받아 store에 넣고, 1초마다 남은 시간을 줄이기 시작한다.
 *
 * @throws {ApiStopError} 조회에 실패했을 때. 공통 에러 처리가 알림을 띄운 뒤 던짐
 */
export async function loadTimerList() {
  const response = await getTimerList();

  useTimerStore.setState({ timerList: response.data, isLoaded: true });
  lastTickMs = Date.now();

  // 다시 받을 때 반복 실행이 겹치지 않게 이전 것을 멈춤
  window.clearInterval(tickTimer);
  tickTimer = window.setInterval(tickTimerList, TICK_MS);
}

/**
 * 남은 시간 계산과 종료 알림을 멈춘다. 다시 시작하려면 `loadTimerList()`로 새로 받는다.
 */
export function stopTimerList() {
  window.clearInterval(tickTimer);
}
