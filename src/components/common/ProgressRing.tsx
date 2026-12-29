/**
 * 전체 중 얼마나 찼는지 보여주는 공통 원(`ProgressRing`)을 정의한다.
 *
 * 가운데에는 아이콘이나 글자를 둔다.
 */
import type { ReactNode } from "react";

/** 원의 색. 가운데에 둔 아이콘과 글자도 같은 색 */
export type ProgressRingColorType = "primary" | "success" | "danger";

/** 원의 크기. `md` 48px, `lg` 80px, `xl` 116px */
export type ProgressRingSizeType = "md" | "lg" | "xl";

/** `ProgressRing`의 props */
type ProgressRingProps = {
  /** 지금 값 */
  value: number;

  /** 가득 찼을 때의 값. 기본 `100` */
  max?: number;

  /** 색. 기본 `primary` */
  color?: ProgressRingColorType;

  /** 크기. 기본 `md` */
  size?: ProgressRingSizeType;

  /** 너비. 숫자는 px. `size`보다 우선하고 높이도 이 값을 따름 */
  width?: number;

  /** 화면 낭독기가 읽을 이름 (예: `남은 시간`) */
  "aria-label": string;

  /** 배치(바깥 여백, 정렬)에 쓸 클래스 */
  className?: string;

  /** 가운데에 둘 것 (아이콘, 글자) */
  children?: ReactNode;
};

/** 크기 단계별 너비(px) */
const RING_SIZE_PX: Record<ProgressRingSizeType, number> = {
  md: 48,
  lg: 80,
  xl: 116,
};

/** 색별 클래스 */
const COLOR_CLASS: Record<ProgressRingColorType, string> = {
  primary: "text-primary",
  success: "text-success-ink",
  danger: "text-danger-ink",
};

/** 그림 안에서의 원의 지름. 실제 크기는 너비에 맞춰 늘고 줄어듦 */
const VIEW_SIZE = 48;

/** 그림 안에서의 선 두께 */
const STROKE_WIDTH = 4;

/** 원의 반지름. 선이 그림 밖으로 나가지 않게 두께의 절반을 뺌 */
const RADIUS = (VIEW_SIZE - STROKE_WIDTH) / 2;

/**
 * 진행 원을 그린다. 12시부터 시계 방향으로 찬다.
 *
 * @example
 * <ProgressRing value={70} max={420} color="danger" aria-label="남은 시간">
 *   <Icon name="timer" size="lg" />
 * </ProgressRing>
 */
export function ProgressRing({
  value,
  max = 100,
  color = "primary",
  size = "md",
  width,
  "aria-label": ariaLabel,
  className = "",
  children,
}: ProgressRingProps) {
  const ringSize = width ?? RING_SIZE_PX[size];

  // 전체가 0이면 나눌 수 없으므로 빈 원으로 둠
  const ratio = max > 0 ? Math.min(Math.max(value / max, 0), 1) : 0;
  const percent = Math.round(ratio * 100);

  const circleProps = {
    cx: VIEW_SIZE / 2,
    cy: VIEW_SIZE / 2,
    r: RADIUS,
    fill: "none",
    strokeWidth: STROKE_WIDTH,
  };

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className={`relative grid shrink-0 place-items-center ${COLOR_CLASS[color]} ${className}`}
      style={{ width: ringSize, height: ringSize }}
    >
      <svg
        viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}
        aria-hidden="true"
        // 원은 3시에서 시작하므로 12시로 돌림
        className="absolute inset-0 -rotate-90"
      >
        <circle {...circleProps} className="stroke-track" />

        {/* 선 길이를 100으로 보고 찬 만큼만 그림 */}
        <circle
          {...circleProps}
          pathLength={100}
          strokeDasharray={`${percent} 100`}
          stroke="currentColor"
        />
      </svg>

      {children}
    </div>
  );
}
