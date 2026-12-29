/**
 * 입력 화면 템플릿 가이드 화면(`/guide/front/template/form`)을 정의한다.
 *
 * 머리말(`Page`), 폼(`Form`, `FormRow`, 폼 입력), 아래 고정 버튼(`Page`의 `footerButtons`)을 조합한 입력 화면의
 * 구성, 칸 배치, 묶기, PC·모바일 배치를 보여준다. 예제는 `example/form/`에 있다.
 */
import { GuideCode } from "@/features/guide/GuideCode";
import {
  GuideExample,
  GuideExampleSection,
} from "@/features/guide/GuideExample";
import {
  GuideDescription,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
import { GuideNote, GuideTable } from "@/features/guide/GuideTable";
import {
  GuideBad,
  GuideGood,
  GuideUsage,
  GuideUsageSection,
} from "@/features/guide/GuideUsage";

/** 입력 화면의 뼈대. 영역의 순서와 감싸는 방법만 보여줌 */
const FORM_SKELETON_CODE = `<Page
  footerButtons={[
    { id: "cancel", label: "취소", action: "cancel", onClick: handleCancel },
    { id: "save", label: "저장", action: "save", onClick: handleSave },
  ]}
>
  <Form ref={formRef} onChange={handleChangeForm}>
    <FormRow>...</FormRow>
    <FormRow>...</FormRow>
  </Form>
</Page>`;

/**
 * 입력 화면 템플릿 가이드 화면을 그린다.
 */
export default function TemplateForm() {
  return (
    <GuidePage>
      <GuideSection title="화면 구성">
        <GuideDescription>
          입력 화면은 새 컴포넌트 없이 아래 영역을 조합합니다. 폼 입력의 배치는{" "}
          <code>FormRow</code>가, 영역 사이 간격과 아래 버튼 줄은{" "}
          <code>Page</code>가 정하므로 화면은 배치용 클래스(<code>flex</code>,{" "}
          <code>grid</code>, <code>sticky</code>)를 쓰지 않습니다.
        </GuideDescription>

        <GuideTable title="입력 화면의 영역">
          <thead>
            <tr>
              <th scope="col">영역</th>
              <th scope="col">컴포넌트</th>
              <th scope="col">필수</th>
              <th scope="col">놓는 것</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">① 머리말</th>
              <td className="whitespace-nowrap">
                <code>Page</code>
              </td>
              <td className="whitespace-nowrap">필수</td>
              <td>
                화면 전체를 감쌉니다. 제목과 설명은 메뉴 데이터에서 그립니다.
                설명은 제목 옆 도움말 아이콘을 누르면 툴팁으로 보입니다. 입력
                화면은 보통 제목 오른쪽 버튼(<code>buttons</code>)을 두지
                않습니다.
              </td>
            </tr>
            <tr>
              <th scope="row">② 폼</th>
              <td className="whitespace-nowrap">
                <code>Form</code> &gt; <code>FormRow</code> &gt; 폼 입력
              </td>
              <td className="whitespace-nowrap">필수</td>
              <td>
                입력을 줄(<code>FormRow</code>)에 놓습니다. 줄은 입력이 하나여도
                나눕니다.
              </td>
            </tr>
            <tr>
              <th scope="row">③ 아래 버튼</th>
              <td className="whitespace-nowrap">
                <code>Page</code>의 <code>footerButtons</code>
              </td>
              <td className="whitespace-nowrap">필수</td>
              <td>
                취소, 저장처럼 입력한 값을 처리하는 버튼. 스크롤해도 화면 아래에
                붙어 있습니다.
              </td>
            </tr>
          </tbody>
        </GuideTable>

        <GuideCode title="입력 화면의 뼈대">{FORM_SKELETON_CODE}</GuideCode>

        <GuideNote>
          화면 전체에 대한 동작이나 다른 화면으로 가는 버튼은 제목 오른쪽(
          <code>buttons</code>), 입력한 값을 처리하는 버튼은 아래(
          <code>footerButtons</code>)에 둡니다. 두 곳 모두 <code>Grid</code>의{" "}
          <code>buttons</code>와 같은 모양의 배열입니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="칸 배치">
        <GuideDescription>
          줄을 칸으로 나누고 입력마다 1칸씩 놓습니다. 칸 수는 숫자로 입력마다
          적지 않고 폼과 줄에 정합니다. 입력을 넣고 빼도 다른 곳을 고치지 않게
          하기 위해서입니다.
        </GuideDescription>

        <GuideTable title="칸 수를 정하는 곳">
          <thead>
            <tr>
              <th scope="col">정할 것</th>
              <th scope="col">props</th>
              <th scope="col">값</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">PC 칸 수 (화면 전체)</th>
              <td>
                <code>Form</code>의 <code>cols</code>
              </td>
              <td>1~5, 기본 3</td>
            </tr>
            <tr>
              <th scope="row">모바일 칸 수 (화면 전체)</th>
              <td>
                <code>Form</code>의 <code>colsMO</code>
              </td>
              <td>1~2, 기본 1. PC 칸 수보다 클 수 없음</td>
            </tr>
            <tr>
              <th scope="row">한 줄만 다르게</th>
              <td>
                <code>FormRow</code>의 <code>cols</code>·<code>colsMO</code>
              </td>
              <td>
                줄마다 칸 수가 다르면 칸이 세로로 맞지 않으므로 꼭 필요할 때만
              </td>
            </tr>
            <tr>
              <th scope="row">넓게 놓기</th>
              <td>
                입력의 <code>full</code>
              </td>
              <td>
                뒤 입력에 1칸씩 남기고 남은 칸을 채움. <code>Field</code>로
                묶었으면 <code>Field</code>에 줌
              </td>
            </tr>
          </tbody>
        </GuideTable>

        <GuideTable title="컴포넌트별 배치">
          <thead>
            <tr>
              <th scope="col">컴포넌트</th>
              <th scope="col">칸</th>
              <th scope="col">쓰는 값</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>Input</code>, <code>InputPassword</code>
              </th>
              <td>1칸</td>
              <td>
                글자. <code>max</code>에 DB 컬럼 크기(byte)
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>InputPhone</code>, <code>InputNumber</code>
              </th>
              <td>1칸</td>
              <td>전화번호, 금액·수량</td>
            </tr>
            <tr>
              <th scope="row">
                <code>Select</code>
              </th>
              <td>1칸</td>
              <td>
                선택지가 많은 값. 여러 개를 고르면 <code>multiple</code>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>DatePicker</code>
              </th>
              <td>1칸</td>
              <td>날짜 하나. 입력칸은 날짜 길이에 맞춘 너비</td>
            </tr>
            <tr>
              <th scope="row">
                <code>Radio</code>, <code>Switch</code>
              </th>
              <td>1칸</td>
              <td>
                선택지가 2~4개인 값. Y/N은 선택지 2개짜리 <code>Switch</code>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>DateRangePicker</code>
              </th>
              <td>2칸</td>
              <td>
                기간. 날짜 두 개가 들어가도록 기본 2칸을 차지하고, 입력칸은 날짜
                길이에 맞춘 너비. 칸을 채우려면 <code>full</code>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>Checkbox</code> (<code>multiple</code>)
              </th>
              <td>
                <code>full</code>
              </td>
              <td>여러 개를 고르는 값. 선택지가 많으면 한 줄을 다 씀</td>
            </tr>
            <tr>
              <th scope="row">
                <code>Textarea</code>
              </th>
              <td>
                <code>full</code>
              </td>
              <td>긴 글. 한 줄을 다 씀</td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>

      <GuideSection title="묶기">
        <GuideDescription>
          값 여러 개가 항목 하나이면 <code>Field</code>로 묶어 라벨 하나를
          답니다. 묶은 <code>Field</code>도 줄에서는 입력 하나처럼 1칸을
          차지합니다.
        </GuideDescription>

        <GuideTable title="묶는 방법">
          <thead>
            <tr>
              <th scope="col">묶을 것</th>
              <th scope="col">쓰는 법</th>
              <th scope="col">예</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">여러 입력</th>
              <td>
                <code>Field</code>에 <code>id</code>를 주고 첫 입력에 같은{" "}
                <code>id</code>를 줌. 나머지 입력에는 라벨 대신{" "}
                <code>aria-label</code>
              </td>
              <td>통신사 + 휴대전화, 최소 ~ 최대 금액</td>
            </tr>
            <tr>
              <th scope="row">켜고 끄는 선택지</th>
              <td>
                <code>Field</code>에 <code>group</code>을 켬. 라벨이 묶음 전체의
                이름이 됨
              </td>
              <td>알림 수신 (이메일, 문자)</td>
            </tr>
            <tr>
              <th scope="row">관련 있는 입력들</th>
              <td>
                같은 줄(<code>FormRow</code>)에 놓음. 칸 수가 달라야 하면 그
                줄에만 <code>cols</code>
              </td>
              <td>우편번호, 시·도, 시·군·구</td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>

      <GuideSection title="PC·모바일 배치">
        <GuideDescription>
          같은 소스가 화면 폭에 따라 아래처럼 바뀝니다. 예제에서 <b>모바일</b>을
          골라 확인합니다.
        </GuideDescription>

        <GuideTable title="영역별 PC·모바일 배치">
          <thead>
            <tr>
              <th scope="col">영역</th>
              <th scope="col">PC</th>
              <th scope="col">모바일</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">② 폼</th>
              <td>
                <code>cols</code> 칸 (기본 3칸)
              </td>
              <td>
                <code>colsMO</code> 칸 (기본 1칸). 넘치는 입력은 다음 줄로
                내려가고, <code>full</code>을 준 입력은 한 줄을 다 씀
              </td>
            </tr>
            <tr>
              <th scope="row">③ 아래 버튼</th>
              <td>오른쪽에 모음. 창 아래에 붙음</td>
              <td>큰 버튼이 줄을 나눠 채움. 하단 탭바 위에 붙음</td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>

      <GuideExampleSection>
        <GuideDescription>
          예제의 머리말에는 이 가이드 화면의 제목이 보입니다. 아래 버튼 줄은
          예제 카드가 화면에 보이는 동안 창 아래에 붙어 있습니다.
        </GuideDescription>

        <GuideExample file="TemplateFormBasicExample" title="기본 입력 화면">
          폼 입력을 모두 쓴 등록 화면입니다. 새 입력 화면은 이 예제를 복사해
          대상만 바꿉니다. 저장을 누르면 공통 검사로 오류를 보여주고 첫 오류
          칸으로 옮겨 갑니다.
        </GuideExample>
        <GuideExample
          file="TemplateFormGroupExample"
          title="여러 입력과 선택지 묶기"
        >
          여러 입력과 선택지를 라벨 하나로 묶고, 한 줄만 칸 수를 바꾼
          화면입니다. 폼은 2칸(<code>cols=&#123;2&#125;</code>)이고 주소 줄만
          3칸입니다.
        </GuideExample>
      </GuideExampleSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="아래 버튼은 Page에"
            code={
              '<Page\n  footerButtons={[\n    { id: "save", label: "저장", action: "save", onClick: handleSave },\n  ]}\n>'
            }
          >
            버튼 줄의 위치, 크기, PC·모바일 모양을 <code>Page</code>가 정합니다.
          </GuideGood>
          <GuideBad
            title="화면에서 버튼 줄 만들기"
            code={
              '<div className="sticky bottom-0 border-t py-3">\n  <ButtonGroup align="right">...</ButtonGroup>\n</div>'
            }
          >
            화면마다 위치와 모양이 달라지고, 모바일 하단 탭바에 가려집니다.
          </GuideBad>
        </GuideUsage>

        <GuideUsage>
          <GuideGood
            title="배치는 FormRow로"
            code={
              '<FormRow>\n  <Input name="userNm" label="이름" />\n  <Textarea name="memo" label="메모" full />\n</FormRow>'
            }
          >
            칸 수와 간격이 모든 입력 화면에서 같아집니다.
          </GuideGood>
          <GuideBad
            title="클래스로 배치"
            code={
              '<div className="grid grid-cols-2 gap-4">\n  <Input name="userNm" label="이름" />\n</div>'
            }
          >
            화면마다 칸 수와 간격이 달라지고, 모바일 배치를 따로 챙겨야 합니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuidePage>
  );
}
