/**
 * 가이드 컴포넌트의 GuideProp 예제를 정의한다.
 */
// @guide-start
import { GuideProp, GuidePropsTable } from "@/features/guide/GuidePropsTable";
// @guide-end

/**
 * 꼭 넘겨야 하는 prop과 기본값이 있는 prop을 행으로 그린다.
 */
export function GuidePropExample() {
  return (
    // @guide-start
    <GuidePropsTable component="Button">
      {/* 꼭 넘겨야 하는 prop은 required */}
      <GuideProp
        name="children"
        type="ReactNode"
        required
        example="GuidePropExample"
      >
        버튼 글자입니다.
      </GuideProp>

      {/* 기본값이 있는 prop은 defaultValue. 문자열은 따옴표까지 */}
      <GuideProp
        name="variant"
        type='"line" | "fill" | "ghost"'
        defaultValue='"line"'
        example={["GuidePropExample", "GuidePropsTableExample"]}
      >
        모양입니다.
      </GuideProp>
    </GuidePropsTable>
    // @guide-end
  );
}
