/**
 * 시술 타이머 업무의 타입을 정의한다.
 */

/** 진행 중인 시술 타이머 하나 */
export type TimerType = {
  /** 타이머 번호 */
  timerNo?: number;

  /** 시술 중인 예약 번호. 예약 없이 시작한 시술은 없음 */
  reservationNo?: number;

  /** 좌석 번호 (예: `03`) */
  seatNo?: string;

  /** 고객 이름 */
  customerNm?: string;

  /** 시술 이름 (예: `다운펌`) */
  serviceNm?: string;

  /** 지금 단계 이름 (예: `중화`) */
  stepNm?: string;

  /** 다음 단계 이름 (예: `헹굼`) */
  nextStepNm?: string;

  /** 다음 단계로 할 열처리의 시간 (분). 열처리가 없거나 이미 시작했으면 0 */
  heatMin?: number;

  /** 지금 단계의 전체 시간 (초) */
  totalSec?: number;

  /** 지금 단계의 남은 시간 (초) */
  remainSec?: number;

  /** 일시 정지했는지 여부 */
  pauseYn?: "Y" | "N";
};
