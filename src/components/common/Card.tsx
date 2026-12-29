/**
 * 공통 카드(`Card`)를 정의한다.
 *
 * 화면의 내용을 영역별로 나눠 담는 둥근 상자다. 목록 표는 카드 대신 `Grid`를 쓴다.
 */
import type { ReactNode } from "react";
import { Icon } from "@/components/common/Icon";

/**
 * 카드 모양.
 *
 * - `line`: 흰 바탕, 테두리
 * - `fill`: 기본 강조색 채움, 흰 글자. 화면에서 가장 강조할 카드 하나에 씀
 */
export type CardVariantType = "line" | "fill";

/** `Card`의 props */
type CardProps = {
  /** 모양. 기본 `line` */
  variant?: CardVariantType;

  /** 제목. 없으면 제목 줄을 두지 않음 */
  title?: string;

  /** 제목 옆에 작게 둘 건수 (예: `4건`) */
  count?: string;

  /** 제목 줄 오른쪽 끝에 둘 것 (버튼, 배지) */
  extra?: ReactNode;

  /** 배치(바깥 여백, 너비, 순서)에 쓸 클래스 */
  className?: string;

  /** 카드 전체를 눌렀을 때. `title`이 버튼 이름이 되고, 제목 줄 끝에 화살표를 둠. 카드 안에 다른 버튼을 두지 않음 */
  onClick?: () => void;

  /** 카드 내용 */
  children: ReactNode;
};

/** 모양별 색 */
const VARIANT_CLASS: Record<CardVariantType, string> = {
  line: "border-border bg-surface shadow-surface",
  fill: "border-transparent bg-primary text-white",
};

/** 모양별 제목 글자 크기. 채운 카드는 안의 숫자가 돋보이게 제목을 작게 둠 */
const TITLE_CLASS: Record<CardVariantType, string> = {
  line: "text-lg lg:text-xl",
  fill: "text-body",
};

/**
 * 공통 카드를 그린다.
 *
 * @example
 * <Card title="예약 일정" count="4건" extra={<Badge>오늘</Badge>}>
 *   ...
 * </Card>
 */
export function Card({
  variant = "line",
  title,
  count,
  extra,
  className = "",
  onClick,
  children,
}: CardProps) {
  // 누를 수 있는 채운 카드만 마우스를 올렸을 때 바탕색을 바꿈
  const hoverClass =
    onClick && variant === "fill"
      ? "transition-colors hover:bg-primary-hover"
      : "";

  return (
    <section
      className={`relative min-w-0 rounded-card-mo border p-4.5 lg:rounded-card lg:p-6 ${VARIANT_CLASS[variant]} ${hoverClass} ${className}`}
    >
      {/* 제목이 있는 카드만 제목 줄을 둠. 자리가 모자라면 제목을 자르지 않고 오른쪽 것을 다음 줄로 내림 */}
      {title && (
        <div className="mb-4 flex min-h-8 flex-wrap items-center gap-x-2.5 gap-y-2">
          <h2
            className={`truncate font-bold tracking-title ${TITLE_CLASS[variant]}`}
          >
            {title}
          </h2>

          {/* 건수를 넘긴 카드만 제목 옆에 둠 */}
          {count && (
            <span
              className={`shrink-0 text-small font-bold ${variant === "line" ? "text-primary-ink" : ""}`}
            >
              {count}
            </span>
          )}

          {/* 오른쪽 끝에 둘 것을 넘긴 카드만 자리를 둠 */}
          {extra && <div className="ml-auto shrink-0">{extra}</div>}

          {/* 누를 수 있는 카드만 화살표를 둠 */}
          {onClick && (
            <Icon name="arrow-right" size="lg" className="ml-auto shrink-0" />
          )}
        </div>
      )}

      {children}

      {/* 누를 수 있는 카드는 투명한 버튼으로 카드 전체를 덮음. 카드를 버튼으로 만들면 안에 제목 태그를 둘 수 없음 */}
      {onClick && (
        <button
          type="button"
          aria-label={title}
          className="absolute inset-0 rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          onClick={onClick}
        />
      )}
    </section>
  );
}
