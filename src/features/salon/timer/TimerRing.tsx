/**
 * 시술 타이머의 남은 시간을 보여주는 원을 정의한다.
 */
import { Icon } from "@/components/common/Icon";
import { ProgressRing } from "@/components/common/ProgressRing";
import type { ProgressRingSizeType } from "@/components/common/ProgressRing";
import type { TimerType } from "@/features/salon/timer/timerType";
import { getTimerColor } from "@/features/salon/timer/timerUtil";

/** `TimerRing`의 props */
type TimerRingProps = {
  /** 타이머 */
  timer: TimerType;

  /** 크기. 기본 `md` */
  size?: ProgressRingSizeType;
};

/**
 * 남은 시간만큼 찬 원과 타이머 아이콘을 그린다.
 */
export function TimerRing({ timer, size = "md" }: TimerRingProps) {
  return (
    <ProgressRing
      value={timer.remainSec ?? 0}
      max={timer.totalSec}
      color={getTimerColor(timer)}
      size={size}
      aria-label={`${timer.customerNm} 님 남은 시간`}
    >
      {/* 큰 원은 아이콘도 크게 둠 */}
      <Icon name="timer" width={size === "md" ? 20 : 34} />
    </ProgressRing>
  );
}
