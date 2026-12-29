/**
 * 가이드의 이렇게 쓰세요 구역(`GuideUsageSection`)과 맞는 예·틀린 예(`GuideUsage`, `GuideGood`, `GuideBad`)를 정의한다.
 *
 * 리뷰에서 자주 고치는 쓰임을 맞는 코드와 틀린 코드로 나란히 보여준다.
 */
import type { ReactNode } from "react";
import { Icon } from "@/components/common/Icon";
import { GuideCodeHighlight } from "@/features/guide/GuideCode";
import { GuideDescription, GuideSection } from "@/features/guide/GuidePage";
import { pickFirstSlot } from "@/features/guide/guideSlotUtil";

/** `GuideUsageSection`의 props */
type GuideUsageSectionProps = {
  /** 이 화면만의 설명(`GuideDescription`, 첫 번째 자식)과 맞는 예·틀린 예들(`GuideUsage`) */
  children: ReactNode;
};

/** `GuideUsage`의 props */
type GuideUsageProps = {
  /** 맞는 예(`GuideGood`)와 틀린 예(`GuideBad`) */
  children: ReactNode;
};

/** `GuideGood`, `GuideBad`의 props */
type GuideUsageCaseProps = {
  /** 제목 (예: `색은 props로`) */
  title: string;

  /** 코드 */
  code: string;

  /** 코드 아래 설명 */
  children: ReactNode;
};

/** `UsageCard`의 props */
type UsageCardProps = GuideUsageCaseProps & {
  /** 맞는 예인지 여부 */
  good: boolean;
};

/**
 * 이렇게 쓰세요 구역을 그린다. 안에 `GuideUsage`를 둔다.
 *
 * @param props 구역 속성
 * @param props.children 이 화면만의 설명과 맞는 예·틀린 예들
 *
 * @example
 * <GuideUsageSection>
 *   <GuideUsage>
 *     <GuideGood title="..." code="...">...</GuideGood>
 *     <GuideBad title="..." code="...">...</GuideBad>
 *   </GuideUsage>
 * </GuideUsageSection>
 */
export function GuideUsageSection({ children }: GuideUsageSectionProps) {
  const { slot: description, restList } = pickFirstSlot(
    children,
    GuideDescription,
  );

  return (
    <GuideSection title="이렇게 쓰세요">
      <GuideDescription>
        리뷰에서 자주 고치는 것들입니다.
        {description && <> {description.children}</>}
      </GuideDescription>
      {restList}
    </GuideSection>
  );
}

/**
 * 맞는 예와 틀린 예를 나란히 그린다. 좁은 화면에서는 위아래로 놓는다.
 *
 * @param props 쓰임 속성
 * @param props.children 맞는 예와 틀린 예
 *
 * @example
 * <GuideUsage>
 *   <GuideGood title="색은 props로" code='<Button action="delete">삭제</Button>'>...</GuideGood>
 *   <GuideBad title="클래스로 색 덮어쓰기" code='<Button className="bg-red-500">삭제</Button>'>...</GuideBad>
 * </GuideUsage>
 */
export function GuideUsage({ children }: GuideUsageProps) {
  return <div className="grid gap-3.5 lg:grid-cols-2">{children}</div>;
}

/**
 * 맞는 예를 카드로 그린다. `GuideUsage` 안에 둔다.
 *
 * @param props 맞는 예 속성
 * @param props.title 제목
 * @param props.code 코드
 * @param props.children 코드 아래 설명
 */
export function GuideGood(props: GuideUsageCaseProps) {
  return <UsageCard {...props} good />;
}

/**
 * 틀린 예를 카드로 그린다. `GuideUsage` 안에 둔다.
 *
 * @param props 틀린 예 속성
 * @param props.title 제목
 * @param props.code 코드
 * @param props.children 코드 아래 설명
 */
export function GuideBad(props: GuideUsageCaseProps) {
  return <UsageCard {...props} good={false} />;
}

/**
 * 맞는 예나 틀린 예 한 쪽을 카드로 그린다.
 *
 * @param props 카드 속성
 * @param props.good 맞는 예인지 여부
 * @param props.title 제목
 * @param props.code 코드
 * @param props.children 코드 아래 설명
 */
function UsageCard({ good, title, code, children }: UsageCardProps) {
  // 맞는 예는 성공 색, 틀린 예는 위험 색
  const headClass = good
    ? "bg-success-soft text-success-ink"
    : "bg-danger-soft text-danger-ink";

  return (
    <div className="flex flex-col overflow-hidden rounded-card border border-border bg-surface shadow-surface">
      <div
        className={`flex items-center gap-2 px-4 py-2.5 text-sm font-bold ${headClass}`}
      >
        <Icon name={good ? "check" : "x"} size="sm" />
        {title}
      </div>
      <pre className="overflow-x-auto bg-code px-4 py-3.5 font-mono text-sm leading-relaxed text-code-text">
        <GuideCodeHighlight code={code} />
      </pre>
      <div className="px-4 py-3 text-sm leading-relaxed text-text-muted">
        {children}
      </div>
    </div>
  );
}
