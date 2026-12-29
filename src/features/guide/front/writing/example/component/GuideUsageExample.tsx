/**
 * 가이드 컴포넌트의 이렇게 쓰세요(GuideUsageSection, GuideUsage, GuideGood, GuideBad) 예제를 정의한다.
 */
// @guide-start
import { GuideDescription } from "@/features/guide/GuidePage";
import {
  GuideBad,
  GuideGood,
  GuideUsage,
  GuideUsageSection,
} from "@/features/guide/GuideUsage";
// @guide-end

/**
 * 맞는 예와 틀린 예 한 쌍이 있는 이렇게 쓰세요 구역을 그린다.
 */
export function GuideUsageExample() {
  return (
    // @guide-start
    <GuideUsageSection>
      <GuideDescription>배지의 예입니다.</GuideDescription>

      <GuideUsage>
        <GuideGood
          title="색은 props로"
          code={'<Badge color="danger">\n  정지\n</Badge>'}
        >
          색은 color로 고릅니다.
        </GuideGood>

        <GuideBad
          title="클래스로 색 덮어쓰기"
          code={'<Badge className="bg-red-100">\n  정지\n</Badge>'}
        >
          어느 쪽이 적용될지 보장되지 않습니다.
        </GuideBad>
      </GuideUsage>
    </GuideUsageSection>
    // @guide-end
  );
}
