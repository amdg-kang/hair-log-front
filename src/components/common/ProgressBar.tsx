/**
 * 전체 중 얼마나 찼는지 보여주는 공통 막대(`ProgressBar`)를 정의한다.
 */

/**
 * 막대 색.
 *
 * - `primary`: 기본 강조색. 흰 카드 위
 * - `rose`: 밝은 분홍색. 강조색으로 채운 카드(`Card`의 `fill`) 위
 */
export type ProgressBarColorType = "primary" | "rose";

/** `ProgressBar`의 props */
type ProgressBarProps = {
  /** 지금 값 */
  value: number;

  /** 가득 찼을 때의 값. 기본 `100` */
  max?: number;

  /** 색. 기본 `primary` */
  color?: ProgressBarColorType;

  /** 화면 낭독기가 읽을 이름 (예: `이달 매출 목표 달성률`) */
  "aria-label": string;

  /** 배치(바깥 여백, 너비)에 쓸 클래스 */
  className?: string;
};

/** 색별 빈 막대의 색 */
const TRACK_CLASS: Record<ProgressBarColorType, string> = {
  primary: "bg-track",
  rose: "bg-rose-track",
};

/** 색별 찬 막대의 색 */
const BAR_CLASS: Record<ProgressBarColorType, string> = {
  primary: "bg-primary",
  rose: "bg-rose",
};

/**
 * 진행 막대를 그린다. 값이 범위를 넘으면 빈 막대나 가득 찬 막대로 그린다.
 *
 * @example
 * <ProgressBar value={72} aria-label="이달 매출 목표 달성률" />
 */
export function ProgressBar({
  value,
  max = 100,
  color = "primary",
  "aria-label": ariaLabel,
  className = "",
}: ProgressBarProps) {
  // 전체가 0이면 나눌 수 없으므로 빈 막대로 둠
  const ratio = max > 0 ? Math.min(Math.max(value / max, 0), 1) : 0;

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(ratio * 100)}
      className={`h-1.5 overflow-hidden rounded-full ${TRACK_CLASS[color]} ${className}`}
    >
      <div
        className={`h-full rounded-full ${BAR_CLASS[color]}`}
        style={{ width: `${ratio * 100}%` }}
      />
    </div>
  );
}
