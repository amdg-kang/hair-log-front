/**
 * 가이드 컴포넌트의 GuideComponentSection 예제를 정의한다.
 */
// @guide-start
import { GuideComponentSection } from "@/features/guide/GuideComponentPage";
import { GuideDescription } from "@/features/guide/GuidePage";
import { GuideProp, GuidePropsTable } from "@/features/guide/GuidePropsTable";
// @guide-end

/**
 * 컴포넌트 하나의 구역과 그 props 표를 그린다.
 */
export function GuideComponentSectionExample() {
  return (
    // @guide-start
    <GuideComponentSection component="Input">
      <GuideDescription>한 줄 글자를 입력합니다.</GuideDescription>

      {/* 구역 안의 props 표는 component를 생략하고, 제목이 Props가 됨 */}
      <GuidePropsTable>
        <GuideProp
          name="name"
          type="string"
          required
          example="GuideComponentSectionExample"
        >
          폼 값의 이름(컬럼명)입니다.
        </GuideProp>
      </GuidePropsTable>
    </GuideComponentSection>
    // @guide-end
  );
}
