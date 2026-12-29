/**
 * 목록 화면 템플릿 가이드 화면(`/guide/front/template/list`)을 정의한다.
 *
 * 머리말(`Page`), 조회 조건(`SearchPanel`), 그리드(`Grid`), 페이징(`Grid`의 `paging`)을 조합한 목록 화면의
 * 구성, PC·모바일 배치, 조회와 페이징의 흐름을 보여준다. 예제는 `example/list/`에 있다.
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

/** 목록 화면의 뼈대. 영역의 순서와 감싸는 방법만 보여줌 */
const LIST_SKELETON_CODE = `<Page buttons={[{ id: "add", label: "등록", action: "add", onClick: handleAdd }]}>
  <SearchPanel ref={searchRef} onChange={handleChangeFilter} onSearch={handleSearch} onReset={handleReset}>
    <SearchBasic>
      <SearchRow>...</SearchRow>
    </SearchBasic>
    <SearchDetail>
      <SearchRow>...</SearchRow>
    </SearchDetail>
  </SearchPanel>

  <Grid title="사용자 목록" paging={paging} onChangePage={handleChangePage}>
    <table>...</table>
  </Grid>
</Page>`;

/**
 * 목록 화면 템플릿 가이드 화면을 그린다.
 */
export default function TemplateList() {
  return (
    <GuidePage>
      <GuideSection title="화면 구성">
        <GuideDescription>
          목록 화면은 새 컴포넌트 없이 아래 영역을 이 순서로 조합합니다.
          그리드는 꼭 두고, 조회 조건과 페이징은 화면에 따라 뺍니다. 영역 사이의
          간격은 <code>Page</code>가 정하므로 화면은 배치용 클래스(
          <code>flex</code>, <code>gap</code>)를 쓰지 않습니다.
        </GuideDescription>

        <GuideTable title="목록 화면의 영역">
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
                화면 전체를 감쌉니다. 제목과 설명은 메뉴 데이터에서
                그리고(설명은 제목 옆 도움말 툴팁), 화면은 제목 오른쪽
                버튼(등록, 엑셀 다운로드)만 <code>buttons</code>로 넘깁니다.
              </td>
            </tr>
            <tr>
              <th scope="row">② 조회 조건</th>
              <td className="whitespace-nowrap">
                <code>SearchPanel</code>
              </td>
              <td className="whitespace-nowrap">선택</td>
              <td>
                기본 조건(<code>SearchBasic</code>)과 상세 조건(
                <code>SearchDetail</code>). 조회·초기화 버튼은 패널이 붙입니다.
              </td>
            </tr>
            <tr>
              <th scope="row">③ 그리드</th>
              <td className="whitespace-nowrap">
                <code>Grid</code>
              </td>
              <td className="whitespace-nowrap">필수</td>
              <td>
                목록 표. 행을 다루는 버튼(행 추가, 선택 행 삭제)은 그리드의{" "}
                <code>buttons</code>로 넘깁니다.
              </td>
            </tr>
            <tr>
              <th scope="row">④ 페이징</th>
              <td className="whitespace-nowrap">
                <code>Grid</code>의 <code>paging</code>
              </td>
              <td className="whitespace-nowrap">선택</td>
              <td>
                따로 놓지 않습니다. 그리드에 <code>paging</code>과{" "}
                <code>onChangePage</code>를 넘기면 그리드 아래에 붙습니다.
              </td>
            </tr>
          </tbody>
        </GuideTable>

        <GuideCode title="목록 화면의 뼈대">{LIST_SKELETON_CODE}</GuideCode>

        <GuideNote>
          버튼은 대상에 따라 둘 곳이 다릅니다. 화면 전체에 대한 동작이나 다른
          화면으로 가는 버튼은 <code>Page</code>의 <code>buttons</code>,
          그리드의 행을 다루는 버튼은 <code>Grid</code>의 <code>buttons</code>에
          넘깁니다. 두 곳 모두 같은 모양(<code>id</code>, <code>label</code>,{" "}
          <code>action</code>, <code>onClick</code>)의 배열입니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="PC·모바일 배치">
        <GuideDescription>
          같은 소스가 화면 폭에 따라 아래처럼 바뀝니다. 화면에서 PC·모바일을
          나누는 코드는 쓰지 않습니다. 예제에서 <b>모바일</b>을 골라 확인합니다.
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
              <th scope="row">① 머리말</th>
              <td>제목 왼쪽, 버튼 오른쪽</td>
              <td>폭이 모자라면 버튼이 제목 아래로 내려감</td>
            </tr>
            <tr>
              <th scope="row">② 조회 조건</th>
              <td>
                한 줄 4칸(<code>cols</code>). 상세 조건·초기화·조회 버튼은 첫
                줄의 마지막 칸이라 첫 줄에는 조건 3개까지. 상세 조건도 같은 칸
              </td>
              <td>
                한 줄 1칸(<code>colsMO</code>). 상세 조건 버튼은 기본 조건 아래,
                초기화·조회 버튼은 조건 맨 아래에 줄을 채움
              </td>
            </tr>
            <tr>
              <th scope="row">③ 그리드</th>
              <td>표</td>
              <td>행마다 카드. 열 제목이 카드의 항목 이름이 됨</td>
            </tr>
            <tr>
              <th scope="row">④ 페이징</th>
              <td>페이지 번호와 한 페이지 행 수</td>
              <td>
                더보기 버튼. 다음 페이지를 받아 목록 뒤에 이어 붙임 (
                <code>onChangePage</code>의 <code>append</code>가{" "}
                <code>true</code>)
              </td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>

      <GuideExampleSection>
        <GuideDescription>
          예제의 머리말에는 이 가이드 화면의 제목이 보입니다. 업무 화면에서는 그
          화면의 메뉴 제목이 보입니다.
        </GuideDescription>

        <GuideExample
          file="TemplateListBasicExample"
          title="조회 조건 + 그리드 + 페이징"
        >
          가장 많이 쓰는 목록 화면입니다. 새 목록 화면은 이 예제를 복사해 대상만
          바꿉니다. 자주 쓰는 조건(이름, 가입일 기간)은 기본 조건에, 나머지는
          상세 조건 버튼으로 펼치는 상세 조건에 둡니다. 기간은 <code>full</code>
          로 남은 칸을 채웁니다. 조건을 바꾸고 조회하지 않은 채 페이지를 넘기면,
          마지막으로 조회한 조건으로 받습니다.
        </GuideExample>
        <GuideExample file="TemplateListNoSearchExample" title="조회 조건 없음">
          조건 없이 전체를 페이지로 나눠 보는 목록입니다. 조회 조건에 쓰던
          state와 함수(<code>filter</code>, <code>handleSearch</code> 등)를 함께
          뺍니다.
        </GuideExample>
        <GuideExample file="TemplateListNoPagingExample" title="페이징 없음">
          조회 결과가 많지 않아 한 번에 받는 목록입니다. 그리드에{" "}
          <code>height</code>를 주면 행이 많을 때 그리드 안에서 스크롤합니다.
        </GuideExample>
        <GuideExample file="TemplateListGridOnlyExample" title="그리드만">
          건수가 적고 거를 일이 없는 목록입니다. 머리말 버튼도 없으면{" "}
          <code>Page</code>에 아무것도 넘기지 않습니다.
        </GuideExample>
      </GuideExampleSection>

      <GuideSection title="조회와 페이징의 흐름">
        <GuideDescription>
          조회 조건과 페이징이 함께 있으면 조건을 두 벌 가집니다. 입력 중인
          조건(<code>filter</code>)과 마지막으로 조회한 조건(
          <code>searchedFilter</code>)입니다.
        </GuideDescription>

        <GuideTable title="동작별 처리">
          <thead>
            <tr>
              <th scope="col">동작</th>
              <th scope="col">함수</th>
              <th scope="col">하는 일</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">조건 입력</th>
              <td>
                <code>handleChangeFilter</code>
              </td>
              <td>
                <code>filter</code>에 값을 넣고 그 칸의 오류를 지웁니다. 조회는
                하지 않습니다.
              </td>
            </tr>
            <tr>
              <th scope="row">조회</th>
              <td>
                <code>handleSearch</code>
              </td>
              <td>
                조건을 검사하고, <code>filter</code>로 1페이지부터 받습니다.
                받은 뒤 <code>filter</code>를 <code>searchedFilter</code>에
                넣습니다.
              </td>
            </tr>
            <tr>
              <th scope="row">초기화</th>
              <td>
                <code>handleReset</code>
              </td>
              <td>
                <code>filter</code>와 오류만 처음 값으로 되돌립니다. 목록은
                그대로 두고 조회하지 않습니다.
              </td>
            </tr>
            <tr>
              <th scope="row">페이지 이동</th>
              <td>
                <code>handleChangePage</code>
              </td>
              <td>
                <code>searchedFilter</code>로 그 페이지를 받습니다. 입력만 하고
                조회하지 않은 조건이 섞이지 않게 하기 위해서입니다.
              </td>
            </tr>
            <tr>
              <th scope="row">더보기 (모바일)</th>
              <td>
                <code>handleChangePage</code>
              </td>
              <td>
                페이지 이동과 같고, <code>append</code>가 <code>true</code>라
                받은 목록을 뒤에 이어 붙입니다.
              </td>
            </tr>
          </tbody>
        </GuideTable>

        <GuideNote type="warn">
          예제는 목업 함수(<code>getMockUserList</code>)로 받습니다. 업무 화면은
          업무 폴더의 <code>xxxApi.ts</code> 함수로 받고, 페이징은{" "}
          <code>options.paging</code>으로 넘깁니다. 화면을 열 때 처음 목록을
          받는 방식은 아직 정하지 않았습니다.
        </GuideNote>
      </GuideSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="배치는 Page에 맡기기"
            code={
              "<Page>\n  <SearchPanel>...</SearchPanel>\n  <Grid>...</Grid>\n</Page>"
            }
          >
            영역 사이 간격은 <code>Page</code>가 정합니다. 간격을 바꾸면 모든
            화면이 함께 바뀝니다.
          </GuideGood>
          <GuideBad
            title="화면에서 간격 정하기"
            code={
              '<section className="flex flex-col gap-5">\n  <PageHeader />\n  <Grid>...</Grid>\n</section>'
            }
          >
            화면마다 간격이 달라지고, 간격을 바꿀 때 모든 화면을 고쳐야 합니다.
          </GuideBad>
        </GuideUsage>

        <GuideUsage>
          <GuideGood
            title="페이지 이동은 조회한 조건으로"
            code={"getUserList(nextPaging, searchedFilter);"}
          >
            목록이 화면에 보이는 조건과 같은 결과를 이어서 보여줍니다.
          </GuideGood>
          <GuideBad
            title="입력 중인 조건으로 페이지 이동"
            code={"getUserList(nextPaging, filter);"}
          >
            조건을 바꾸고 조회하지 않은 채 2페이지를 누르면, 1페이지와 다른
            조건의 2페이지가 섞여 보입니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuidePage>
  );
}
