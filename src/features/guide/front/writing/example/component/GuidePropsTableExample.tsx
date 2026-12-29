/**
 * 가이드 컴포넌트의 GuidePropsTable 예제를 정의한다.
 */
// @guide-start
import { GuidePropsSection } from "@/features/guide/GuideComponentPage";
import { GuideDescription } from "@/features/guide/GuidePage";
import { GuideProp, GuidePropsTable } from "@/features/guide/GuidePropsTable";
// @guide-end

/**
 * 설명과 행 하나가 있는 props 표를 그린다.
 */
export function GuidePropsTableExample() {
  return (
    // @guide-start
    <GuidePropsSection>
      <GuidePropsTable component="Tooltip">
        <GuideDescription>마우스를 올리면 뜨는 말풍선입니다.</GuideDescription>

        <GuideProp
          name="content"
          type="ReactNode"
          required
          example="GuidePropsTableExample"
        >
          말풍선에 보여줄 내용입니다.
        </GuideProp>
      </GuidePropsTable>
    </GuidePropsSection>
    // @guide-end
  );
}
