/**
 * 가이드 컴포넌트의 GuideBad 예제를 정의한다.
 */
// @guide-start
import {
  GuideBad,
  GuideGood,
  GuideUsage,
  GuideUsageSection,
} from "@/features/guide/GuideUsage";
// @guide-end

/**
 * 틀린 예를 맞는 예와 함께 그린다.
 */
export function GuideBadExample() {
  return (
    // @guide-start
    <GuideUsageSection>
      <GuideUsage>
        <GuideGood
          title="배치만 className으로"
          code={'<Badge className="ml-2">정지</Badge>'}
        >
          바깥 여백만 넘깁니다.
        </GuideGood>

        <GuideBad
          title="className으로 색 바꾸기"
          code={'<Badge className="bg-red-100">정지</Badge>'}
        >
          어느 쪽이 적용될지 보장되지 않습니다.
        </GuideBad>
      </GuideUsage>
    </GuideUsageSection>
    // @guide-end
  );
}
