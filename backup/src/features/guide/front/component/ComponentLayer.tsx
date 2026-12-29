/**
 * 프론트 가이드의 알림·확인창 · 팝업 화면(`/guide/front/component/layer`)을 정의한다.
 *
 * `alertLayer()`, `confirmLayer()`, `popupLayer()`의 옵션, 고쳐서 실행할 수 있는 예제, 맞는 쓰임과 틀린 쓰임을 보여준다.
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

/** 알림·확인창이 함께 쓰는 옵션(크기, 모양)의 행. 여러 props 표가 함께 씀 */
const MESSAGE_LAYER_COMMON_PROP_ROWS = (
  <>
    <GuideProp
      name="size"
      type='"xs" | "sm" | "md" | "lg" | "xl"'
      example="LayerSizeExample"
    >
      너비 280 · 320 · 400 · 520 · 640px. 없으면 내용에 맞춥니다 (320 ~ 480px).
    </GuideProp>
    <GuideProp name="width" type="number | string" example="LayerSizeExample">
      너비. 숫자는 px. <code>size</code>보다 우선합니다.
    </GuideProp>
    <GuideProp
      name="draggable"
      type="boolean"
      defaultValue="true"
      example="LayerDraggableExample"
    >
      창을 끌어 옮길 수 있는지 여부.
    </GuideProp>
    <GuideProp name="className" type="string" example="LayerClassNameExample">
      창에 붙일 클래스. 바깥 여백 같은 배치에만 씁니다. 크기는 <code>size</code>
      ·<code>width</code>로 고릅니다.
    </GuideProp>
  </>
);

/**
 * 알림·확인창 · 팝업 가이드 화면을 그린다.
 */
export default function ComponentLayer() {
  return (
    <GuideComponentPage path="components/common/layerModal/LayerModal">
      <GuidePropsSection>
        <GuideDescription>
          세 함수 모두 창이 닫히면 결과를 돌려주는 Promise입니다.{" "}
          <code>await</code>로 받고, X로 닫으면 결과는 <code>null</code>
          입니다. 창 안의 그리는 컴포넌트(<code>LayerModal</code>)는{" "}
          <code>main.tsx</code>에 한 번만 놓여 있습니다.
        </GuideDescription>

        <GuidePropsTable component="alertLayer">
          <GuideProp
            name="message"
            type="ReactNode"
            required
            example="LayerAlertBasicExample"
          >
            본문. 첫 번째 인자입니다. 문자열의 <code>\n</code>은 줄바꿈으로
            보입니다.
          </GuideProp>
          <GuideProp
            name="title"
            type="string"
            example="LayerAlertBasicExample"
          >
            제목. 없으면 본문만 보입니다.
          </GuideProp>
          <GuideProp
            name="type"
            type='"I" | "S" | "W" | "D"'
            defaultValue='"I"'
            example="LayerAlertTypeExample"
          >
            종류. 정보 · 성공 · 주의 · 위험. 아이콘과 색이 바뀝니다.
          </GuideProp>
          <GuideProp name="icon" type="string" example="LayerTextExample">
            아이콘을 바꿀 때 쓰는 Lucide 아이콘 이름. 기본은 <code>type</code>에
            따릅니다.
          </GuideProp>
          <GuideProp
            name="confirmText"
            type="string"
            defaultValue='"확인"'
            example="LayerTextExample"
          >
            버튼 글자.
          </GuideProp>
          {MESSAGE_LAYER_COMMON_PROP_ROWS}
          <GuideProp
            name="callback"
            type="(result: true | null) => void"
            example="LayerCallbackExample"
          >
            닫힌 뒤 실행할 함수. <code>await</code>로 받을 수 없는 곳에서만
            씁니다.
          </GuideProp>
        </GuidePropsTable>
        <GuidePropsTable component="confirmLayer">
          <GuideProp
            name="message"
            type="ReactNode"
            required
            example="LayerConfirmBasicExample"
          >
            본문. 첫 번째 인자입니다.
          </GuideProp>
          <GuideProp
            name="title"
            type="string"
            example="LayerConfirmBasicExample"
          >
            제목. 묻는 말을 씁니다 (메뉴를 삭제할까요?).
          </GuideProp>
          <GuideProp
            name="type"
            type='"I" | "S" | "W" | "D"'
            defaultValue='"W"'
            example={["LayerConfirmTypeExample", "LayerConfirmBasicExample"]}
          >
            종류. <code>D</code>면 기본 확인 버튼이 위험 색이 됩니다.
          </GuideProp>
          <GuideProp
            name="icon"
            type="string"
            example="LayerConfirmBasicExample"
          >
            아이콘을 바꿀 때 쓰는 Lucide 아이콘 이름. 기본은 <code>type</code>에
            따릅니다.
          </GuideProp>
          <GuideProp
            name="confirmText"
            type="string"
            defaultValue='"확인"'
            example="LayerConfirmBasicExample"
          >
            확인 버튼 글자. 작업 이름(삭제, 저장)으로 씁니다.{" "}
            <code>buttons</code>가 있으면 무시합니다.
          </GuideProp>
          <GuideProp
            name="cancelText"
            type="string"
            defaultValue='"취소"'
            example="LayerTextExample"
          >
            취소 버튼 글자. <code>buttons</code>가 있으면 무시합니다.
          </GuideProp>
          <GuideProp
            name="buttons"
            type="ConfirmButtonType[]"
            example="LayerConfirmButtonsExample"
          >
            버튼을 직접 정합니다. 왼쪽부터 놓이고, 누른 버튼의{" "}
            <code>value</code>를 돌려줍니다. 항목: <code>text</code>{" "}
            <code>value</code> <code>variant</code> <code>action</code>{" "}
            <code>icon</code>
          </GuideProp>
          {MESSAGE_LAYER_COMMON_PROP_ROWS}
          <GuideProp
            name="callback"
            type="(result: ConfirmButtonValueType | null) => void"
            example="LayerCallbackExample"
          >
            닫힌 뒤 실행할 함수. <code>await</code>로 받을 수 없는 곳에서만
            씁니다.
          </GuideProp>
        </GuidePropsTable>
        <GuidePropsTable component="popupLayer">
          <GuideProp
            name="component"
            type="ComponentType<PopupLayerProps>"
            required
            example="LayerPopupBasicExample"
          >
            팝업 컴포넌트. 첫 번째 인자입니다. 파일 이름은 <code>Popup</code>
            으로 끝납니다 (<code>UserSelectPopup.tsx</code>).
          </GuideProp>
          <GuideProp
            name="title"
            type="string"
            required
            example="LayerPopupBasicExample"
          >
            머리글 제목.
          </GuideProp>
          <GuideProp name="data" type="TData" example="LayerPopupBasicExample">
            팝업에 넘길 값. 팝업이 <code>data</code>를 받으면 꼭 넘깁니다.
          </GuideProp>
          <GuideProp
            name="size"
            type='"xs" | "sm" | "md" | "lg" | "xl" | "full"'
            example="LayerPopupSizeExample"
          >
            너비 360 · 480 · 720 · 960 · 1200px. <code>full</code>은 화면에서
            사방 24px만 남깁니다. 없으면 내용에 맞춥니다.
          </GuideProp>
          <GuideProp
            name="width"
            type="number | string"
            example="LayerPopupWidthExample"
          >
            너비. 숫자는 px. <code>size</code>보다 우선합니다.
          </GuideProp>
          <GuideProp
            name="height"
            type="number | string"
            example="LayerPopupWidthExample"
          >
            높이. 숫자는 px. 없으면 내용에 맞춥니다.
          </GuideProp>
          <GuideProp
            name="draggable"
            type="boolean"
            defaultValue="true"
            example="LayerDraggableExample"
          >
            머리글을 잡고 끌어 옮길 수 있는지 여부.
          </GuideProp>
          <GuideProp
            name="className"
            type="string"
            example="LayerClassNameExample"
          >
            창에 붙일 클래스. 바깥 여백 같은 배치에만 씁니다. 크기는{" "}
            <code>size</code>·<code>width</code>·<code>height</code>로 고릅니다.
          </GuideProp>
          <GuideProp
            name="callback"
            type="(result: TResult | null) => void"
            example="LayerCallbackExample"
          >
            닫힌 뒤 실행할 함수. <code>await</code>로 받을 수 없는 곳에서만
            씁니다.
          </GuideProp>
        </GuidePropsTable>
        <GuidePropsTable component="PopupLayerProps">
          <GuideProp name="data" type="TData" example="LayerPopupBasicExample">
            <code>popupLayer()</code>의 <code>data</code>로 넘겨받은 값.
          </GuideProp>
          <GuideProp
            name="close"
            type="(result?: TResult) => void"
            example="LayerPopupBasicExample"
          >
            팝업을 닫는 함수. 넘긴 값이 <code>popupLayer()</code>의 결과가 되고,
            값 없이 닫으면 결과는 <code>null</code>입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuidePropsTable component="PopupLayerFooter">
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="LayerPopupBasicExample"
          >
            하단에 둘 버튼. 오른쪽에 모이고, 본문이 길어 스크롤돼도 창 아래에
            붙어 있습니다.
          </GuideProp>
        </GuidePropsTable>
      </GuidePropsSection>

      <GuideExampleSection>
        <GuideExample file="LayerAlertBasicExample" title="알림창">
          사용자가 꼭 읽어야 하는 결과를 알립니다. 가볍게 알리고 넘어갈 때는
          toast를 씁니다.
          <GuideHint>버튼을 눌러 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="LayerAlertTypeExample" title="종류">
          종류에 따라 아이콘과 색이 바뀝니다. 서버 오류는 공통 에러 처리가 D로
          띄우므로 화면에서 따로 띄우지 않습니다.
        </GuideExample>

        <GuideExample file="LayerConfirmBasicExample" title="확인창">
          되돌릴 수 없는 작업 전에 묻습니다. 확인 버튼 글자는 작업 이름으로
          쓰고, 삭제는 <code>type="D"</code>로 위험 색을 줍니다.
          <GuideHint>삭제를 눌러 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="LayerConfirmTypeExample" title="확인창 종류">
          알림창과 같은 아이콘과 색이고, <code>D</code>면 확인 버튼도 위험 색이
          됩니다.
        </GuideExample>

        <GuideExample
          file="LayerConfirmButtonsExample"
          title="버튼 직접 정하기"
        >
          확인·취소 말고 고를 것이 더 있을 때 버튼을 직접 정합니다. 누른 버튼의{" "}
          <code>value</code>가 결과로 옵니다.
        </GuideExample>

        <GuideExample file="LayerSizeExample" title="크기">
          알림·확인창은 내용에 맞춰 넓어집니다. 긴 내용이 좁게 줄바꿈될 때만
          지정합니다.
        </GuideExample>

        <GuideExample file="LayerTextExample" title="아이콘·버튼 글자">
          기본 아이콘과 버튼 글자로 뜻이 잘 드러나지 않을 때만 바꿉니다. 버튼
          글자는 작업 이름으로 씁니다.
          <GuideHint>두 버튼을 눌러 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="LayerCallbackExample" title="닫힌 뒤 실행">
          보통은 <code>await</code>로 결과를 받습니다. <code>async</code> 함수로
          만들 수 없는 곳에서만 <code>callback</code>을 넘깁니다. 받는 값은{" "}
          <code>await</code>로 받을 때와 같습니다.
          <GuideHint>창을 닫으면 토스트로 결과가 보입니다</GuideHint>
        </GuideExample>

        <GuideExample file="LayerDraggableExample" title="끌어 옮기기">
          창은 기본으로 끌어 옮길 수 있습니다. 옮기지 못하게 할 창에만 false를
          줍니다.
        </GuideExample>

        <GuideExample file="LayerClassNameExample" title="배치">
          창은 화면 가운데에 열립니다. 위치를 옮길 때는 바깥 여백만 넘깁니다.
          업무 팝업은 폭 767px 이하에서 화면 전체로 열리므로 <code>md:</code>를
          붙여 PC에만 줍니다.
        </GuideExample>

        <GuideExample file="LayerPopupBasicExample" title="업무 팝업">
          팝업 컴포넌트는 <code>data</code>와 <code>close</code>를 받고, 하단
          버튼은 <code>PopupLayerFooter</code> 안에 둡니다. 고른 값은{" "}
          <code>close(값)</code>으로 돌려줍니다.
          <GuideHint>사용자를 골라 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="LayerPopupSizeExample" title="팝업 크기">
          팝업은 내용의 양에 맞춰 크기를 고릅니다. 폭 767px 이하에서는 크기와
          상관없이 화면 전체로 엽니다.
        </GuideExample>

        <GuideExample file="LayerPopupWidthExample" title="팝업 너비·높이">
          크기 단계에 맞지 않을 때만 너비·높이를 지정합니다. 내용이 높이를
          넘으면 팝업 안에서 스크롤합니다.
        </GuideExample>
      </GuideExampleSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="await로 결과를 받고 갈라지기"
            code={
              'const isConfirmed = await confirmLayer("삭제할까요?", { type: "D" });\n\nif (!isConfirmed) return;\n\nawait deleteMenu(menuId);'
            }
          >
            취소와 X로 닫기를 같은 길로 처리합니다.
          </GuideGood>
          <GuideBad
            title="브라우저 창 쓰기"
            code='if (!window.confirm("삭제할까요?")) return;'
          >
            모양이 다르고 화면 전체가 멈춥니다. 창은 모두 공통 함수로 엽니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood title="팝업은 고른 값만 돌려주기" code="close(user);">
            저장이나 화면 갱신은 <code>popupLayer()</code>를 부른 화면이 결과를
            받아서 합니다.
          </GuideGood>
          <GuideBad
            title="팝업에 화면의 setter 넘기기"
            code={
              'popupLayer(UserSelectPopup, {\n  title: "사용자 선택",\n  data: { setUser },\n});'
            }
          >
            팝업이 화면의 상태를 직접 바꾸면 어디서 바뀌는지 찾기 어렵습니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideComponentPage>
  );
}
