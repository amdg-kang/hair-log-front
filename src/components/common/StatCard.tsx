/**
 * 숫자 하나를 크게 보여주는 공통 카드(`StatCard`)를 정의한다.
 *
 * 매출, 건수, 상태처럼 화면 맨 위에 나란히 두는 요약 값에 쓴다.
 */
import { Card } from "@/components/common/Card";
import type { CardVariantType } from "@/components/common/Card";

/** `StatCard`의 props */
type StatCardProps = {
  /** 모양. 기본 `line`. 나란히 둔 카드 중 가장 중요한 하나만 `fill` */
  variant?: CardVariantType;

  /** 값의 이름 (예: `일 매출`) */
  label: string;

  /** 단위까지 붙인 값 (예: `480,000원`) */
  value: string;

  /** 값 아래에 둘 설명 (예: `12월 23일 기준`) */
  description?: string;

  /** 배치(바깥 여백, 너비, 순서)에 쓸 클래스 */
  className?: string;
};

/**
 * 숫자 카드를 그린다.
 *
 * @example
 * <StatCard variant="fill" label="일 매출" value="480,000원" description="12월 23일 기준" />
 */
export function StatCard({
  variant = "line",
  label,
  value,
  description,
  className,
}: StatCardProps) {
  // 채운 카드는 어두운 바탕이라 설명도 흰색 계열로 둠
  const descriptionClass =
    variant === "fill" ? "text-white/80" : "text-text-muted";

  // 모바일은 두 장을 나란히 두므로 숫자를 줄이고, 한 줄을 다 쓰는 채운 카드만 크게 둠
  const valueClass =
    variant === "fill" ? "text-2xl lg:text-3xl" : "text-lg lg:text-3xl";

  return (
    <Card variant={variant} className={className}>
      <p className="text-small font-semibold">{label}</p>
      <p className={`mt-2 number-text ${valueClass}`}>{value}</p>

      {/* 설명을 넘긴 카드만 값 아래에 둠 */}
      {description && (
        <p className={`mt-1.5 text-small ${descriptionClass}`}>{description}</p>
      )}
    </Card>
  );
}
