/**
 * 프론트 가이드의 폼 입력 화면(`/guide/front/component/form`)을 정의한다.
 *
 * `Form`, `Field`와 폼 입력 컴포넌트의 props, 고쳐서 실행할 수 있는 예제, 맞는 쓰임과 틀린 쓰임을 보여준다.
 */
import {
  GuideComponentPage,
  GuideComponentSection,
} from "@/features/guide/GuideComponentPage";
import { GuideExample, GuideHint } from "@/features/guide/GuideExample";
import { GuideDescription, GuideSection } from "@/features/guide/GuidePage";
import { GuideProp, GuidePropsTable } from "@/features/guide/GuidePropsTable";
import { GuideNote, GuideTable } from "@/features/guide/GuideTable";
import {
  GuideBad,
  GuideGood,
  GuideUsage,
  GuideUsageSection,
} from "@/features/guide/GuideUsage";

/**
 * 폼 입력 가이드 화면을 그린다.
 */
export default function ComponentForm() {
  return (
    <GuideComponentPage path="components/common/form/Form">
      <GuideDescription>
        폼 입력, 공통 검사 함수(<code>validateForm</code>), 타입(
        <code>FormErrorType</code>, <code>FormHandleType</code>,{" "}
        <code>OptionType</code>)은 모두 진입 파일 <code>form/Form</code>
        에서 가져옵니다. 날짜 입력(<code>DatePicker</code>,{" "}
        <code>DateRangePicker</code>)은 날짜 입력 화면에서 봅니다. 아래는
        컴포넌트마다 Props와 예제를 둡니다. Props의 예제를 누르면 그 예제로
        갑니다. 예제는 결과 위에서 PC와 모바일을 골라 봅니다. <b>코드 펼치기</b>
        를 누르면 예제 파일에서 꼭 필요한 부분만 보이고, 고친 뒤 <b>실행</b>(
        <code>Ctrl + Enter</code>
        )을 누르면 위 화면에 반영됩니다. 고친 내용은 저장되지 않습니다.
      </GuideDescription>

      <GuideComponentSection component="공통">
        <GuideDescription>
          모든 폼 입력이 함께 받는 props입니다. <code>Checkbox</code>,{" "}
          <code>Radio</code>, <code>Switch</code>는 크기가 하나라{" "}
          <code>size</code>가 없습니다. <code>Input</code>,{" "}
          <code>InputNumber</code>, <code>InputPhone</code>,{" "}
          <code>InputPassword</code>, <code>Textarea</code>는 표에 없는{" "}
          <code>&lt;input&gt;</code>·<code>&lt;textarea&gt;</code> 속성(
          <code>placeholder</code>, <code>autoFocus</code>, <code>ref</code>{" "}
          등)도 그대로 받습니다. <code>className</code>만 라벨까지 감싼 바깥
          틀에 붙습니다. 글자 길이는 <code>min</code>·<code>max</code>로
          정하므로 <code>minLength</code>·<code>maxLength</code>는 받지
          않습니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp name="label" type="string" example="FormLabelExample">
            입력 위에 보여줄 이름. 있으면 오류가 없어도 아래에 오류 문구 한 줄
            자리를 비워 두어, 오류가 생겨도 아래가 밀리지 않습니다.
          </GuideProp>
          <GuideProp
            name="required"
            type="boolean"
            defaultValue="false"
            example={["FormValidationExample", "FormLabelExample"]}
          >
            필수 입력. 라벨 옆에 <code>*</code>를 표시하고, 저장할 때 공통 검사(
            <code>validateForm</code>)가 빈 값을 오류로 봅니다. 공백만 있는
            글자, <code>null</code>, 빈 배열, 해제한 체크가 빈 값입니다.
          </GuideProp>
          <GuideProp name="help" type="string" example="FormLabelExample">
            라벨 옆 도움말 아이콘을 누르면 보여줄 설명. <code>\n</code>은
            줄바꿈입니다. 라벨이 있어야 보입니다.
          </GuideProp>
          <GuideProp
            name="error"
            type="string"
            example={["FormValidationExample", "FormLabelExample"]}
          >
            오류 문구. 넣은 그대로 빨간 테두리와 입력 아래 한 줄 문구로 보이고,
            긴 문구는 말줄임합니다. 비우면 사라집니다. 오류가 새로 생기면 그
            칸으로 스크롤하고 포커스합니다. 입력이 스스로 지우지 않으므로 값을
            고친 칸의 오류는 화면이 지웁니다.
          </GuideProp>
          <GuideProp
            name="size"
            type='"xs" | "sm" | "md" | "lg" | "xl"'
            defaultValue='"md"'
            example="FormSizeExample"
          >
            높이 28 · 32 · 38 · 44 · 52px. Button과 같은 단계입니다.{" "}
            <code>Checkbox</code>·<code>Radio</code>·<code>Switch</code>에는
            없습니다.
          </GuideProp>
          <GuideProp
            name="width"
            type="number | string"
            example="FormWidthExample"
          >
            너비. 숫자는 px. 없으면 놓인 자리의 너비를 채웁니다. 라벨과 오류
            문구까지 감싼 틀에 적용됩니다.
          </GuideProp>
          <GuideProp
            name="full"
            type="boolean"
            defaultValue="false"
            example="FormRowColsExample"
          >
            줄(<code>FormRow</code>, 조회 조건의 <code>SearchRow</code>)에서
            남은 칸을 채웁니다. 뒤에 오는 입력의 칸은 남깁니다. 줄 바로 아래에
            둔 입력에만 동작합니다. 입력을 <code>Field</code>로 묶었으면 안의
            입력이 아니라 <code>Field</code>에 줍니다. 그 밖의 자리에서는 아무
            일도 하지 않습니다.
          </GuideProp>
          <GuideProp
            name="height"
            type="number | string"
            example="FormWidthExample"
          >
            높이. 숫자는 px. <code>size</code>보다 우선합니다.{" "}
            <code>Textarea</code>는 <code>rows</code>보다 우선합니다.{" "}
            <code>Checkbox</code>·<code>Radio</code>·<code>Switch</code>에는
            없습니다.
          </GuideProp>
          <GuideProp
            name="disabled"
            type="boolean"
            defaultValue="false"
            example="FormStateExample"
          >
            비활성. 흐리게 보이고 바꿀 수 없습니다. 선택지 하나만 막을 때는{" "}
            <code>OptionType</code>의 <code>disabled</code>를 씁니다.
          </GuideProp>
          <GuideProp
            name="readOnly"
            type="boolean"
            defaultValue="false"
            example="FormStateExample"
          >
            읽기 전용. 회색 바탕이고 포커스와 복사는 됩니다. <code>Input</code>{" "}
            계열과 <code>Textarea</code>에만 있습니다.
          </GuideProp>
          <GuideProp name="className" type="string" example="FormWidthExample">
            배치(바깥 여백, 너비, 정렬)에만 씁니다. 크기는 <code>size</code>·
            <code>width</code>로 고릅니다.
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="FormLabelExample" title="라벨·오류">
          라벨이 있으면 오류가 없어도 아래 한 줄을 비워 둡니다. 라벨이 없는
          입력(조회 조건 줄 등)은 오류가 있을 때만 문구 줄이 생깁니다. 긴 문구는
          말줄임하고 마우스를 올리면 전체가 보입니다.
        </GuideExample>

        <GuideExample file="FormSizeExample" title="크기">
          Button과 같은 단계입니다. 같은 크기의 버튼과 나란히 두면 높이가
          맞습니다.
        </GuideExample>

        <GuideExample file="FormWidthExample" title="너비·높이·배치">
          기본은 놓인 자리의 너비를 채웁니다. 정해진 너비·높이는{" "}
          <code>width</code>·<code>height</code>로, 남은 자리 채우기 같은 배치는{" "}
          <code>className</code>으로 줍니다. 라벨이 없는 입력에는{" "}
          <code>aria-label</code>을 줍니다.
        </GuideExample>

        <GuideExample file="FormStateExample" title="읽기 전용·비활성">
          읽기 전용은 포커스와 복사가 되고, 비활성은 흐리게 보이며 포커스도 받지
          않습니다. 비활성 칸에는 오류 테두리를 그리지 않습니다.
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="Form">
        <GuideDescription>
          폼 입력을 감싸고, 안의 입력값이 바뀌면 <code>onChange</code>로
          알립니다. 값은 없습니다. 표에 없는 <code>&lt;form&gt;</code> 속성(
          <code>id</code>, <code>aria-label</code> 등)도 그대로 받습니다.{" "}
          <code>ref</code>만 <code>&lt;form&gt;</code> 요소가 아니라 공통 검사에
          씁니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="onChange"
            type="(name: string, value: unknown) => void"
            example="FormBasicExample"
          >
            안의 입력값이 바뀔 때. 바뀐 입력의 <code>name</code>과 바뀐 값을
            받습니다. 화면은 받은 값을 <code>form</code>에 넣습니다. 폼 입력은
            넘긴 <code>value</code>만 보여주므로, 넣지 않으면 입력칸의 값이
            바뀌지 않습니다. 검사는 여기서 하지 않습니다. 값에 따라 다른 칸을
            비우는 것 같은 처리는 이 함수에 더합니다.
          </GuideProp>
          <GuideProp
            name="ref"
            type="Ref<FormHandleType>"
            example="FormValidationExample"
          >
            공통 검사에 쓸 ref. <code>useRef&lt;FormHandleType&gt;(null)</code>
            로 만들어 넘기고, 저장할 때 <code>validateForm(formRef)</code>에
            넘깁니다. 안에 있는 입력들의 props(<code>required</code>,{" "}
            <code>min</code>, <code>max</code> 등)를 읽기 위한 것이고,{" "}
            <code>&lt;form&gt;</code> 요소를 가리키지 않습니다.
          </GuideProp>
          <GuideProp
            name="cols"
            type="1 | 2 | 3 | 4 | 5"
            defaultValue="3"
            example="FormRowColsExample"
          >
            안의 줄(<code>FormRow</code>)의 PC 칸 수. 줄에 <code>cols</code>를
            주면 그 줄만 그 값을 씁니다.
          </GuideProp>
          <GuideProp
            name="colsMO"
            type="1 | 2"
            defaultValue="1"
            example="FormRowColsExample"
          >
            안의 줄(<code>FormRow</code>)의 모바일 칸 수. 줄에{" "}
            <code>colsMO</code>를 주면 그 줄만 그 값을 씁니다. 입력이 칸 수보다
            많으면 넘치는 입력은 다음 줄로 내려갑니다. PC 칸 수보다 클 수 없어,{" "}
            <code>cols</code>가 1이면 모바일도 1칸입니다.
          </GuideProp>
          <GuideProp
            name="onSubmit"
            type="() => void"
            example="FormSubmitExample"
          >
            입력칸에서 Enter를 누를 때. 조회 조건 줄에서 조회에 씁니다. 페이지는
            새로 고쳐지지 않습니다.
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="FormBasicExample" title="값 받기">
          입력에 <code>name</code>을 주고 <code>Form</code>의{" "}
          <code>onChange</code>에 함수 하나를 넘깁니다. 안의 입력값이 바뀔
          때마다 그 함수가 <code>name</code>과 바뀐 값을 받아 <code>form</code>
          에 넣습니다. 입력마다 <code>onChange</code>를 쓰지 않습니다. 값에 따라
          다른 칸을 바꾸는 처리(역할을 바꾸면 권한 비우기)도 이 함수에 더합니다.
          검사는 여기서 하지 않고 저장할 때 합니다.
          <GuideHint>권한을 고른 뒤 역할을 바꿔 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="FormSubmitExample" title="Enter로 조회">
          조회 조건 줄을 <code>Form</code>으로 감싸고 <code>onSubmit</code>을
          주면 입력칸에서 Enter를 눌러 조회합니다. 조회 버튼은{" "}
          <code>type="submit"</code>으로 둡니다.
          <GuideHint>검색어를 넣고 Enter를 눌러 보세요</GuideHint>
        </GuideExample>
      </GuideComponentSection>

      <GuideSection title="검사">
        <GuideDescription>
          검사는 저장 버튼을 누를 때 한 번 합니다. 값이 바뀔 때(
          <code>onChange</code>)는 검사하지 않습니다. 입력에 준 props(
          <code>required</code>, <code>min</code>, <code>max</code>,{" "}
          <code>type</code>)는 <code>validateForm(formRef)</code>가 검사합니다.
          이것을 공통 검사라고 부릅니다. 규칙을 입력에 한 번만 적으면{" "}
          <code>*</code> 표시와 검사가 어긋나지 않습니다. 형식이나 칸끼리 비교
          같은 이 화면만의 검사는 공통 검사 결과에 더합니다. 브라우저 기본
          검증(말풍선)은 쓰지 않습니다.
        </GuideDescription>

        <GuideTable title="검사 순서">
          <thead>
            <tr>
              <th scope="col">순서</th>
              <th scope="col">화면이 쓰는 코드</th>
              <th scope="col">하는 일</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1. ref 만들기</th>
              <td>
                <code>const formRef = useRef&lt;FormHandleType&gt;(null);</code>
              </td>
              <td>
                <>
                  <code>{"<Form ref={formRef}>"}</code>로 넘깁니다. 안에 있는
                  입력들의 props를 읽기 위한 것입니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">2. 입력에 규칙 주기</th>
              <td>
                <code>
                  {
                    '<Input name="userNm" label="이름" required max={30} error={formError.userNm} />'
                  }
                </code>
              </td>
              <td>
                <>
                  검사할 것은 props로 줍니다. 오류 문구는 <code>label</code>로
                  만들고, <code>error</code>에 넘긴 문구가 그 칸에 보입니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">3. 값이 바뀔 때</th>
              <td>
                <code>handleChangeForm(name, value)</code>
              </td>
              <td>
                <>
                  값을 <code>form</code>에 넣고, 고친 칸의 오류를 지웁니다. (
                  <code>{'setFormError({ ...formError, [name]: "" })'}</code>)
                  검사는 하지 않습니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">4. 저장을 누를 때</th>
              <td>
                <code>const error = validateForm(formRef);</code>
              </td>
              <td>
                <>
                  공통 검사를 하고 <code>setFormError(error)</code>로 넣습니다.
                  오류가 하나라도 있으면 저장하지 않습니다. 오류가 새로 생긴 칸
                  중 가장 앞의 칸으로 스크롤하고 포커스하는 것은 입력이 알아서
                  합니다.
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>

        <GuideTable title="validateForm">
          <thead>
            <tr>
              <th scope="col">validateForm</th>
              <th scope="col">타입</th>
              <th scope="col">설명</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">파라미터 formRef</th>
              <td>
                <code>RefObject&lt;FormHandleType | null&gt;</code>
              </td>
              <td>
                <>
                  <code>Form</code>이나 <code>SearchPanel</code>의{" "}
                  <code>ref</code>에 넘긴 ref. 폼이 아직 그려지지 않았으면 빈
                  결과를 돌려줍니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">반환값</th>
              <td>
                <code>FormErrorType</code>
              </td>
              <td>
                <>
                  검사 결과. 키는 입력의 <code>name</code>, 값은 오류
                  문구입니다. (
                  <code>{'{ userNm: "이름을 입력해 주세요." }'}</code>) 오류가
                  없는 칸은 키가 없고, 모두 통과하면 빈 객체입니다. 받은 객체에
                  이 화면만의 오류를 더해도 됩니다.
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>

        <GuideNote>
          공통 검사는 <code>Form</code> 안에 그려진 입력만 검사합니다. 조건에
          따라 그리지 않은 입력과 <code>disabled</code>인 입력은 검사하지
          않습니다. 한 칸에 오류가 여럿이면 먼저 걸린 것 하나만 돌려줍니다. 비어
          있고 <code>required</code>가 아닌 칸은 나머지 검사를 하지 않습니다.
        </GuideNote>

        <GuideExample file="FormValidationExample" title="공통 검사">
          입력에 <code>required</code>, <code>max</code>, <code>type</code>을
          주고, 저장할 때 <code>validateForm(formRef)</code>가 돌려준 결과를{" "}
          <code>setFormError()</code>에 넣습니다. 각 입력은 <code>error</code>로
          자기 문구를 받습니다. 업무 타입의 칸은 모두 <code>?</code>로 선언하고,
          처음 값은 기본값이 있는 칸만 적습니다. 화면 코드는 이 예제의 모양(
          <code>formRef</code>, <code>form</code>·<code>formError</code> state,{" "}
          <code>handleChangeForm</code>, <code>handleSave</code>)을 그대로
          씁니다.
          <GuideHint>
            빈 채로 저장을 누른 뒤 한 칸씩 고쳐 보세요. 이메일에 abc만 넣고
            저장해 보세요
          </GuideHint>
        </GuideExample>

        <GuideExample
          file="FormValidationCustomExample"
          title="화면 검사 더하기"
        >
          형식, 칸끼리 비교, 업무 규칙처럼 props로 줄 수 없는 검사는{" "}
          <code>validateXxxForm()</code>을 만들어 공통 검사 결과에 더합니다.
          공통 검사를 먼저 부르고, 그 칸이 공통 검사를 통과했을 때만(
          <code>!error.userId</code>) 더합니다. 빈 값과 길이를 여기서 다시
          검사하지 않습니다. 화면 검사가 없는 화면은 이 함수 없이{" "}
          <code>handleSave</code>에서 <code>validateForm(formRef)</code>를 바로
          씁니다.
          <GuideHint>
            아이디에 ABCD를 넣거나, 비밀번호 확인을 다르게 넣고 저장해 보세요
          </GuideHint>
        </GuideExample>
      </GuideSection>

      <GuideSection title="공통 검사 규칙">
        <GuideDescription>
          <code>validateForm(formRef)</code>가 입력마다 검사하는 것과 돌려주는
          오류 문구입니다. 문구의 이름은 입력의 <code>label</code>
          이고, 없으면 <code>aria-label</code>을 씁니다. 둘 다 없으면 이름 없이
          만듭니다. (<code>입력해 주세요.</code>) 이름 뒤의 조사(을/를, 은/는)는
          유틸 <code>getJosa</code>가 받침을 보고 고릅니다. 문구를 다르게 하고
          싶은 칸은 화면 검사에서 그 칸의 문구를 바꿔 넣습니다.
        </GuideDescription>

        <GuideTable title="공통 검사 규칙">
          <thead>
            <tr>
              <th scope="col">입력</th>
              <th scope="col">props</th>
              <th scope="col">오류가 되는 경우</th>
              <th scope="col">오류 문구 (예)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">모든 입력</th>
              <td>
                <code>required</code>
              </td>
              <td>
                <>
                  비어 있음. 공백만 있는 글자, <code>null</code>, 빈 배열,
                  해제한 체크
                </>
              </td>
              <td>
                <>
                  이름을 입력해 주세요.
                  <br />
                  역할을 선택해 주세요. (고르는 입력)
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">Input, InputPassword, Textarea</th>
              <td>
                <code>min</code>
              </td>
              <td>글자 수가 min ÷ 3(올림)보다 적음</td>
              <td>
                <>
                  아이디는 4자 이상 입력해 주세요.
                  <br />
                  아이디는 4자 이상, 20자 이하로 입력해 주세요. (max도 준 입력)
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">Input, InputPassword, Textarea</th>
              <td>
                <code>max</code>
              </td>
              <td>글자 수가 max ÷ 3(내림)보다 많음</td>
              <td>
                <>
                  이름은 10자 이하로 입력해 주세요.
                  <br />
                  아이디는 4자 이상, 20자 이하로 입력해 주세요. (min도 준 입력)
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">Input</th>
              <td>
                <code>type="email"</code>
              </td>
              <td>이름@도메인 모양이 아님</td>
              <td>이메일 형식을 확인해 주세요. 예) name@example.com</td>
            </tr>
            <tr>
              <th scope="row">Input</th>
              <td>
                <code>type="url"</code>
              </td>
              <td>
                <>
                  <code>http://</code>나 <code>https://</code>로 시작하지 않음
                </>
              </td>
              <td>홈페이지 형식을 확인해 주세요. 예) https://example.com</td>
            </tr>
            <tr>
              <th scope="row">InputPhone</th>
              <td>없음 (늘 검사)</td>
              <td>
                번호를 끝까지 치지 않음. 서울(02) 9자리, 대표번호(15xx) 8자리,
                그 밖은 10자리부터 통과
              </td>
              <td>연락처를 끝까지 입력해 주세요.</td>
            </tr>
            <tr>
              <th scope="row">InputNumber</th>
              <td>
                <>
                  <code>min</code>, <code>max</code>
                </>
              </td>
              <td>
                값이 범위 밖. 치는 값은 입력이 맞추므로, 서버에서 받았거나
                화면이 넣은 값에서 걸림
              </td>
              <td>
                <>
                  금액은 0 이상으로 입력해 주세요.
                  <br />
                  비율은 100 이하로 입력해 주세요.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">DatePicker, DateRangePicker</th>
              <td>
                <>
                  <code>min</code>, <code>max</code>
                </>
              </td>
              <td>
                날짜가 범위 밖. 치는 값은 입력이 되돌리므로, 서버에서 받았거나
                화면이 넣은 값에서 걸림
              </td>
              <td>
                <>
                  예약일은 2026-12-10부터 입력할 수 있습니다.
                  <br />
                  예약일은 2026-12-31까지 입력할 수 있습니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">DateRangePicker</th>
              <td>
                <code>required</code>
              </td>
              <td>시작일이나 종료일 중 하나라도 비어 있음</td>
              <td>행사 기간을 입력해 주세요.</td>
            </tr>
            <tr>
              <th scope="row">DateRangePicker</th>
              <td>없음 (늘 검사)</td>
              <td>시작일이 종료일보다 늦음. 직접 치면 순서가 바뀔 수 있음</td>
              <td>행사 기간의 시작일이 종료일보다 늦습니다.</td>
            </tr>
            <tr>
              <th scope="row">DateRangePicker</th>
              <td>
                <code>maxDays</code>
              </td>
              <td>
                기간이 최대 일수를 넘음. 달력에서는 못 고르지만 직접 치면 넘을
                수 있음
              </td>
              <td>조회 기간은 31일까지 선택할 수 있습니다.</td>
            </tr>
          </tbody>
        </GuideTable>

        <GuideNote>
          영어 소문자로 끝나는 <code>label</code>은 철자로 발음을 알 수 없어
          조사를 둘 다 적습니다. (<code>name을(를) 입력해 주세요.</code>) 숫자,
          영어 대문자, 괄호로 끝나는 이름의 조사는 유틸의 문자열 (stringUtil)
          화면에서 봅니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="글자 수 (min · max)">
        <GuideDescription>
          <code>Input</code>, <code>InputPassword</code>, <code>Textarea</code>
          의 <code>min</code>·<code>max</code>는 byte로 줍니다. <code>max</code>
          에는 DB 컬럼 크기를 그대로 적습니다. 검사와 화면 표시는 byte를 3으로
          나눈 글자 수로 합니다. 한글 한 글자가 3byte(UTF-8)이기 때문입니다.
          오류 문구는 준 한도를 모두 알려 줍니다. <code>min</code>과{" "}
          <code>max</code>를 함께 주면{" "}
          <code>비밀번호는 4자 이상, 33자 이하로 입력해 주세요.</code>, 하나만
          주면 <code>비밀번호는 4자 이상 입력해 주세요.</code>나{" "}
          <code>비밀번호는 33자 이하로 입력해 주세요.</code>입니다. 글자 수가
          한도 안이면 한글만 쳐도 byte가 <code>max</code>를 넘지 않아 DB에
          들어갑니다.
        </GuideDescription>

        <GuideTable title="글자 수 계산">
          <thead>
            <tr>
              <th scope="col">준 값</th>
              <th scope="col">글자 수</th>
              <th scope="col">검사</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>{"max={300}"}</code>
              </th>
              <td>100자</td>
              <td>입력한 글자 수가 100보다 많으면 오류</td>
            </tr>
            <tr>
              <th scope="row">
                <code>{"max={100}"}</code>
              </th>
              <td>33자</td>
              <td>3으로 나누어떨어지지 않으면 내림</td>
            </tr>
            <tr>
              <th scope="row">
                <code>{"min={12}"}</code>
              </th>
              <td>4자</td>
              <td>입력한 글자 수가 4보다 적으면 오류</td>
            </tr>
            <tr>
              <th scope="row">
                <code>{"min={10}"}</code>
              </th>
              <td>4자</td>
              <td>3으로 나누어떨어지지 않으면 올림</td>
            </tr>
          </tbody>
        </GuideTable>

        <GuideNote type="warn">
          한글, 영문, 숫자 모두 1글자를 1자로 셉니다. 그래서 영문만 쓰는 칸도{" "}
          <code>max</code> ÷ 3자 이하만 받습니다. 영문 20자를 받을 아이디 칸이면{" "}
          <code>{"max={60}"}</code>을 줍니다. 헷갈리지 않게 3의 배수로 줍니다.
          입력은 막지 않으므로 한도를 넘겨 칠 수 있고, 저장할 때 공통 검사가
          오류로 알립니다.
        </GuideNote>

        <GuideExample file="FormLengthExample" title="글자 수 검사">
          처음 값이 한도를 넘거나 모자란 폼입니다. 저장을 누르면 제목은 10자를
          넘어서, 글 비밀번호와 내용은 최소 글자 수보다 적어서 오류가 납니다.{" "}
          <code>Textarea</code>는 <code>max</code>가 있으면 글자 수를 보여주고,
          넘으면 입력한 글자 수의 색이 바뀝니다. 칸마다 준 <code>min</code>·
          <code>max</code>와 글자 수는 라벨 옆 도움말 아이콘을 누르면 보입니다.
          <GuideHint>
            저장을 누른 뒤 글자 수를 맞춰 보세요. 내용에 100자 넘게 붙여 넣어
            보세요
          </GuideHint>
        </GuideExample>
      </GuideSection>

      <GuideComponentSection component="FormRow">
        <GuideDescription>
          폼 입력을 한 줄에 나란히 놓습니다. 줄을 같은 너비의 칸으로 나눠
          입력마다 1칸(기간 <code>DateRangePicker</code>는 2칸)에 놓습니다.
          모바일은 기본 1칸, 최대 2칸이고, 넘치는 입력은 다음 줄로 내려갑니다.
          조회 조건의 줄(<code>SearchRow</code>
          )과 칸을 나누는 규칙이 같습니다. 값은 없습니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="FormRowColsExample"
          >
            줄에 놓을 입력. 폼 입력이나, 입력 여러 개를 라벨 하나로 묶은{" "}
            <code>Field</code>입니다. 입력마다 1칸이고 기간(
            <code>DateRangePicker</code>)은 2칸입니다. <code>full</code>을 준
            입력은 뒤 입력의 칸을 남기고 남은 칸을 채웁니다. 날짜·기간은{" "}
            <code>full</code>이 없으면 입력칸을 날짜 길이에 맞춘 너비로 둡니다.
          </GuideProp>
          <GuideProp
            name="cols"
            type="1 | 2 | 3 | 4 | 5"
            defaultValue="Form의 cols"
            example="FormRowColsExample"
          >
            이 줄의 PC 칸 수. 없으면 <code>Form</code>의 <code>cols</code>,
            그것도 없으면 3입니다. 한 줄만 다르게 나눌 때 줍니다.
          </GuideProp>
          <GuideProp
            name="colsMO"
            type="1 | 2"
            defaultValue="Form의 colsMO"
            example="FormRowColsExample"
          >
            이 줄의 모바일 칸 수. 없으면 <code>Form</code>의 <code>colsMO</code>
            , 그것도 없으면 1입니다. 한 줄만 다르게 나눌 때 줍니다.
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="FormRowColsExample" title="줄과 칸 수">
          줄은 입력이 하나여도 <code>FormRow</code>로 나눕니다. 칸 수는{" "}
          <code>Form</code>의 <code>cols</code>(PC)와 <code>colsMO</code>
          (모바일)로 정하고, 한 줄만 다르게 나눌 때 그 줄에 줍니다. 넓게 둘
          입력에는 <code>full</code>을 줍니다. 화면에서 배치용 클래스(
          <code>flex</code>, <code>grid</code>)를 쓰지 않습니다.
          <GuideHint>PC와 모바일을 바꿔 보세요</GuideHint>
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="Field">
        <GuideDescription>
          입력 여러 개를 라벨 하나로 묶는 틀입니다. 값은 없습니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="FieldGroupExample"
          >
            묶을 입력 요소들. 안의 입력에는 라벨 대신 aria-label을 줍니다.
          </GuideProp>
          <GuideProp name="id" type="string" example="FieldGroupExample">
            라벨과 연결할 입력 요소의 id. 안의 첫 번째 입력에도 같은 id를
            줍니다. 없으면 자동으로 만듭니다.
          </GuideProp>
          <GuideProp
            name="group"
            type="boolean"
            defaultValue="false"
            example="FieldOptionGroupExample"
          >
            안의 입력이 선택지 묶음(체크박스, 라디오)이면 켭니다. 라벨이 묶음
            전체의 이름이 됩니다.
          </GuideProp>
          <GuideProp
            name="notice"
            type="ReactNode"
            example="FieldNoticeExample"
          >
            오류가 없을 때 오류 자리에 보여줄 안내 (Caps Lock 켜짐 등)
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="FieldGroupExample" title="여러 입력 묶기">
          입력 여러 개를 라벨 하나로 묶습니다. 안의 입력에는 <code>label</code>
          을 주지 않고, 첫 번째 입력에 <code>Field</code>와 같은 <code>id</code>
          를, 나머지에는 <code>aria-label</code>을 줍니다.
        </GuideExample>

        <GuideExample file="FieldOptionGroupExample" title="선택지 묶기">
          켜고 끄는 체크박스 여러 개를 라벨 하나로 묶을 때 <code>group</code>을
          켭니다. 라벨이 첫 번째 체크박스가 아니라 묶음 전체의 이름이 됩니다.
        </GuideExample>

        <GuideExample file="FieldNoticeExample" title="안내 문구">
          오류가 아닌 안내를 오류 문구 자리에 보여줍니다. 오류가 있으면 오류를
          먼저 보여줍니다.
          <GuideHint>아이디를 치고 중복 확인을 눌러 보세요</GuideHint>
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="Input">
        <GuideDescription>
          한 줄 글자를 입력합니다. 값은 <code>string</code>입니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="name"
            type="string"
            required
            example="InputBasicExample"
          >
            폼 필드 이름. 보통 컬럼명입니다. 값이 바뀌면 감싼 <code>Form</code>
            의 <code>onChange</code>가 이 이름과 바뀐 값을 받습니다.
          </GuideProp>
          <GuideProp
            name="value"
            type="string | null"
            example="InputBasicExample"
          >
            값. 없으면(<code>undefined</code>, <code>null</code>) 빈 값으로
            봅니다. 다른 폼 입력도 같습니다.
          </GuideProp>
          <GuideProp
            name="onChange"
            type="(value: string) => void"
            example="InputBasicExample"
          >
            값이 바뀔 때. 이벤트가 아니라 바뀐 값을 받습니다.
          </GuideProp>
          <GuideProp
            name="type"
            type='"text" | "email" | "url" | "search"'
            defaultValue='"text"'
            example="InputBasicExample"
          >
            입력 종류. 휴대폰에서 종류에 맞는 자판이 뜹니다. <code>email</code>
            과 <code>url</code>은 공통 검사(<code>validateForm</code>)가 형식도
            검사합니다. 숫자·전화번호·비밀번호는 전용 컴포넌트를 씁니다.
          </GuideProp>
          <GuideProp
            name="min"
            type="number"
            example="FormValidationCustomExample"
          >
            최소 길이(byte). 공통 검사가 글자 수(÷ 3, 올림)로 바꿔 검사합니다.
            한글·영문·숫자 모두 1글자를 1자로 셉니다. (<code>{"min={12}"}</code>{" "}
            → 4자 이상)
          </GuideProp>
          <GuideProp name="max" type="number" example="FormLengthExample">
            최대 길이(byte). DB 컬럼 크기를 그대로 줍니다. 공통 검사가 글자 수(÷
            3, 내림)로 바꿔 검사합니다. (<code>{"max={30}"}</code> → 10자 이하)
            입력은 막지 않고 저장할 때 오류로 알립니다. <code>minLength</code>·
            <code>maxLength</code>는 받지 않습니다.
          </GuideProp>
          <GuideProp name="icon" type="string" example="InputBasicExample">
            입력 앞에 둘 Lucide 아이콘 이름 (<code>search</code>)
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="InputBasicExample" title="글자 입력">
          모두 제어 컴포넌트입니다. <code>value</code>를 넘기고{" "}
          <code>onChange</code>로 바뀐 값을 받습니다. 받는 값이 이벤트가 아니라
          값이라 <code>useState</code>의 setter를 그대로 넘길 수 있습니다.
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="InputNumber">
        <GuideDescription>
          숫자를 입력합니다. 값은 <code>number | null</code>이고 화면에는 콤마를
          넣습니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="name"
            type="string"
            required
            example="InputNumberBasicExample"
          >
            폼 필드 이름. 보통 컬럼명입니다. 값이 바뀌면 감싼 <code>Form</code>
            의 <code>onChange</code>가 이 이름과 바뀐 값을 받습니다.
          </GuideProp>
          <GuideProp
            name="value"
            type="number | null"
            example="InputNumberBasicExample"
          >
            값. 비어 있으면 <code>null</code>입니다. 화면에는 콤마를 넣어
            보여줍니다.
          </GuideProp>
          <GuideProp
            name="onChange"
            type="(value: number | null) => void"
            example="InputNumberBasicExample"
          >
            값이 바뀔 때. 콤마 없는 숫자를 받고, 비우면 <code>null</code>을
            받습니다.
          </GuideProp>
          <GuideProp
            name="comma"
            type="boolean"
            defaultValue="true"
            example="InputNumberBasicExample"
          >
            천 단위 콤마를 넣는지 여부. 연도처럼 콤마가 어색한 값은 false로
            둡니다.
          </GuideProp>
          <GuideProp
            name="scale"
            type="number"
            example="InputNumberBasicExample"
          >
            소수 자릿수. <code>0</code>이면 정수만 받습니다. 넘는 자리는
            입력되지 않고, 입력을 마치면 이 자릿수로 맞춰 보여줍니다.
          </GuideProp>
          <GuideProp name="min" type="number" example="InputNumberBasicExample">
            최솟값. 입력을 마칠 때 넘으면 이 값으로 맞춥니다. 0 이상이면{" "}
            <code>-</code>를 입력할 수 없습니다. 서버에서 받았거나 화면이 넣은
            값이 범위 밖이면 공통 검사(<code>validateForm</code>)가 오류로
            알립니다.
          </GuideProp>
          <GuideProp name="max" type="number" example="InputNumberBasicExample">
            최댓값. 입력을 마칠 때 넘으면 이 값으로 맞춥니다. 서버에서 받았거나
            화면이 넣은 값이 범위 밖이면 공통 검사(<code>validateForm</code>)가
            오류로 알립니다.
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="InputNumberBasicExample" title="숫자">
          값은 <code>number | null</code>이고 화면에는 콤마를 넣어 보여줍니다.
          키보드 ↑ / ↓로 1씩 늘리고 줄입니다. 범위 밖의 값은 입력을 마칠 때
          맞춥니다.
          <GuideHint>비율에 100보다 큰 값을 넣고 칸을 떠나 보세요</GuideHint>
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="InputPhone">
        <GuideDescription>
          전화번호를 입력합니다. 값은 숫자만 있는 <code>string</code>이고
          화면에는 하이픈을 넣습니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="name"
            type="string"
            required
            example="InputPhoneBasicExample"
          >
            폼 필드 이름. 보통 컬럼명입니다. 값이 바뀌면 감싼 <code>Form</code>
            의 <code>onChange</code>가 이 이름과 바뀐 값을 받습니다.
          </GuideProp>
          <GuideProp
            name="value"
            type="string"
            example="InputPhoneBasicExample"
          >
            숫자만 있는 문자열 (<code>01012345678</code>). 화면에는 번호 모양에
            맞춰 하이픈을 넣어 보여줍니다.
          </GuideProp>
          <GuideProp
            name="onChange"
            type="(value: string) => void"
            example="InputPhoneBasicExample"
          >
            값이 바뀔 때. 하이픈 없이 숫자만 있는 문자열을 받습니다.
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="InputPhoneBasicExample" title="전화번호">
          값은 숫자만 있는 문자열이고, 화면에는 번호 모양(휴대전화, 서울 02,
          대표번호 15xx 등)에 맞춰 하이픈을 넣습니다. 번호를 끝까지 쳤는지는
          props 없이 공통 검사(validateForm)가 검사합니다.
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="InputPassword">
        <GuideDescription>
          비밀번호를 입력합니다. 값은 <code>string</code>입니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="name"
            type="string"
            required
            example="InputPasswordRevealExample"
          >
            폼 필드 이름. 보통 컬럼명입니다. 값이 바뀌면 감싼 <code>Form</code>
            의 <code>onChange</code>가 이 이름과 바뀐 값을 받습니다.
          </GuideProp>
          <GuideProp
            name="value"
            type="string"
            example="InputPasswordRevealExample"
          >
            값
          </GuideProp>
          <GuideProp
            name="onChange"
            type="(value: string) => void"
            example="InputPasswordRevealExample"
          >
            값이 바뀔 때. 바뀐 값을 받습니다.
          </GuideProp>
          <GuideProp name="min" type="number" example="FormLengthExample">
            최소 길이(byte). 공통 검사가 글자 수(÷ 3, 올림)로 바꿔 검사합니다. (
            <code>{"min={24}"}</code> → 8자 이상)
          </GuideProp>
          <GuideProp name="max" type="number" example="FormLengthExample">
            최대 길이(byte). 공통 검사가 글자 수(÷ 3, 내림)로 바꿔 검사합니다. (
            <code>{"max={60}"}</code> → 20자 이하) 입력은 막지 않고 저장할 때
            오류로 알립니다.
          </GuideProp>
          <GuideProp
            name="revealButton"
            type="boolean"
            defaultValue="false"
            example="InputPasswordRevealExample"
          >
            눌러서 입력한 글자를 보여주는 눈 버튼을 둡니다. 절대 보이면 안 되는
            값(인증 비밀번호 등)은 켜지 않습니다.
          </GuideProp>
        </GuidePropsTable>

        <GuideExample
          file="InputPasswordRevealExample"
          title="비밀번호"
          device="pc"
        >
          입력한 글자를 가리고, Caps Lock이 켜져 있으면 입력 아래에 알립니다. 새
          비밀번호처럼 확인이 필요한 칸에만 눈 버튼을 둡니다.
          <GuideHint>Caps Lock을 켜고 입력해 보세요</GuideHint>
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="Textarea">
        <GuideDescription>
          여러 줄 글자를 입력합니다. 값은 <code>string</code>입니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="name"
            type="string"
            required
            example="TextareaBasicExample"
          >
            폼 필드 이름. 보통 컬럼명입니다. 값이 바뀌면 감싼 <code>Form</code>
            의 <code>onChange</code>가 이 이름과 바뀐 값을 받습니다.
          </GuideProp>
          <GuideProp name="value" type="string" example="TextareaBasicExample">
            값
          </GuideProp>
          <GuideProp
            name="onChange"
            type="(value: string) => void"
            example="TextareaBasicExample"
          >
            값이 바뀔 때. 바뀐 값을 받습니다.
          </GuideProp>
          <GuideProp name="min" type="number" example="FormLengthExample">
            최소 길이(byte). 공통 검사가 글자 수(÷ 3, 올림)로 바꿔 검사합니다. (
            <code>{"min={30}"}</code> → 10자 이상)
          </GuideProp>
          <GuideProp name="max" type="number" example="TextareaBasicExample">
            최대 길이(byte). DB 컬럼 크기를 그대로 줍니다. 주면 상자 오른쪽
            아래에 <code>입력한 글자 수 / 최대 글자 수</code>를 보여주고, 넘으면
            입력한 글자 수의 색이 바뀝니다. (<code>{"max={300}"}</code> →{" "}
            <code>0 / 100자</code>) 입력은 막지 않고 저장할 때 공통 검사가
            오류로 알립니다. <code>minLength</code>·<code>maxLength</code>는
            받지 않습니다.
          </GuideProp>
          <GuideProp
            name="rows"
            type="number"
            defaultValue="4"
            example="TextareaBasicExample"
          >
            보이는 줄 수. 사용자가 아래 모서리를 끌어 늘릴 수 있습니다.{" "}
            <code>size</code>는 글자 크기와 둥근 모서리만 정합니다.
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="TextareaBasicExample" title="여러 줄">
          높이는 <code>rows</code>로 정합니다. <code>max</code>(byte)를 주면
          상자 오른쪽 아래에 글자 수(<code>0 / 100자</code>)를 보여줍니다. 글자
          영역과 줄이 달라 친 글자와 겹치지 않습니다. 한도를 넘으면 입력한 글자
          수의 색이 바뀌고, 저장할 때 공통 검사가 오류로 알립니다.{" "}
          <code>placeholder</code>처럼 표에 없는 <code>&lt;textarea&gt;</code>{" "}
          속성도 그대로 받습니다.
          <GuideHint>100자 넘게 입력해 보세요</GuideHint>
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="Select">
        <GuideDescription>
          목록에서 고릅니다. 값은 <code>string</code>, <code>multiple</code>
          이면 <code>string[]</code>입니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="name"
            type="string"
            required
            example="SelectBasicExample"
          >
            폼 필드 이름. 보통 컬럼명입니다. 값이 바뀌면 감싼 <code>Form</code>
            의 <code>onChange</code>가 이 이름과 바뀐 값을 받습니다.
          </GuideProp>
          <GuideProp
            name="options"
            type="OptionType[]"
            required
            example="SelectBasicExample"
          >
            선택지 목록. <code>value</code>, <code>label</code>,{" "}
            <code>disabled</code>를 가집니다.
          </GuideProp>
          <GuideProp
            name="value"
            type="string | string[]"
            example="SelectBasicExample"
          >
            고른 값. 고르지 않았으면 빈 문자열입니다. <code>multiple</code>이면
            배열입니다.
          </GuideProp>
          <GuideProp
            name="onChange"
            type="(value: string | string[]) => void"
            example="SelectBasicExample"
          >
            고른 값이 바뀔 때. <code>multiple</code>이면 선택지 순서대로 담긴
            배열을 받습니다.
          </GuideProp>
          <GuideProp
            name="multiple"
            type="boolean"
            defaultValue="false"
            example="SelectBasicExample"
          >
            여러 개 선택. 값이 배열이 됩니다.
          </GuideProp>
          <GuideProp
            name="placeholder"
            type="string"
            example="SelectBasicExample"
          >
            아무것도 고르지 않았을 때 보여줄 글자. 선택지는 아닙니다.
          </GuideProp>
          <GuideProp
            name="searchable"
            type="boolean"
            defaultValue="false"
            example="SelectBasicExample"
          >
            목록 위에 검색칸을 둡니다. 선택지가 많을 때 씁니다.
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="SelectBasicExample" title="선택">
          선택지는 <code>OptionType</code> 배열로 넘깁니다. 선택지가 많으면{" "}
          <code>searchable</code>, 여러 개를 고르면 <code>multiple</code>을
          줍니다. <code>multiple</code>이면 값이 배열입니다.
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="Checkbox">
        <GuideDescription>
          켜고 끄거나 여러 개를 고릅니다. 값은 넘긴 타입대로{" "}
          <code>boolean</code> / <code>string | null</code> /{" "}
          <code>string[]</code>입니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="name"
            type="string"
            required
            example="CheckboxValueExample"
          >
            폼 필드 이름. 보통 컬럼명입니다. 값이 바뀌면 감싼 <code>Form</code>
            의 <code>onChange</code>가 이 이름과 바뀐 값을 받습니다.
          </GuideProp>
          <GuideProp
            name="options"
            type="OptionType[]"
            required
            example="CheckboxValueExample"
          >
            선택지. 체크 여부(<code>boolean</code>)만 넘기는 체크박스는{" "}
            <code>value</code> 없이 <code>label</code>만 넘깁니다.
          </GuideProp>
          <GuideProp
            name="value"
            type="boolean | string | null | string[]"
            example="CheckboxValueExample"
          >
            체크 상태. 체크 여부(<code>boolean</code>), 체크한 선택지의 값(
            <code>string | null</code>), 체크한 값 목록(<code>string[]</code>)
            중 폼 값의 타입 그대로 넘깁니다. 없으면 해제한 것으로 봅니다.
          </GuideProp>
          <GuideProp
            name="multiple"
            type="boolean"
            defaultValue="false"
            example="CheckboxValueExample"
          >
            여러 개 선택. 값이 목록(<code>string[]</code>)이 됩니다. 값이 비어
            있을 수 있어 값의 타입이 아니라 이 속성으로 구분합니다.
          </GuideProp>
          <GuideProp
            name="onChange"
            type="(value: value와 같은 타입) => void"
            example="CheckboxValueExample"
          >
            바뀔 때. <code>value</code>와 같은 타입을 받습니다. 값 하나면 해제할
            때 <code>null</code>, 값 목록이면 선택지 순서대로 받습니다.
          </GuideProp>
          <GuideProp
            name="indeterminate"
            type="boolean"
            defaultValue="false"
            example="CheckboxAllExample"
          >
            일부만 체크된 상태(−). 전체 선택 체크박스에 씁니다.{" "}
            <code>value</code>가 <code>boolean</code>일 때만 받습니다.
          </GuideProp>
          <GuideProp
            name="direction"
            type='"H" | "V"'
            defaultValue='"H"'
            example="CheckboxLayoutExample"
          >
            선택지 방향. H 가로, V 세로
          </GuideProp>
          <GuideProp
            name="columns"
            type="number"
            example="CheckboxLayoutExample"
          >
            가로일 때 한 줄의 최대 개수. 넘치면 줄바꿈합니다. 없으면 영역 너비에
            따라 정합니다.
          </GuideProp>
          <GuideProp
            name="itemWidth"
            type='"column" | "auto" | "max" | number'
            defaultValue='"column"'
            example="CheckboxLayoutExample"
          >
            가로일 때 선택지 하나의 너비. <code>column</code>은 열마다 가장 긴
            선택지에, <code>auto</code>는 글자 길이만큼, <code>max</code>는 모든
            선택지를 가장 긴 선택지에 맞춥니다. 숫자는 px이고 넘치는 글자는
            말줄임합니다.
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="CheckboxValueExample" title="체크박스 값의 타입">
          동의처럼 켜고 끄기만 하면 선택지에 <code>value</code> 없이{" "}
          <code>boolean</code>, 체크할 때 코드가 들어가면{" "}
          <code>string | null</code>, 여러 개를 고르면 <code>multiple</code>을
          주고 <code>string[]</code>입니다. <code>onChange</code>는 같은 타입의
          값을 넘기므로 화면에서 형 변환하지 않습니다.
        </GuideExample>

        <GuideExample file="CheckboxAllExample" title="전체 선택">
          일부만 체크하면 전체 선택 체크박스가 가로줄(−)로 바뀝니다. 전체 선택은
          체크 여부(boolean)를 받는 체크박스로 만듭니다.
        </GuideExample>

        <GuideExample file="CheckboxLayoutExample" title="선택지 배치">
          체크박스와 라디오의 선택지를 가로로 놓을 때 너비를 맞추는 방법입니다.
          기본 <code>column</code>은 열마다 가장 긴 선택지에 맞춰 표처럼 줄을
          맞춥니다.
          <GuideHint>PC와 모바일을 바꿔 한 줄 개수를 비교해 보세요</GuideHint>
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="Radio">
        <GuideDescription>
          하나만 고릅니다. 값은 <code>string</code>입니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="name"
            type="string"
            required
            example="RadioBasicExample"
          >
            폼 필드 이름. 보통 컬럼명입니다. 값이 바뀌면 감싼 <code>Form</code>
            의 <code>onChange</code>가 이 이름과 바뀐 값을 받습니다.
          </GuideProp>
          <GuideProp
            name="options"
            type="OptionType[]"
            required
            example="RadioBasicExample"
          >
            선택지
          </GuideProp>
          <GuideProp name="value" type="string" example="RadioBasicExample">
            고른 값. 고르지 않았으면 빈 문자열입니다.
          </GuideProp>
          <GuideProp
            name="onChange"
            type="(value: string) => void"
            example="RadioBasicExample"
          >
            고른 값이 바뀔 때
          </GuideProp>
          <GuideProp
            name="direction"
            type='"H" | "V"'
            defaultValue='"H"'
            example="RadioBasicExample"
          >
            선택지 방향. <code>columns</code>, <code>itemWidth</code>도{" "}
            <code>Checkbox</code>와 같습니다.
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="RadioBasicExample" title="라디오">
          하나만 고릅니다. 선택지 하나만 막으려면 <code>OptionType</code>의{" "}
          <code>disabled</code>를 줍니다.
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="Switch">
        <GuideDescription>
          켜고 끕니다. 값은 넘긴 타입대로 <code>boolean</code> /{" "}
          <code>string | null</code>입니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="name"
            type="string"
            required
            example="SwitchValueExample"
          >
            폼 필드 이름. 보통 컬럼명입니다. 값이 바뀌면 감싼 <code>Form</code>
            의 <code>onChange</code>가 이 이름과 바뀐 값을 받습니다.
          </GuideProp>
          <GuideProp
            name="options"
            type="OptionType[]"
            required
            example="SwitchValueExample"
          >
            선택지 1개 또는 2개. 2개면 켜짐·꺼짐 값입니다. 켜짐 여부(
            <code>boolean</code>)만 넘기는 스위치는 <code>value</code> 없이{" "}
            <code>label</code> 하나만 넘깁니다.
          </GuideProp>
          <GuideProp
            name="value"
            type="boolean | string | null"
            example="SwitchValueExample"
          >
            켜짐 여부(<code>boolean</code>) 또는 지금 선택지의 값(
            <code>string | null</code>). Y/N 값은 선택지 2개로 다룹니다.
          </GuideProp>
          <GuideProp
            name="onChange"
            type="(value: value와 같은 타입) => void"
            example="SwitchValueExample"
          >
            바뀔 때. <code>value</code>와 같은 타입을 받습니다. 선택지가 1개면
            끌 때 <code>null</code>을 받습니다.
          </GuideProp>
          <GuideProp
            name="checkedValue"
            type="string"
            example="SwitchCheckedValueExample"
          >
            켜짐으로 쓸 선택지의 값. 없으면 첫 번째 선택지입니다.
          </GuideProp>
          <GuideProp
            name="showLabel"
            type="boolean"
            defaultValue="true"
            example="SwitchValueExample"
          >
            지금 상태의 선택지 이름을 옆에 보여줍니다. 끄고 라벨도 없으면{" "}
            <code>aria-label</code>을 줍니다.
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="SwitchValueExample" title="스위치">
          Y/N 값은 선택지 2개짜리 스위치로 받습니다. 첫 번째 선택지가
          켜짐입니다. 켜짐 여부만 필요하면 <code>boolean</code>을 넘깁니다.
        </GuideExample>

        <GuideExample file="SwitchCheckedValueExample" title="켜짐 값">
          공통코드 순서 때문에 켜짐 값이 첫 번째 선택지가 아니면{" "}
          <code>checkedValue</code>로 켜짐 값을 정합니다. 선택지 순서를 화면에서
          바꾸지 않습니다.
        </GuideExample>
      </GuideComponentSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="폼 입력 컴포넌트에 name과 값"
            code={
              '<Form ref={formRef} onChange={handleChangeForm}>\n  <Input\n    name="userNm"\n    label="이름"\n    value={form.userNm}\n    error={formError.userNm}\n  />\n</Form>'
            }
          >
            값이 바뀌면 <code>Form</code>의 <code>onChange</code>가{" "}
            <code>name</code>과 값을 받습니다. 라벨, 오류 문구, 크기가 다른
            입력과 같아집니다.
          </GuideGood>
          <GuideBad
            title="<input>을 직접 쓰기"
            code={
              '<input\n  className="h-9 border"\n  defaultValue={user.userNm}\n  onChange={(event) => setUserNm(event.target.value)}\n/>'
            }
          >
            화면은 <code>&lt;input&gt;</code>, <code>&lt;select&gt;</code>,{" "}
            <code>&lt;textarea&gt;</code>를 직접 쓰지 않습니다. 폼 입력은{" "}
            <code>defaultValue</code>를 받지 않는 제어 컴포넌트입니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="값 넣기와 오류 지우기는 함수 하나로"
            code={
              'function handleChangeForm(name: string, value: unknown) {\n  setForm({ ...form, [name]: value });\n  setFormError({ ...formError, [name]: "" });\n}\n\nfunction handleSave() {\n  const error = validateForm(formRef);\n  setFormError(error);\n  if (Object.values(error).some(Boolean)) return;\n  // 저장\n}'
            }
          >
            입력은 넣은 error를 그대로 보여줍니다. 고친 칸의 오류는 화면이
            지우고, 저장할 때 다시 검사해 넣습니다. 값이 바뀔 때는 검사하지
            않습니다.
          </GuideGood>
          <GuideBad
            title="입력마다 onChange 쓰기"
            code={
              'onChange={(userNm) => {\n  setForm({ ...form, userNm });\n  setFormError({ ...formError, userNm: "" });\n}}'
            }
          >
            같은 코드가 입력마다 반복되고, 오류 지우기를 빠뜨린 칸은 고쳐도
            오류가 남습니다. 그 칸만 다르게 처리할 때만 입력에{" "}
            <code>onChange</code>를 줍니다. 브라우저 기본 검증(
            <code>required</code> 말풍선)도 쓰지 않습니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="검사할 것은 입력의 props로"
            code={
              '<Input\n  name="userNm"\n  label="이름"\n  required\n  max={30}\n  value={form.userNm}\n  error={formError.userNm}\n/>\n\nconst error = validateForm(formRef);'
            }
          >
            규칙을 입력에 한 번만 적습니다. <code>*</code> 표시, 검사, 오류
            문구가 모두 그 props에서 나옵니다.
          </GuideGood>
          <GuideBad
            title="빈 값과 길이를 화면에서 다시 검사"
            code={
              'const error: FormErrorType = {};\n\nif (!form.userNm?.trim()) {\n  error.userNm = "이름을 입력해 주세요.";\n} else if (form.userNm.length > 10) {\n  error.userNm = "이름은 10자 이하로 입력해 주세요.";\n}'
            }
          >
            입력의 <code>required</code>·<code>max</code>와 두 번 적게 되어,
            한쪽만 고치면 <code>*</code> 표시와 검사가 어긋납니다. 화면마다
            문구도 달라집니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="화면 검사는 공통 검사 결과에 더하기"
            code={
              'function validateUserForm() {\n  const error = validateForm(formRef);\n\n  // 공통 검사를 통과한 아이디만 형식을 검사\n  if (!error.userId && !/^[a-z0-9]+$/.test(form.userId ?? "")) {\n    error.userId = "영문 소문자와 숫자만 입력해 주세요.";\n  }\n\n  return error;\n}'
            }
          >
            공통 검사를 먼저 부르고, 그 칸이 통과했을 때만 더합니다. 빈 칸에
            형식 오류가 먼저 뜨지 않습니다.
          </GuideGood>
          <GuideBad
            title="공통 검사를 건너뛰거나 덮어쓰기"
            code={
              'function validateUserForm() {\n  const error: FormErrorType = {};\n\n  if (!/^[a-z0-9]+$/.test(form.userId ?? "")) {\n    error.userId = "영문 소문자와 숫자만 입력해 주세요.";\n  }\n\n  return error;\n}'
            }
          >
            <code>validateForm(formRef)</code>를 부르지 않으면 입력에 준{" "}
            <code>required</code>·<code>min</code>·<code>max</code>가 검사되지
            않습니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="길이는 max에 DB 컬럼 크기(byte)로"
            code={
              '// USER_NM VARCHAR2(30) → 10자 이하\n<Input name="userNm" label="이름" max={30} />'
            }
          >
            컬럼 크기를 그대로 적으면 한글만 쳐도 DB에 들어갑니다. 글자 수는
            3으로 나눈 값입니다.
          </GuideGood>
          <GuideBad
            title="글자 수를 적거나 maxLength 쓰기"
            code={
              '<Input name="userNm" label="이름" max={10} />\n<Input name="userNm" label="이름" maxLength={10} />'
            }
          >
            <code>{"max={10}"}</code>은 3자 이하만 받습니다.{" "}
            <code>maxLength</code>·<code>minLength</code>는 받지 않아 타입
            오류가 납니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="Y/N 값은 선택지 2개짜리 Switch"
            code={
              '<Switch\n  name="useYn"\n  options={USE_YN_OPTION_LIST}\n  value={form.useYn}\n/>'
            }
          >
            폼 값의 타입 그대로 받아 형 변환이 없습니다.
          </GuideGood>
          <GuideBad
            title="boolean으로 바꿔 주고받기"
            code={
              '<Checkbox\n  options={[{ label: "사용" }]}\n  value={form.useYn === "Y"}\n  onChange={(checked) =>\n    setForm({ ...form, useYn: checked ? "Y" : "N" })\n  }\n/>'
            }
          >
            주고받을 때마다 변환 코드가 생기고, 화면마다 다르게 쓰게 됩니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideComponentPage>
  );
}
