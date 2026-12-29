/**
 * 가이드 컴포넌트의 GuidePropsSection 예제를 정의한다.
 */
// @guide-start
import { GuidePropsSection } from "@/features/guide/GuideComponentPage";
import { GuideDescription } from "@/features/guide/GuidePage";
import { GuideProp, GuidePropsTable } from "@/features/guide/GuidePropsTable";
// @guide-end

/**
 * props 표 하나가 있는 Props 구역을 그린다.
 */
export function GuidePropsSectionExample() {
  return (
    // @guide-start
    <GuidePropsSection>
      <GuideDescription>
        표에 없는 span 속성도 그대로 받습니다.
      </GuideDescription>

      <GuidePropsTable component="Badge">
        <GuideProp
          name="dot"
          type="boolean"
          defaultValue="false"
          example="GuidePropsSectionExample"
        >
          글자 앞에 작은 점을 둡니다.
        </GuideProp>
      </GuidePropsTable>
    </GuidePropsSection>
    // @guide-end
  );
}
