/**
 * 프론트 가이드의 Tab 화면(`/guide/front/component/tab`)을 정의한다.
 *
 * `TabGroup`과 `Tab`의 props, 고쳐서 실행할 수 있는 예제, 맞는 쓰임과 틀린 쓰임을 보여준다.
 */
import {
  GuideComponentPage,
  GuidePropsSection,
} from "@/features/guide/GuideComponentPage";
import {
  GuideExample,
  GuideExampleSection,
  GuideHint,
} from "@/features/guide/GuideExample";
import { GuideProp, GuidePropsTable } from "@/features/guide/GuidePropsTable";
import {
  GuideBad,
  GuideGood,
  GuideUsage,
  GuideUsageSection,
} from "@/features/guide/GuideUsage";

/**
 * Tab 가이드 화면을 그린다.
 */
export default function ComponentTab() {
  return (
    <GuideComponentPage path="components/common/Tab">
      <GuidePropsSection>
        <GuidePropsTable component="TabGroup">
          <GuideProp
            name="variant"
            type='"line" | "seg" | "chip" | "box"'
            defaultValue='"line"'
            example="TabVariantExample"
          >
            모양. <code>line</code>은 화면 영역 전환, <code>seg</code>는 기간
            같은 작은 전환, <code>chip</code>은 목록 상태 필터, <code>box</code>
            는 내용을 테두리 있는 상자에 담을 때 씁니다.
          </GuideProp>
          <GuideProp
            name="size"
            type='"xs" | "sm" | "md" | "lg" | "xl"'
            defaultValue='"md"'
            example="TabSizeExample"
          >
            모든 탭의 높이 28 · 32 · 38 · 44 · 52px. 버튼, 폼 입력과 같은
            단계입니다.
          </GuideProp>
          <GuideProp
            name="width"
            type="number | string"
            example="TabWidthExample"
          >
            모든 탭의 너비. 숫자는 px, 문자열은 CSS 값 그대로입니다.{" "}
            <code>size</code>보다 우선합니다.
          </GuideProp>
          <GuideProp
            name="full"
            type="boolean"
            defaultValue="false"
            example="TabFullExample"
          >
            탭들이 묶음의 너비를 같은 비율로 나눠 줄을 꽉 채웁니다. 모바일의
            기간 전환에 씁니다.
          </GuideProp>
          <GuideProp
            name="equal"
            type="boolean"
            defaultValue="false"
            example="TabEqualExample"
          >
            모든 탭의 너비를 가장 긴 탭에 맞춥니다. <code>full</code>이면 이미
            같은 너비라 쓰지 않습니다.
          </GuideProp>
          <GuideProp
            name="wrap"
            type="boolean"
            defaultValue="false"
            example="TabWrapExample"
          >
            탭이 한 줄에 다 들어가지 않으면 다음 줄로 감습니다. 기본은 가로로
            스크롤합니다. <code>full</code>·<code>equal</code>이면 쓰지
            않습니다.
          </GuideProp>
          <GuideProp
            name="defaultValue"
            type="string"
            example="TabDefaultExample"
          >
            처음 선택할 탭의 <code>value</code>. 없으면 첫 번째 탭입니다.
          </GuideProp>
          <GuideProp name="value" type="string" example="TabControlExample">
            선택된 탭의 <code>value</code>. 화면이 선택을 직접 관리할 때만{" "}
            <code>onChange</code>와 함께 넘깁니다.
          </GuideProp>
          <GuideProp
            name="onChange"
            type="(value: string) => void"
            example="TabControlExample"
          >
            탭을 눌러 선택이 바뀔 때. 이벤트가 아니라 선택된 탭의{" "}
            <code>value</code>만 받습니다.
          </GuideProp>
          <GuideProp
            name="className"
            type="string"
            example="TabClassNameExample"
          >
            배치(바깥 여백, 너비)에만 씁니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example={["TabBasicExample", "TabConditionalExample"]}
          >
            <code>Tab</code> 목록. <code>Tab</code>을 바로 놓아야 탭으로
            읽습니다.
          </GuideProp>
        </GuidePropsTable>
        <GuidePropsTable component="Tab">
          <GuideProp
            name="value"
            type="string"
            required
            example="TabBasicExample"
          >
            탭을 구분하는 값. 같은 <code>TabGroup</code> 안에서 겹치지 않게
            합니다.
          </GuideProp>
          <GuideProp
            name="label"
            type="string"
            required
            example="TabBasicExample"
          >
            탭에 보여줄 이름.
          </GuideProp>
          <GuideProp name="count" type="number" example="TabCountExample">
            이름 옆에 보여줄 건수. 천 단위 콤마를 붙여 보여줍니다.
          </GuideProp>
          <GuideProp
            name="disabled"
            type="boolean"
            defaultValue="false"
            example="TabDisabledExample"
          >
            누를 수 없게 합니다. 박스형은 회색 바탕, 나머지는 흐리게 보입니다.
          </GuideProp>
          <GuideProp
            name="size"
            type='"xs" | "sm" | "md" | "lg" | "xl"'
            example="TabSizeExample"
          >
            이 탭만의 크기. 없으면 <code>TabGroup</code>의 <code>size</code>를
            따릅니다.
          </GuideProp>
          <GuideProp
            name="width"
            type="number | string"
            example="TabWidthExample"
          >
            이 탭만의 너비. <code>size</code>와 <code>TabGroup</code>의{" "}
            <code>width</code>보다 우선합니다.
          </GuideProp>
          <GuideProp name="children" type="ReactNode" example="TabBasicExample">
            탭을 선택했을 때 보여줄 내용. 없으면 선택만 바꿉니다. 선택되지 않은
            내용도 그려 두고 숨겨, 탭을 옮겨 다녀도 입력값이 남습니다.
          </GuideProp>
        </GuidePropsTable>
      </GuidePropsSection>

      <GuideExampleSection>
        <GuideExample file="TabBasicExample" title="기본">
          <code>TabGroup</code> 안에 <code>Tab</code>을 놓고, 탭의 내용은{" "}
          <code>Tab</code>의 children으로 넣습니다. 선택은 <code>TabGroup</code>
          이 관리합니다.
        </GuideExample>

        <GuideExample file="TabVariantExample" title="모양">
          내용이 있는 탭은 <code>line</code>·<code>box</code>, 내용 없이 선택만
          바꾸는 탭은 <code>seg</code>·<code>chip</code>을 씁니다. 칩은 줄이
          넘치면 가로로 스크롤합니다.
          <GuideHint>이름표 틀은 예제용이라 코드에서 뺐습니다</GuideHint>
        </GuideExample>

        <GuideExample file="TabSizeExample" title="크기">
          버튼, 폼 입력과 같은 단계입니다. 탭 하나만 크기를 바꿀 때는{" "}
          <code>Tab</code>에 <code>size</code>를 줍니다.
          <GuideHint>size를 지운 묶음이 기본 md입니다</GuideHint>
        </GuideExample>

        <GuideExample file="TabWidthExample" title="너비">
          단계에 없는 너비만 지정합니다. <code>TabGroup</code>에 주면 모든 탭에,{" "}
          <code>Tab</code>에 주면 그 탭에만 적용됩니다.
        </GuideExample>

        <GuideExample file="TabFullExample" title="꽉 채우기">
          탭들이 줄의 너비를 같은 비율로 나눠 씁니다. 모바일에서 기간을 고르는
          탭에 씁니다.
        </GuideExample>

        <GuideExample file="TabEqualExample" title="같은 너비">
          줄을 채우지 않고 모든 탭의 너비만 가장 긴 탭에 맞춥니다. 위는 이름
          길이대로, 아래는 같은 너비입니다.
        </GuideExample>

        <GuideExample file="TabWrapExample" title="줄바꿈">
          분류 필터처럼 탭이 많아 모두 한눈에 보여야 할 때 씁니다. 기본은 넘치는
          탭을 가로로 스크롤합니다.
          <GuideHint>모바일로 바꿔 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="TabCountExample" title="건수">
          상태별 건수처럼 이름 옆에 숫자를 붙입니다. 천 단위 콤마는 컴포넌트가
          붙입니다.
        </GuideExample>

        <GuideExample file="TabDefaultExample" title="처음 선택">
          첫 번째가 아닌 탭을 처음부터 열어 둡니다. 이후의 선택은 TabGroup이
          관리합니다.
        </GuideExample>

        <GuideExample file="TabControlExample" title="선택 직접 관리">
          고른 탭으로 목록을 거르는 것처럼 화면이 선택한 값을 써야 할 때만{" "}
          <code>value</code>와 <code>onChange</code>를 함께 넘깁니다.{" "}
          <code>onChange</code>는 값만 넘기므로 <code>useState</code>의 setter를
          그대로 넘겨도 됩니다.
          <GuideHint>탭을 눌러 목록이 걸러지는지 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="TabClassNameExample" title="배치">
          <code>className</code>에는 바깥 여백·너비만 넘깁니다. 모양과 크기는{" "}
          <code>variant</code>·<code>size</code>로 고릅니다.
        </GuideExample>

        <GuideExample file="TabDisabledExample" title="누를 수 없는 탭">
          권한이 없거나 아직 볼 수 없는 탭을 남겨 두되 누르지 못하게 합니다.
        </GuideExample>

        <GuideExample file="TabConditionalExample" title="조건부 탭">
          <code>&&</code>로 탭을 숨길 수 있습니다. 선택했던 탭이 사라지면 첫
          번째 탭을 보여줍니다.
          <GuideHint>권한 탭을 고른 뒤 스위치를 꺼 보세요</GuideHint>
        </GuideExample>
      </GuideExampleSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="내용은 Tab의 children으로"
            code={
              '<TabGroup>\n  <Tab value="basic" label="기본 정보">\n    <UserBasicForm />\n  </Tab>\n  <Tab value="role" label="권한">\n    <UserRoleForm />\n  </Tab>\n</TabGroup>'
            }
          >
            선택되지 않은 내용도 그려 두고 숨기므로, 탭을 옮겨 다녀도 입력값과
            스크롤이 남습니다.
          </GuideGood>
          <GuideBad
            title="선택한 탭의 내용만 따로 그리기"
            code={
              '<TabGroup value={tab} onChange={setTab}>\n  <Tab value="basic" label="기본 정보" />\n  <Tab value="role" label="권한" />\n</TabGroup>\n{tab === "basic" && <UserBasicForm />}\n{tab === "role" && <UserRoleForm />}'
            }
          >
            탭을 옮길 때마다 내용이 새로 그려져, 입력 중이던 값이 사라집니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="Tab을 TabGroup 바로 아래에"
            code={
              '<TabGroup>\n  <Tab value="basic" label="기본 정보" />\n  {canEditRole && <Tab value="role" label="권한" />}\n</TabGroup>'
            }
          >
            조건부로 숨길 때도 <code>&&</code>로 <code>Tab</code>을 바로
            놓습니다.
          </GuideGood>
          <GuideBad
            title="Fragment나 다른 컴포넌트로 감싸기"
            code={
              '<TabGroup>\n  <>\n    <Tab value="basic" label="기본 정보" />\n    <Tab value="role" label="권한" />\n  </>\n</TabGroup>'
            }
          >
            <code>TabGroup</code>은 바로 아래의 <code>Tab</code>만 읽어, 감싼
            탭은 보이지 않습니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideComponentPage>
  );
}
