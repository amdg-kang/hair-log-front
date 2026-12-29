/**
 * 가이드 컴포넌트의 GuideGood 예제를 정의한다.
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
 * 맞는 예를 틀린 예와 함께 그린다.
 */
export function GuideGoodExample() {
  return (
    // @guide-start
    <GuideUsageSection>
      <GuideUsage>
        <GuideGood
          title="이름은 aria-label로"
          code={'<Button icon="trash" aria-label="삭제" />'}
        >
          화면 낭독기가 버튼 이름을 읽습니다.
        </GuideGood>

        <GuideBad
          title="아이콘만 두고 이름 없음"
          code={'<Button icon="trash" />'}
        >
          무슨 버튼인지 알 수 없습니다.
        </GuideBad>
      </GuideUsage>
    </GuideUsageSection>
    // @guide-end
  );
}
