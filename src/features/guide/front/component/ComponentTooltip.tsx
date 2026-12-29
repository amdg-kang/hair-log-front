/**
 * 프론트 가이드의 Tooltip 화면(`/guide/front/component/tooltip`)을 정의한다.
 *
 * `Tooltip`의 props, 고쳐서 실행할 수 있는 예제, 맞는 쓰임과 틀린 쓰임을 보여준다.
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
 * Tooltip 가이드 화면을 그린다.
 */
export default function ComponentTooltip() {
  return (
    <GuideComponentPage path="components/common/Tooltip">
      <GuidePropsSection>
        <GuideDescription>
          버튼의 설명은 감싸지 않고 <code>Button</code>의 <code>title</code>로
          줍니다.
        </GuideDescription>

        <GuidePropsTable component="Tooltip">
          <GuideProp
            name="children"
            type="ReactElement"
            required
            example="TooltipBasicExample"
          >
            툴팁을 붙일 요소 하나 (대상 요소). ref와 이벤트를 받을 수 있어야
            합니다. <code>&lt;button&gt;</code>, <code>&lt;a&gt;</code>,{" "}
            <code>Button</code>, <code>Badge</code>, <code>tabIndex</code>를 준{" "}
            <code>&lt;span&gt;</code> 등.
          </GuideProp>
          <GuideProp
            name="content"
            type="ReactNode"
            required
            example="TooltipBasicExample"
          >
            표시할 내용. 비어 있으면(<code>""</code>, <code>null</code>) 띄우지
            않습니다. 문자열의 <code>\n</code>은 줄바꿈입니다.
          </GuideProp>
          <GuideProp name="title" type="string" example="TooltipHelpExample">
            내용 위의 제목 줄. 주로 <code>help</code> 모양에서 항목 이름을
            넣습니다. 닫기 버튼도 이 줄에 둡니다.
          </GuideProp>
          <GuideProp
            name="icon"
            type="string"
            example={["TooltipIconExample", "TooltipHelpExample"]}
          >
            내용 앞에 둘 Lucide 아이콘 이름 (<code>info</code>,{" "}
            <code>circle-question-mark</code>). <code>title</code>이 있으면 제목
            앞에 작게 둡니다.
          </GuideProp>
          <GuideProp
            name="variant"
            type='"basic" | "help"'
            defaultValue='"basic"'
            example={["TooltipVariantExample", "TooltipHelpExample"]}
          >
            모양. <code>basic</code>은 버튼 설명처럼 짧은 한두 줄에,{" "}
            <code>help</code>는 입력 항목의 도움말처럼 읽을 거리가 있는 설명에
            씁니다. 지금은 색과 크기가 같고, <code>help</code>는 한 줄이
            길어지지 않게 최대 너비만 좁습니다.
          </GuideProp>
          <GuideProp
            name="trigger"
            type='"hover" | "click" | "focus"'
            defaultValue='"hover"'
            example={[
              "TooltipClickExample",
              "TooltipHelpExample",
              "TooltipFocusExample",
            ]}
          >
            여는 방식. <code>hover</code>는 마우스를 올리거나 키보드로 포커스할
            때, <code>click</code>은 누를 때, <code>focus</code>는 포커스가 있는
            동안입니다. 터치에서는 <code>click</code>만 열립니다.
          </GuideProp>
          <GuideProp
            name="position"
            type='"top" | "bottom" | "left" | "right" | "move"'
            defaultValue='"bottom"'
            example={["TooltipPositionExample", "TooltipMoveExample"]}
          >
            나타나는 쪽. 공간이 모자라면 반대쪽으로 뒤집힙니다.{" "}
            <code>move</code>는 마우스를 따라갑니다.
          </GuideProp>
          <GuideProp
            name="align"
            type='"left" | "center" | "right"'
            defaultValue='"left"'
            example="TooltipAlignExample"
          >
            대상 요소에 대해 툴팁을 맞추는 쪽.
          </GuideProp>
          <GuideProp
            name="arrow"
            type="boolean"
            defaultValue="true"
            example="TooltipAlignExample"
          >
            꼭지 표시 여부.
          </GuideProp>
          <GuideProp
            name="arrowPosition"
            type='"left" | "center" | "right"'
            defaultValue="align과 같음"
            example="TooltipAlignExample"
          >
            툴팁에서 꼭지가 놓일 자리.
          </GuideProp>
          <GuideProp
            name="closeButton"
            type="boolean"
            defaultValue="false"
            example="TooltipClickExample"
          >
            닫기(X) 버튼 표시 여부. 주로 <code>trigger="click"</code>과 함께
            씁니다.
          </GuideProp>
          <GuideProp
            name="closeDelay"
            type="number"
            defaultValue="0"
            example="TooltipCloseDelayExample"
          >
            마우스가 대상 요소를 벗어난 뒤 닫힐 때까지 기다리는 시간(ms). 그
            사이에 툴팁 위로 옮겨 가면 닫히지 않습니다.
          </GuideProp>
          <GuideProp
            name="disabled"
            type="boolean"
            defaultValue="false"
            example="TooltipDisabledExample"
          >
            띄우지 않습니다. 메뉴 패널이 열려 있을 때처럼 잠시 끌 때 씁니다.
            열려 있던 툴팁도 닫힙니다.
          </GuideProp>
          <GuideProp
            name="overflowOnly"
            type="boolean"
            defaultValue="false"
            example="TooltipOverflowExample"
          >
            대상 요소의 글자가 잘렸을(말줄임) 때만 띄웁니다.
          </GuideProp>
          <GuideProp
            name="width"
            type="number | string"
            example="TooltipWidthExample"
          >
            너비. 숫자는 px. 없으면 내용에 맞추고 최대 512px(help는
            300px)입니다. <code>"target"</code>이면 대상 요소와 같은 너비입니다.
          </GuideProp>
          <GuideProp
            name="boundary"
            type="HTMLElement | null"
            example="TooltipBoundaryExample"
          >
            툴팁이 벗어나지 않을 영역. 없으면 화면입니다. 주면 너비는 내용에
            맞추되 최대 너비(512px, help는 300px) 대신 이 영역 안에 남은
            너비까지 늘고, 위치도 이 영역 안으로 옮깁니다. 요소는{" "}
            <code>useState</code>를 ref로 넘겨 받습니다. 화면 제목의 설명 툴팁이
            내용 영역을 넘겨 씁니다.
          </GuideProp>
        </GuidePropsTable>
      </GuidePropsSection>

      <GuideExampleSection>
        <GuideDescription>
          마우스를 올려 여는 툴팁은 터치로 뜨지 않아 PC 전용입니다.
        </GuideDescription>

        <GuideExample file="TooltipBasicExample" title="기본" device="pc">
          마우스를 올리거나 Tab으로 포커스하면 아래쪽, 왼쪽 맞춤으로 뜹니다.
          포커스를 받지 않는 요소에는 <code>tabIndex={"{0}"}</code>를 줍니다.
          <GuideHint>마우스를 올려 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="TooltipIconExample" title="아이콘" device="pc">
          내용 앞에 아이콘을 둡니다. 아이콘은 첫 줄 글자 높이에 맞춥니다.
          <GuideHint>마우스를 올려 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="TooltipVariantExample" title="모양" device="pc">
          지금은 색과 크기가 같고, <code>help</code>는 한 줄이 길어지지 않게
          최대 너비만 좁습니다.
          <GuideHint>마우스를 올려 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="TooltipPositionExample" title="위치" device="pc">
          화면 가장자리에서 공간이 모자라면 반대쪽으로 뒤집힙니다. 옆으로
          모자라면 대상의 반대쪽 끝에 맞추거나 화면 안으로 밀려 들어오고, 꼭지는
          그대로 대상을 가리킵니다.
          <GuideHint>마우스를 올려 보세요</GuideHint>
        </GuideExample>

        <GuideExample
          file="TooltipMoveExample"
          title="마우스 따라가기"
          device="pc"
        >
          차트나 넓은 영역처럼 마우스 위치마다 설명할 때 씁니다.
        </GuideExample>

        <GuideExample file="TooltipAlignExample" title="맞추는 쪽" device="pc">
          넓은 대상에서 툴팁을 맞추는 쪽과 꼭지 자리를 고릅니다.{" "}
          <code>arrowPosition</code>을 주지 않으면 꼭지는 <code>align</code>과
          같은 쪽에 놓입니다.
          <GuideHint>마우스를 올려 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="TooltipClickExample" title="눌러서 열기">
          읽을 거리가 있는 안내는 눌러서 엽니다. 다시 누르거나 바깥을 누르거나
          Esc를 누르면 닫힙니다. 터치에서도 열립니다.
          <GuideHint>버튼을 눌러 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="TooltipHelpExample" title="도움말 모양">
          항목 이름 옆의 도움말에 씁니다. 폼 입력의 <code>help</code>가 이
          모양입니다. 버튼에는 <code>title=""</code>을 주어 버튼 자체의 툴팁이
          함께 뜨지 않게 합니다.
          <GuideHint>물음표를 눌러 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="TooltipFocusExample" title="입력 안내" device="pc">
          입력칸에 포커스가 있는 동안 안내를 보여줍니다. 터치로 누른 포커스에는
          뜨지 않습니다.
          <GuideHint>입력칸을 눌러 보세요</GuideHint>
        </GuideExample>

        <GuideExample
          file="TooltipCloseDelayExample"
          title="닫히는 시간"
          device="pc"
        >
          툴팁 안의 글을 고르거나 읽도록 마우스를 툴팁 위로 옮길 시간을 줍니다.
          <GuideHint>마우스를 올렸다가 툴팁 위로 옮겨 보세요</GuideHint>
        </GuideExample>

        <GuideExample
          file="TooltipOverflowExample"
          title="잘린 글자"
          device="pc"
        >
          말줄임으로 잘린 칸에만 전체 내용을 띄웁니다. 목록의 긴 이름 칸에
          씁니다.
          <GuideHint>두 줄에 각각 마우스를 올려 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="TooltipWidthExample" title="너비" device="pc">
          기본은 내용에 맞춥니다. 숫자는 그 너비에서 줄바꿈하고,{" "}
          <code>"target"</code>은 대상 요소와 같은 너비입니다.
          <GuideHint>마우스를 올려 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="TooltipBoundaryExample" title="영역 안에서 늘리기">
          점선 영역을 <code>boundary</code>로 넘겼습니다. 툴팁은 내용 길이에
          맞추고, 길면 300px이 아니라 영역 안에 남은 너비까지 늘어난 뒤
          줄바꿈합니다. 영역을 벗어나지 않습니다.
          <GuideHint>? 아이콘을 눌러 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="TooltipDisabledExample" title="끄기" device="pc">
          대상 요소는 그대로 두고 툴팁만 잠시 끕니다.
          <GuideHint>
            끄기 버튼을 누른 뒤 조회 버튼에 마우스를 올려 보세요
          </GuideHint>
        </GuideExample>
      </GuideExampleSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="버튼 설명은 title로"
            code={
              '<Button variant="ghost" icon="download" aria-label="엑셀 다운로드" />\n\n<Button icon="refresh-cw" title="목록을 다시 조회합니다.">\n  새로고침\n</Button>'
            }
          >
            <code>Button</code>은 안에 툴팁이 있습니다. 아이콘만 있으면{" "}
            <code>aria-label</code>이, 아니면 <code>title</code>이 툴팁이
            됩니다.
          </GuideGood>
          <GuideBad
            title="아이콘 버튼을 Tooltip으로 감싸기"
            code={
              '<Tooltip content="엑셀 다운로드">\n  <Button variant="ghost" icon="download" aria-label="엑셀 다운로드" />\n</Tooltip>'
            }
          >
            버튼 자체의 툴팁과 감싼 툴팁이 함께 떠서 두 개가 겹칩니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="잘린 글자는 overflowOnly"
            code={
              '<Tooltip content={user.userNm} overflowOnly>\n  <span tabIndex={0} className="block truncate">\n    {user.userNm}\n  </span>\n</Tooltip>'
            }
          >
            글자가 잘린 칸에만 전체 내용이 뜹니다.
          </GuideGood>
          <GuideBad
            title="모든 칸에 같은 글 띄우기"
            code={
              '<Tooltip content={user.userNm}>\n  <span tabIndex={0} className="block truncate">\n    {user.userNm}\n  </span>\n</Tooltip>'
            }
          >
            다 보이는 칸에도 같은 글이 한 번 더 떠서 목록을 가립니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideComponentPage>
  );
}
