/**
 * 백엔드가 생기기 전에 쓰는 목업 시술 타이머 목록을 제공한다. 백엔드가 연결되면 지운다.
 */
import type { TimerType } from "@/features/salon/timer/timerType";

/** 목업 시술 타이머 목록. 남은 시간이 짧은 순 */
export const TIMER_LIST: TimerType[] = [
  {
    timerNo: 1,
    seatNo: "03",
    customerNm: "박민수",
    serviceNm: "다운펌",
    stepNm: "중화",
    nextStepNm: "헹굼",
    totalSec: 420,
    remainSec: 70,
    pauseYn: "N",
  },
  {
    timerNo: 2,
    seatNo: "01",
    customerNm: "하재륜",
    serviceNm: "뿌리 염색",
    stepNm: "자연 방치",
    nextStepNm: "샴푸",
    totalSec: 600,
    remainSec: 200,
    pauseYn: "N",
  },
  {
    timerNo: 3,
    seatNo: "02",
    customerNm: "이서연",
    serviceNm: "매직 세팅",
    stepNm: "연화",
    nextStepNm: "연화 테스트",
    totalSec: 780,
    remainSec: 525,
    pauseYn: "N",
  },
];
