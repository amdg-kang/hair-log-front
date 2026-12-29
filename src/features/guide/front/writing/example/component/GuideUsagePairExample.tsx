/**
 * 가이드 컴포넌트의 GuideUsage 예제를 정의한다.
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
 * 맞는 예와 틀린 예 한 쌍을 나란히 그린다.
 */
export function GuideUsagePairExample() {
  return (
    // @guide-start
    <GuideUsageSection>
      <GuideUsage>
        <GuideGood
          title="작업 버튼은 action으로"
          code={'<Button action="save">저장</Button>'}
        >
          아이콘과 색을 action이 정합니다.
        </GuideGood>

        <GuideBad
          title="아이콘과 색을 직접 지정"
          code={'<Button icon="save" variant="fill">저장</Button>'}
        >
          화면마다 저장 버튼 모양이 달라집니다.
        </GuideBad>
      </GuideUsage>
    </GuideUsageSection>
    // @guide-end
  );
}
