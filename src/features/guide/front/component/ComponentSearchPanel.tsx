/**
 * 프론트 가이드의 조회 조건 화면(`/guide/front/component/search-panel`)을 정의한다.
 *
 * `SearchPanel`, `SearchBasic`, `SearchDetail`, `SearchRow`마다 props와 고쳐서 실행할 수 있는 예제를 두고, 끝에 맞는 쓰임과 틀린 쓰임을 보여준다.
 */
import {
  GuideComponentPage,
  GuideComponentSection,
} from "@/features/guide/GuideComponentPage";
import { GuideExample, GuideHint } from "@/features/guide/GuideExample";
import { GuideDescription } from "@/features/guide/GuidePage";
import { GuideProp, GuidePropsTable } from "@/features/guide/GuidePropsTable";
import {
  GuideBad,
  GuideGood,
  GuideUsage,
  GuideUsageSection,
} from "@/features/guide/GuideUsage";

/**
 * 조회 조건 가이드 화면을 그린다.
 */
export default function ComponentSearchPanel() {
  return (
    <GuideComponentPage path="components/common/SearchPanel">
      <GuideDescription>
        조건 값은 화면이 <code>filter</code> state로 가지고, 패널은 놓는 자리와
        버튼만 그립니다. 조건을 검사하는 <code>validateForm</code>과{" "}
        <code>FormHandleType</code>은 폼 입력의 진입 파일 <code>form/Form</code>
        에서 가져옵니다. 아래는 컴포넌트마다 Props와 예제를 둡니다. Props의
        예제를 누르면 그 예제로 갑니다. <b>코드 펼치기</b>를 누르면 예제
        파일에서 꼭 필요한 부분만 보이고, 고친 뒤 <b>실행</b>(
        <code>Ctrl + Enter</code>)을 누르면 위 화면에 반영됩니다. 고친 내용은
        저장되지 않습니다.
      </GuideDescription>

      <GuideComponentSection component="SearchPanel">
        <GuideDescription>
          조회 조건 영역입니다. 기본 조건과 상세 조건을 감싸고 <b>상세 조건</b>·
          <b>초기화</b>·<b>조회</b> 버튼을 붙입니다. 버튼은 PC는 기본 조건 첫
          줄의 마지막 칸에 놓이고, 상세 조건은 버튼 아래까지 같은 칸으로
          나뉩니다. 모바일은 <b>상세 조건</b>이 기본 조건 아래에, <b>초기화</b>·
          <b>조회</b>가 조건 맨 아래에 같은 너비로 놓입니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="children"
            type="<SearchBasic> <SearchDetail>"
            required
            example="SearchPanelBasicExample"
          >
            기본 조건(<code>SearchBasic</code>) 하나와, 있으면 상세 조건(
            <code>SearchDetail</code>) 하나. 이 순서로 둡니다.
          </GuideProp>
          <GuideProp
            name="onSearch"
            type="() => void"
            required
            example="SearchPanelBasicExample"
          >
            조회 버튼을 누르거나 입력칸에서 Enter를 누를 때. 조건 값으로 목록을
            다시 받습니다.
          </GuideProp>
          <GuideProp
            name="onReset"
            type="() => void"
            required
            example="SearchPanelBasicExample"
          >
            초기화 버튼을 누를 때. 조건 값만 처음 값으로 되돌리고 조회는 하지
            않습니다.
          </GuideProp>
          <GuideProp
            name="onChange"
            type="(name: string, value: unknown) => void"
            example="SearchPanelErrorExample"
          >
            조건 값이 바뀔 때. 바뀐 입력의 <code>name</code>과 바뀐 값을
            받습니다. 화면은 받은 값을 <code>filter</code>에 넣습니다. 검사는
            여기서 하지 않습니다. (<code>Form</code>의 <code>onChange</code>와
            같음)
          </GuideProp>
          <GuideProp
            name="ref"
            type="Ref<FormHandleType>"
            example="SearchPanelErrorExample"
          >
            공통 검사에 쓸 ref. <code>useRef&lt;FormHandleType&gt;(null)</code>
            로 만들어 넘기고, 조회할 때 <code>validateForm(searchRef)</code>에
            넘깁니다. 안에 있는 조건들의 props(<code>required</code>,{" "}
            <code>maxDays</code> 등)를 읽기 위한 것입니다. (<code>Form</code>의{" "}
            <code>ref</code>와 같음)
          </GuideProp>
          <GuideProp
            name="cols"
            type="1 | 2 | 3 | 4 | 5"
            defaultValue="4"
            example="SearchPanelColsExample"
          >
            안의 줄(<code>SearchRow</code>)의 PC 칸 수. 줄에 <code>cols</code>를
            주면 그 줄만 그 값을 씁니다. 기본 조건의 첫 줄은 마지막 칸에 버튼이
            있어 조건을 칸 수 − 1개까지 둡니다. 버튼이 1칸을 쓰므로 폼(기본
            3칸)보다 1칸 많습니다.
          </GuideProp>
          <GuideProp
            name="colsMO"
            type="1 | 2"
            defaultValue="1"
            example="SearchPanelColsExample"
          >
            안의 줄(<code>SearchRow</code>)의 모바일 칸 수. 줄에{" "}
            <code>colsMO</code>를 주면 그 줄만 그 값을 씁니다. 조건이 칸 수보다
            많으면 넘치는 조건은 다음 줄로 내려갑니다. PC 칸 수보다 클 수 없어,{" "}
            <code>cols</code>가 1이면 모바일도 1칸입니다.
          </GuideProp>
          <GuideProp
            name="className"
            type="string"
            example="SearchPanelClassNameExample"
          >
            배치(바깥 여백, 너비)에만 씁니다.
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="SearchPanelBasicExample" title="기본">
          조건은 <code>SearchBasic</code> 안에 <code>SearchRow</code>로 줄을
          나눠 둡니다. 조회 버튼들은 PC는 첫 줄의 마지막 칸에, 모바일은 조건 맨
          아래에 붙고, 입력칸에서 Enter를 눌러도 조회합니다. 초기화는 값만
          되돌립니다.
          <GuideHint>값을 넣고 Enter나 조회를 눌러 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="SearchPanelErrorExample" title="검사">
          조건에 <code>name</code>을 주고 패널의 <code>onChange</code>에 값을
          넣고 그 칸의 오류를 지우는 함수를 넘깁니다. 조회하기 전에{" "}
          <code>validateForm(searchRef)</code>로 공통 검사를 하고 결과를 각
          입력의 <code>error</code>에 넘깁니다. 조건에 준 <code>required</code>,{" "}
          <code>maxDays</code> 같은 props와, 기간의 순서처럼 직접 칠 때 막지
          않는 값을 검사합니다. 이 화면만의 검사가 있으면{" "}
          <code>validateXxxFilter()</code>를 만들어 공통 검사 결과에 더합니다.
          검사 순서와 오류 문구는 폼 입력 화면의 검사·공통 검사 규칙과 같습니다.
          <GuideHint>조회를 눌러 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="SearchPanelClassNameExample" title="배치">
          <code>className</code>에는 바깥 여백·너비만 넘깁니다.
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="SearchRow">
        <GuideDescription>
          조건 한 줄입니다. 줄을 같은 너비의 칸으로 나눠 조건마다 1칸(기간은
          2칸)에 놓습니다. PC는 기본 4칸, 모바일은 기본 1칸입니다. 기본 조건의
          첫 줄은 마지막 칸이 버튼이라 조건을 3개까지 둡니다. 조건이 모바일 칸
          수보다 많으면 넘치는 조건은 다음 줄로 내려가고, <code>full</code>을 준
          조건은 한 줄을 다 씁니다. 폼 입력의 줄(<code>FormRow</code>
          )과 칸을 나누는 규칙이 같습니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example={[
              "SearchRowFullExample",
              "SearchRowDateExample",
              "SearchPanelKeywordExample",
            ]}
          >
            조건. 라벨을 단 폼 입력이나, 입력 여러 개를 라벨 하나로 묶은{" "}
            <code>Field</code>입니다. 조건마다 1칸이고 기간(
            <code>DateRangePicker</code>)은 2칸입니다. <code>full</code>을 준
            조건은 뒤 조건의 칸을 남기고 남은 칸을 채웁니다. 한 줄에 PC 칸 수를
            넘으면 로컬·개발에서 콘솔에 경고합니다.
          </GuideProp>
          <GuideProp
            name="cols"
            type="1 | 2 | 3 | 4 | 5"
            defaultValue="SearchPanel의 cols"
            example="SearchPanelColsExample"
          >
            이 줄의 PC 칸 수. 없으면 <code>SearchPanel</code>의{" "}
            <code>cols</code>, 그것도 없으면 4입니다. 한 줄만 다르게 나눌 때
            줍니다.
          </GuideProp>
          <GuideProp
            name="colsMO"
            type="1 | 2"
            defaultValue="SearchPanel의 colsMO"
            example="SearchPanelColsExample"
          >
            이 줄의 모바일 칸 수. 없으면 <code>SearchPanel</code>의{" "}
            <code>colsMO</code>, 그것도 없으면 1입니다. 한 줄만 다르게 나눌 때
            줍니다.
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="SearchRowFullExample" title="칸 배치">
          한 줄은 기본 4칸이고 조건마다 1칸입니다. 첫 줄은 마지막 칸이
          버튼입니다. 넓게 둘 조건에 <code>full</code>을 주면 뒤 조건의 칸을
          남기고 남은 칸을 채웁니다. 줄을 채우지 않아도 다음 조건이 올라오지
          않으므로 줄마다 <code>SearchRow</code>로 나눕니다. 상세 조건도
          같습니다. 모바일은 조건이 칸 수보다 많으면 넘치는 조건이 다음 줄로
          내려가고, <code>full</code>을 준 조건은 한 줄을 다 씁니다.
          모바일에서도 차이가 보이도록 이 예제는 <code>colsMO</code>를 2로
          두었습니다.
          <GuideHint>full을 옮기고 PC와 모바일을 바꿔 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="SearchRowDateExample" title="날짜·기간">
          날짜와 기간은 칸을 채우지 않고 입력값이 들어가는 폭으로 놓입니다.
          날짜(<code>DatePicker</code>)는 1칸, 기간(<code>DateRangePicker</code>
          )은 날짜 두 개가 1칸에 다 들어가지 않는 폭이 많아 기본 2칸을
          차지합니다. 칸을 채우려면 <code>full</code>을 줍니다. 그러면 남은 칸을
          모두 차지하고 입력칸도 칸을 채웁니다. 모바일은 늘 칸을 채웁니다.
          <GuideHint>상세 조건을 펼쳐 full과 비교해 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="SearchPanelColsExample" title="칸 수">
          칸 수는 <code>SearchPanel</code>의 <code>cols</code>(PC, 1~5)와{" "}
          <code>colsMO</code>(모바일, 1~2)로 정하고, 한 줄만 다르게 나눌 때 그
          줄에 줍니다. 줄마다 칸 수가 다르면 칸이 세로로 맞지 않으므로 줄에는 꼭
          필요할 때만 줍니다. 칸을 늘리면 칸이 좁아지고, 첫 줄의 버튼 칸도
          좁아져 버튼이 두 줄로 꺾일 수 있습니다.
          <GuideHint>PC와 모바일을 바꿔 보세요</GuideHint>
        </GuideExample>

        <GuideExample
          file="SearchPanelKeywordExample"
          title="입력 여러 개 묶기"
        >
          검색어 종류와 검색어처럼 입력 여러 개가 조건 하나이면{" "}
          <code>Field</code>로 묶어 라벨 하나를 답니다. 안의 입력에는 라벨 대신{" "}
          <code>aria-label</code>을 줍니다. 검색어 종류는{" "}
          <code>keywordType</code>, 검색어는 <code>keyword</code>로 씁니다.
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="SearchBasic">
        <GuideDescription>
          늘 보이는 기본 조건입니다. 패널에 하나만 둡니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="children"
            type="<SearchRow>"
            required
            example="SearchPanelBasicExample"
          >
            늘 보이는 조건의 줄. PC는 첫 줄의 마지막 칸에 상세 조건·초기화·조회
            버튼이 놓이므로, 첫 줄에는 조건을 칸 수 − 1개까지 둡니다. 모바일은
            상세 조건 버튼이 바로 아래에, 초기화·조회 버튼이 조건 맨 아래에
            붙습니다.
          </GuideProp>
        </GuidePropsTable>
      </GuideComponentSection>

      <GuideComponentSection component="SearchDetail">
        <GuideDescription>
          <b>상세 조건</b> 버튼을 눌러야 보이는 조건입니다. 기본 조건 다음에
          하나만 둡니다.
        </GuideDescription>

        <GuidePropsTable>
          <GuideProp
            name="children"
            type="<SearchRow>"
            required
            example="SearchPanelDetailExample"
          >
            <b>상세 조건</b> 버튼을 눌러야 보이는 조건의 줄. 처음에는 접혀 있고,
            넣으면 버튼이 생깁니다.
          </GuideProp>
        </GuidePropsTable>

        <GuideExample file="SearchPanelDetailExample" title="상세 조건">
          자주 쓰지 않는 조건은 <code>SearchDetail</code>에 둡니다.{" "}
          <b>상세 조건</b> 버튼이 생기고, 누르면 기본 조건 아래에 펼쳐집니다.
          모바일은 버튼이 펼쳐지는 조건 바로 위에 있어 펼쳐도 자리가 바뀌지
          않습니다. 상세 조건은 버튼 아래까지 기본 조건과 같은 칸으로 나뉘어
          칸이 세로로 맞습니다.
          <GuideHint>상세 조건 버튼을 눌러 보세요</GuideHint>
        </GuideExample>
      </GuideComponentSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="조건마다 라벨"
            code={
              '<SearchRow>\n  <Input label="이름" value={filter.userNm} />\n</SearchRow>'
            }
          >
            조회 버튼은 라벨 높이만큼 내려가 첫 줄 입력칸과 높이를 맞춥니다.
          </GuideGood>
          <GuideBad
            title="라벨 없는 조건"
            code={
              '<SearchRow>\n  <Input placeholder="이름" value={filter.userNm} />\n</SearchRow>'
            }
          >
            첫 줄에 라벨이 없으면 조회 버튼과 입력칸의 높이가 어긋납니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="줄은 SearchRow로"
            code={
              "<SearchBasic>\n  <SearchRow>…</SearchRow>\n  <SearchRow>…</SearchRow>\n</SearchBasic>"
            }
          >
            조건이 하나인 줄도 SearchRow로 감쌉니다.
          </GuideGood>
          <GuideBad
            title="SearchBasic에 조건을 바로"
            code={
              '<SearchBasic>\n  <Input label="이름" … />\n  <Input label="부서" … />\n</SearchBasic>'
            }
          >
            칸이 나뉘지 않고 조건이 한 줄에 하나씩 쌓입니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="첫 줄은 조건 3개까지"
            code={
              '<SearchBasic>\n  <SearchRow>\n    <Input label="이름" … />\n    <Select label="상태" … />\n    <Select label="부서" … />\n  </SearchRow>\n</SearchBasic>'
            }
          >
            기본 4칸 중 마지막 칸은 버튼이 씁니다. 기간은 2칸이므로 기간과 조건
            1개까지 둡니다.
          </GuideGood>
          <GuideBad
            title="첫 줄에 조건 4개"
            code={
              '<SearchBasic>\n  <SearchRow>\n    <Input label="이름" … />\n    <Select label="상태" … />\n    <Select label="부서" … />\n    <Select label="등급" … />\n  </SearchRow>\n</SearchBasic>'
            }
          >
            버튼 칸이 모자라 버튼이 다음 줄로 밀리고, 콘솔에 경고가 납니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="초기화는 값만"
            code={
              "function handleReset() {\n  setFilter(INITIAL_USER_FILTER);\n}"
            }
          >
            조건을 다시 고른 뒤 조회를 누르게 합니다.
          </GuideGood>
          <GuideBad
            title="초기화하고 바로 조회"
            code={
              "function handleReset() {\n  setFilter(INITIAL_USER_FILTER);\n  handleSearch();\n}"
            }
          >
            화면마다 동작이 달라지고, 바뀌기 전의 조건으로 조회합니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideComponentPage>
  );
}
