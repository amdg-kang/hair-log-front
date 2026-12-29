/**
 * 프론트 가이드의 Button 화면(`/guide/front/component/button`)을 정의한다.
 *
 * `Button`과 `ButtonGroup`의 props, 고쳐서 실행할 수 있는 예제, 맞는 쓰임과 틀린 쓰임을 보여준다.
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
import { GuideDescription } from "@/features/guide/GuidePage";
import { GuideProp, GuidePropsTable } from "@/features/guide/GuidePropsTable";
import {
  GuideBad,
  GuideGood,
  GuideUsage,
  GuideUsageSection,
} from "@/features/guide/GuideUsage";

/**
 * Button 가이드 화면을 그린다.
 */
export default function ComponentButton() {
  return (
    <GuideComponentPage path="components/common/Button">
      <GuidePropsSection>
        <GuideDescription>
          표에 없는 <code>&lt;button&gt;</code> 속성(<code>onClick</code>,{" "}
          <code>aria-label</code>, <code>ref</code> 등)도 그대로 받습니다.
        </GuideDescription>

        <GuidePropsTable component="Button">
          <GuideProp
            name="variant"
            type='"line" | "fill" | "soft" | "ghost"'
            defaultValue='action의 기본 모양, 없으면 "line"'
            example={["ButtonVariantExample", "ButtonBasicExample"]}
          >
            모양. 색은 <code>action</code>의 톤(기본·강조·위험)으로 정해지고,{" "}
            <code>action</code>이 없으면 모양마다 기본 톤(<code>line</code>·
            <code>ghost</code>는 기본, <code>fill</code>·<code>soft</code>는
            강조)을 씁니다. <code>ghost</code>는 목록 행처럼 아이콘만 두는
            자리에 씁니다.
          </GuideProp>
          <GuideProp
            name="action"
            type="ButtonActionType"
            example={["ButtonActionExample", "ButtonBasicExample"]}
          >
            작업의 종류. 기본 아이콘, 톤, 모양을 정합니다. <code>search</code>·
            <code>save</code>는 강조 톤에 채움, <code>delete</code>는 위험 톤,
            나머지는 기본 톤에 흰 바탕입니다. <code>addRow</code>·
            <code>deleteRow</code>는 그리드 제목 버튼의 행 추가·선택 행 삭제에
            씁니다. 값: <code>search</code> <code>add</code> <code>update</code>{" "}
            <code>delete</code> <code>addRow</code> <code>deleteRow</code>{" "}
            <code>save</code> <code>cancel</code> <code>reset</code>{" "}
            <code>restore</code> <code>download</code> <code>upload</code>
          </GuideProp>
          <GuideProp
            name="size"
            type='"xs" | "sm" | "md" | "lg" | "xl"'
            defaultValue='"md"'
            example={["ButtonSizeExample", "ButtonFormFooterExample"]}
          >
            높이 28 · 32 · 38 · 44 · 52px. 폼 입력과 같은 단계라 나란히 두면
            높이가 맞습니다.
          </GuideProp>
          <GuideProp
            name="icon"
            type="string | null"
            example="ButtonIconExample"
          >
            글자 앞에 둘 Lucide 아이콘 이름 (<code>refresh-cw</code>).{" "}
            <code>action</code>의 기본 아이콘보다 우선하고, <code>null</code>
            이면 기본 아이콘도 두지 않습니다. 글자 없이 두면 정사각형이 되고{" "}
            <code>aria-label</code>이 필수입니다.
          </GuideProp>
          <GuideProp
            name="loading"
            type="boolean"
            defaultValue="false"
            example="ButtonLoadingExample"
          >
            처리 중. 스피너를 보여주고 누를 수 없습니다. 버튼 너비는
            그대로입니다.
          </GuideProp>
          <GuideProp
            name="disabled"
            type="boolean"
            defaultValue="false"
            example="ButtonDisabledExample"
          >
            비활성. 흐리게 보이고 툴팁도 뜨지 않습니다.
          </GuideProp>
          <GuideProp
            name="width"
            type="number | string"
            example="ButtonWidthExample"
          >
            너비. 숫자는 px. <code>size</code>보다 우선합니다.
          </GuideProp>
          <GuideProp
            name="height"
            type="number | string"
            example="ButtonWidthExample"
          >
            높이. 숫자는 px. <code>size</code>보다 우선합니다.
          </GuideProp>
          <GuideProp
            name="title"
            type="string"
            example={["ButtonTitleExample", "ButtonIconExample"]}
          >
            마우스를 올리면 툴팁으로 보여줄 설명. 아이콘만 있는 버튼은 생략하면{" "}
            <code>aria-label</code>을 보여주고, <code>""</code>이면 툴팁이
            없습니다. 터치로는 뜨지 않아 PC에서만 보입니다.
          </GuideProp>
          <GuideProp
            name="type"
            type='"button" | "submit" | "reset"'
            defaultValue='"button"'
            example="ButtonTypeExample"
          >
            폼 안에 있어도 실수로 제출되지 않게 기본이 <code>button</code>
            입니다.
          </GuideProp>
          <GuideProp
            name="className"
            type="string"
            example="ButtonClassNameExample"
          >
            배치(바깥 여백, 너비, 정렬)에만 씁니다. 색·크기는{" "}
            <code>variant</code>·<code>size</code>로 고릅니다.
          </GuideProp>
        </GuidePropsTable>
        <GuidePropsTable component="ButtonGroup">
          <GuideProp
            name="align"
            type='"left" | "center" | "right" | "between"'
            defaultValue='"left"'
            example={["ButtonGroupAlignExample", "ButtonFormFooterExample"]}
          >
            가로 정렬. 버튼 사이 간격은 8px로 정해져 있습니다.
          </GuideProp>
          <GuideProp
            name="full"
            type="boolean"
            defaultValue="false"
            example={["ButtonGroupFullExample", "ButtonFormFooterExample"]}
          >
            버튼들이 묶음의 너비를 같은 비율로 나눠 씁니다. 모바일 하단 버튼에
            씁니다.
          </GuideProp>
          <GuideProp
            name="className"
            type="string"
            example="ButtonClassNameExample"
          >
            배치(바깥 여백, 너비)에만 씁니다.
          </GuideProp>
        </GuidePropsTable>
      </GuidePropsSection>

      <GuideExampleSection>
        <GuideExample file="ButtonBasicExample" title="기본">
          아무 값도 주지 않으면 흰 바탕 버튼입니다. 조회·저장은{" "}
          <code>action</code>만 주면 채운 강조 버튼이 됩니다.
        </GuideExample>

        <GuideExample file="ButtonVariantExample" title="모양">
          모양마다 톤이 기본·강조·위험인 색이 정해져 있습니다. 첫 버튼은{" "}
          <code>action</code> 없이 모양의 기본 톤이고, 나머지는{" "}
          <code>action</code>의 톤입니다. <code>ghost</code>는 테두리가 없어
          목록 행이나 카드 모서리의 아이콘 버튼에 씁니다.
          <GuideHint>variant 값을 바꿔 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="ButtonActionExample" title="작업 종류">
          작업마다 기본 아이콘, 색, 모양이 정해집니다. 작업 버튼은 아이콘과{" "}
          <code>variant</code>를 따로 넘기지 않고 <code>action</code>만 줘서
          어느 화면에서나 같게 합니다. 채운 삭제 버튼(
          <code>variant="fill"</code>)은 확인창의 삭제에만 씁니다.
        </GuideExample>

        <GuideExample file="ButtonSizeExample" title="크기">
          폼 입력과 같은 단계입니다. 조회 조건 줄처럼 입력칸 옆에 두면 높이가
          맞습니다.
          <GuideHint>size="xl"을 지우면 기본 md가 됩니다</GuideHint>
        </GuideExample>

        <GuideExample file="ButtonIconExample" title="아이콘">
          작업 종류에 없는 버튼은 <code>icon</code>으로 아이콘을 줍니다.{" "}
          <code>action</code>의 기본 아이콘을 바꿀 때도 <code>icon</code>을
          주고, 빼려면 <code>null</code>을 줍니다. 글자 없이 아이콘만 두면
          정사각형이 되고, 이때 <code>aria-label</code>을 꼭 주면 그 값이
          툴팁으로도 보입니다.
          <GuideHint>아이콘 이름은 lucide.dev/icons에서 찾습니다</GuideHint>
        </GuideExample>

        <GuideExample file="ButtonLoadingExample" title="처리 중">
          저장처럼 시간이 걸리는 작업 동안 다시 누르지 못하게 합니다. API 호출은
          공통 로딩 표시가 있으니 화면을 잠그지 않는 작업에 씁니다.
          <GuideHint>버튼을 눌러 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="ButtonDisabledExample" title="비활성">
          조건이 맞을 때만 누를 수 있게 합니다. 행 선택 버튼으로 상태를 바꿔
          봅니다.
        </GuideExample>

        <GuideExample file="ButtonWidthExample" title="너비·높이">
          단계에 없는 크기만 지정합니다. 숫자는 px이고 문자열은 CSS 값
          그대로입니다.
        </GuideExample>

        <GuideExample file="ButtonTitleExample" title="툴팁" device="pc">
          버튼 이름만으로 부족할 때 설명을 더합니다. 아이콘만 있는 버튼은{" "}
          <code>aria-label</code>이 툴팁이 됩니다. 툴팁은 터치로 뜨지 않아 PC
          전용입니다.
          <GuideHint>마우스를 올려 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="ButtonTypeExample" title="제출 버튼">
          폼을 제출할 버튼에만 <code>type="submit"</code>을 줍니다. 그 밖의
          버튼은 폼 안에 있어도 제출하지 않습니다.
          <GuideHint>입력칸에서 Enter를 눌러 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="ButtonClassNameExample" title="배치">
          <code>className</code>에는 바깥 여백·너비·정렬만 넘깁니다. 색·크기는{" "}
          <code>variant</code>·<code>size</code>로 고릅니다.
        </GuideExample>

        <GuideExample file="ButtonGroupAlignExample" title="묶음 정렬">
          버튼 묶음을 왼쪽, 가운데, 오른쪽, 양 끝에 둡니다. 입력 화면 아래의
          취소·저장은 오른쪽에 둡니다.
          <GuideHint>이름표 틀은 예제용이라 코드에서 뺐습니다</GuideHint>
        </GuideExample>

        <GuideExample file="ButtonGroupFullExample" title="묶음 꽉 채우기">
          모바일 하단 버튼처럼 버튼들이 같은 너비로 줄을 채웁니다.
        </GuideExample>

        <GuideExample
          file="ButtonFormFooterExample"
          title="입력 화면 아래 버튼"
        >
          PC는 오른쪽에 모으고, 모바일은 크게 줄을 채웁니다. 기기에 따라 소스가
          다른 예제라 PC와 모바일을 골라 각각의 소스를 봅니다.
        </GuideExample>
      </GuideExampleSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="모양은 props로"
            code={
              '<Button action="delete" size="lg" className="ml-auto">\n  삭제\n</Button>'
            }
          >
            <code>className</code>에는 배치(<code>ml-auto</code>)만 넘깁니다.
          </GuideGood>
          <GuideBad
            title="클래스로 색·크기 덮어쓰기"
            code={
              '<Button className="bg-red-500 text-white h-12">\n  삭제\n</Button>'
            }
          >
            컴포넌트 안의 클래스와 부딪혀 어느 쪽이 적용될지 보장되지 않습니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="아이콘만 있으면 aria-label"
            code='<Button variant="ghost" icon="pencil" aria-label="수정" />'
          >
            화면 읽기 프로그램이 읽고, 마우스를 올리면 툴팁으로도 보입니다.
          </GuideGood>
          <GuideBad
            title="아이콘 버튼을 따로 만들기"
            code={
              '<button className="icon-btn">\n  <Icon name="pencil" />\n</button>'
            }
          >
            <code>&lt;button&gt;</code>을 직접 쓰지 않고 <code>Button</code>의{" "}
            <code>icon</code>을 씁니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideComponentPage>
  );
}
