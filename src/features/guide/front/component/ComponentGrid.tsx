/**
 * 프론트 가이드의 Grid · Paging 화면(`/guide/front/component/grid`)을 정의한다.
 *
 * `Grid`와 `Paging`의 props, 고쳐서 실행할 수 있는 예제, 맞는 쓰임과 틀린 쓰임을 보여준다.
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
 * Grid · Paging 가이드 화면을 그린다.
 */
export default function ComponentGrid() {
  return (
    <GuideComponentPage
      path={["components/common/Grid", "components/common/paging/Paging"]}
    >
      <GuidePropsSection>
        <GuideDescription>
          <code>Grid</code>는 페이징 정보를 받으면 안에서 <code>Paging</code>을
          그리므로, 목록 아래의 페이징은 <code>Grid</code>의 props로 넘깁니다.
        </GuideDescription>

        <GuidePropsTable component="Grid">
          <GuideProp
            name="children"
            type="<table> | <ul> | <ol>"
            required
            example={["GridBasicExample", "GridListExample", "GridFootExample"]}
          >
            목록 본문 하나. 표는 <code>thead</code>, <code>tbody</code>(하나),{" "}
            <code>tfoot</code>으로 쓰고 행(<code>tr</code>, <code>li</code>)은
            바로 아래에 둡니다. 모바일 카드의 항목명은 열 제목의{" "}
            <code>abbr</code>, <code>aria-label</code>, 글자 순으로 씁니다.
          </GuideProp>
          <GuideProp
            name="title"
            type="string"
            required
            example="GridBasicExample"
          >
            제목. 표·목록의 <code>aria-label</code>로도 씁니다.
          </GuideProp>
          <GuideProp
            name="showTitle"
            type="boolean"
            defaultValue="true"
            example="GridShowTitleExample"
          >
            제목을 보여줍니다. <code>false</code>면 제목은{" "}
            <code>aria-label</code>
            로만 쓰고, 버튼도 없으면 제목 영역을 두지 않습니다.
          </GuideProp>
          <GuideProp
            name="buttons"
            type="GridButtonType[]"
            example="GridButtonsExample"
          >
            제목 오른쪽 버튼. <code>Button</code>의 props에 구분값{" "}
            <code>id</code>와 글자 <code>label</code>을 더한 객체이고, 크기
            기본은 <code>sm</code>
            입니다.
          </GuideProp>
          <GuideProp
            name="status"
            type="boolean"
            defaultValue="false"
            example={["GridStatusExample", "GridRowStatusExample"]}
          >
            첫 열에 행 상태 아이콘 열을 넣습니다. 상태는 행마다{" "}
            <code>data-row-status</code>로 넘깁니다. 표만 됩니다.
          </GuideProp>
          <GuideProp
            name="sortable"
            type="boolean"
            defaultValue="false"
            example="GridSortableExample"
          >
            행을 끌어 순서를 바꿉니다. <code>rowList</code>,{" "}
            <code>onChangeSort</code>와 함께 씁니다. 행에{" "}
            <code>data-sort-disabled</code>를 주면 그 행은 손잡이가 없습니다.
          </GuideProp>
          <GuideProp name="rowList" type="T[]" example="GridSortableExample">
            행을 그린 배열. <code>map</code>한 배열을 그대로 넘깁니다.{" "}
            <code>sortable</code>이면 필수입니다.
          </GuideProp>
          <GuideProp
            name="onChangeSort"
            type="(sortedList: T[], sort: GridSortType<T>) => void"
            example="GridSortableExample"
          >
            행을 끌어 놓았을 때. 순서가 바뀐 새 배열과 이동 정보(
            <code>row</code>, <code>from</code>, <code>to</code>)를 받습니다.
            화면이 state에 넣어야 순서가 바뀝니다.
          </GuideProp>
          <GuideProp
            name="height"
            type="number"
            example={["GridHeightExample", "GridEmptyExample"]}
          >
            본문에 확보할 행 수. 넘치는 행은 안에서 스크롤합니다.{" "}
            <code>paging</code>이 있으면 기본 <code>pageSize</code>, 없거나
            모바일이면 내용만큼 늘어납니다.
          </GuideProp>
          <GuideProp
            name="paging"
            type="PagingType"
            example="GridPagingExample"
          >
            페이징 정보. 응답의 <code>paging</code>을 그대로 넘기면 아래에
            페이징을 붙입니다. 0건이면 붙이지 않습니다.
          </GuideProp>
          <GuideProp
            name="onChangePage"
            type="(paging: PagingType, append: boolean) => void"
            example="GridPagingExample"
          >
            페이지나 크기를 바꿀 때. 바뀐 페이징 정보와 이어 붙일지 여부(모바일
            더보기면 <code>true</code>)를 받습니다. 다시 조회는 화면이 합니다.
          </GuideProp>
          <GuideProp
            name="showTotal"
            type="boolean"
            defaultValue="true"
            example="PagingOptionExample"
          >
            페이징에 전체 건수를 보여줍니다.
          </GuideProp>
          <GuideProp
            name="showPageSize"
            type="boolean"
            defaultValue="true"
            example="PagingOptionExample"
          >
            페이징에 페이지 크기 선택을 보여줍니다. PC만 있습니다.
          </GuideProp>
          <GuideProp
            name="pageSizeList"
            type="number[]"
            defaultValue="[10, 20, 50, 100]"
            example="PagingBasicExample"
          >
            페이지 크기 선택지.
          </GuideProp>
          <GuideProp
            name="frozenHeader"
            type="boolean"
            defaultValue="true"
            example="GridHeightExample"
          >
            세로로 스크롤할 때 헤더를 위에 고정합니다. 표만 됩니다.
          </GuideProp>
          <GuideProp
            name="frozenColumn"
            type="number"
            defaultValue="0"
            example="GridFrozenExample"
          >
            가로로 스크롤할 때 왼쪽부터 고정할 열 수. Grid가 넣은 손잡이·상태
            열도 셉니다. PC 표만 됩니다.
          </GuideProp>
          <GuideProp
            name="wrap"
            type="boolean"
            defaultValue="false"
            example="GridWrapExample"
          >
            칸의 글자를 자르지 않고 줄을 바꿔 다 보여줍니다. 열 너비는 내용에
            맞춥니다. 설명처럼 긴 글자가 든 표에 씁니다. 표만 됩니다.
          </GuideProp>
          <GuideProp name="className" type="string" example="GridFrozenExample">
            배치(바깥 여백, 너비)에만 씁니다. 표의 최소 너비는{" "}
            <code>&lt;table&gt;</code>의 className에 줍니다.
          </GuideProp>
        </GuidePropsTable>
        <GuidePropsTable component="Paging">
          <GuideProp
            name="paging"
            type="PagingType"
            required
            example="PagingBasicExample"
          >
            페이징 정보(<code>pageNo</code>, <code>pageSize</code>,{" "}
            <code>pageGroupSize</code>, <code>total</code>). 응답의{" "}
            <code>paging</code>을 그대로 넘깁니다. 0건이면 아무것도 그리지
            않습니다.
          </GuideProp>
          <GuideProp
            name="onChange"
            type="(paging: PagingType, append: boolean) => void"
            required
            example="PagingBasicExample"
          >
            페이지나 크기를 바꿀 때. 바뀐 페이징 정보와 이어 붙일지 여부(모바일
            더보기면 <code>true</code>)를 받습니다. 크기를 바꾸면 1페이지로
            돌아갑니다.
          </GuideProp>
          <GuideProp
            name="showTotal"
            type="boolean"
            defaultValue="true"
            example="PagingOptionExample"
          >
            전체 건수를 보여줍니다.
          </GuideProp>
          <GuideProp
            name="showPageSize"
            type="boolean"
            defaultValue="true"
            example="PagingOptionExample"
          >
            페이지 크기 선택을 보여줍니다. PC만 있습니다.
          </GuideProp>
          <GuideProp
            name="pageSizeList"
            type="number[]"
            defaultValue="[10, 20, 50, 100]"
            example="PagingBasicExample"
          >
            페이지 크기 선택지.
          </GuideProp>
          <GuideProp
            name="className"
            type="string"
            example="PagingClassNameExample"
          >
            배치(바깥 여백, 너비)에만 씁니다.
          </GuideProp>
        </GuidePropsTable>
      </GuidePropsSection>

      <GuideExampleSection>
        <GuideDescription>
          모바일은 폭만 좁혀 보여주는 것이라, 실제 모바일에서 바뀌는 동작(카드,
          더보기)은 설명으로 적었습니다.
        </GuideDescription>

        <GuideExample file="GridBasicExample" title="기본">
          화면이 그린 <code>&lt;table&gt;</code>을 그대로 넣습니다. 글자만 든
          칸은 한 줄로 자르고 잘렸을 때만 툴팁으로 전체 값을 보여주며, 배지 같은
          요소가 든 칸은 그대로 둡니다. 모바일에서는 행마다 열 제목을 붙인
          카드로 바뀝니다.
          <GuideHint>긴 이메일에 마우스를 올려 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="GridButtonsExample" title="제목 버튼">
          제목 오른쪽에 배열 순서대로 버튼을 둡니다. 항목은 <code>Button</code>
          의 props와 같고 글자는 <code>label</code>로 넘깁니다. 행 추가·선택 행
          삭제는 <code>action</code>을 <code>addRow</code>·
          <code>deleteRow</code>로 주면 아이콘과 색이 맞춰집니다.
        </GuideExample>

        <GuideExample file="GridShowTitleExample" title="제목 숨기기">
          화면에 이미 제목이 있어 Grid의 제목 줄이 겹칠 때 숨깁니다.{" "}
          <code>title</code>은 화면 낭독기가 읽는 표 이름으로 남으므로 그대로
          넘깁니다.
        </GuideExample>

        <GuideExample file="GridStatusExample" title="행 상태">
          <code>status</code>를 주면 첫 열에 상태 아이콘이 붙습니다. 행의{" "}
          <code>data-row-status</code>에 상태 값을 넘기고, 값이 없으면 칸을
          비웁니다. 아이콘에 마우스를 올리면 상태 이름이 보입니다.
        </GuideExample>

        <GuideExample file="GridRowStatusExample" title="행 상태 정하기">
          <code>getGridRowStatus()</code>에 원본(<code>original</code>)과 현재
          값(<code>values</code>)을 넘기면 상태를 정해 줍니다. 원본이 없으면
          추가, 다르면 수정이고, 원래 값으로 되돌리면 상태가 사라집니다.
          삭제·복원 버튼은 <code>action</code>, 저장된 삭제 행은{" "}
          <code>deleted</code>로 넘깁니다.
          <GuideHint>수정을 두 번 눌러 상태가 사라지는지 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="GridSortableExample" title="행 순서 바꾸기">
          손잡이를 끌거나, 손잡이에 포커스한 뒤 스페이스와 화살표로 옮깁니다.
          Grid는 순서가 바뀐 새 배열을 알려 주기만 하므로 화면이 state에 넣어야
          합니다. <code>data-sort-disabled</code>를 준 정지 사용자는 손잡이가
          없습니다.
          <GuideHint>손잡이를 끌어 순서를 바꿔 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="GridListExample" title="목록 그리드">
          표가 아닌 목록은 <code>&lt;ul&gt;</code>·<code>&lt;ol&gt;</code>로
          넣습니다. <code>li</code>에는 겉모양만 주고 안쪽 배치는 안의{" "}
          <code>div</code>에 줍니다. <code>sortable</code>도 쓸 수 있고, 상태
          열·열 고정·카드는 표만 됩니다.
        </GuideExample>

        <GuideExample file="GridHeightExample" title="높이">
          정한 행 수만큼 높이를 잡고, 넘치는 행은 그리드 안에서 스크롤합니다.
          헤더는 위에 고정됩니다(<code>frozenHeader</code>). 모바일은 높이를
          정하지 않고 내용만큼 늘어납니다.
          <GuideHint>표 안에서 스크롤해 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="GridFrozenExample" title="열 고정" device="pc">
          가로로 넓은 표에서 왼쪽 열을 고정합니다. 표의 최소 너비는{" "}
          <code>&lt;table&gt;</code>의 className으로 줍니다. 모바일은 카드로
          바뀌어 열을 고정하지 않습니다.
          <GuideHint>표를 가로로 스크롤해 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="GridResizeExample" title="열 너비 조절" device="pc">
          PC 표는 props 없이도 열 제목 오른쪽 끝의 세로선을 끌어 너비를
          바꿉니다. 세로선에 포커스한 뒤 좌우 화살표로도 바뀌고, 두 번 누르면
          처음 너비로 돌아갑니다. 모바일은 카드라 조절하지 않습니다.
          <GuideHint>열 제목 사이의 세로선을 끌어 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="GridWrapExample" title="긴 글자 줄바꿈">
          글자만 든 칸도 자르지 않고 줄을 바꿔 다 보여줍니다. 열 너비는 내용에
          맞추므로 짧은 열에는 <code>whitespace-nowrap</code>을 줘서 한 줄로
          둡니다. 열 너비를 조절하면 조절한 너비를 지킵니다.
        </GuideExample>

        <GuideExample file="GridEmptyExample" title="빈 목록">
          행이 없으면 Grid가 <b>조회된 데이터가 없습니다.</b>를 보여줍니다.
          화면이 따로 안내를 그리지 않습니다. <code>height</code>가 있으면 남은
          높이의 가운데에 둡니다. 표가 넓어 가로로 스크롤해도 안내는 보이는
          영역의 가운데에 남습니다.
          <GuideHint>비운 상태에서 표를 가로로 스크롤해 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="GridFootExample" title="합계 행">
          <code>&lt;tfoot&gt;</code>에 합계 행을 둡니다. 합계 행이 있거나 칸을
          합친(<code>colSpan</code>, <code>rowSpan</code>) 표는 모바일에서도
          카드로 바꾸지 않고 표 그대로 가로로 스크롤합니다.
        </GuideExample>

        <GuideExample file="GridPagingExample" title="페이징">
          응답의 <code>paging</code>을 넘기면 아래에 페이징을 붙이고, 한
          페이지만큼 높이를 잡아 마지막 페이지에서도 페이징이 같은 자리에
          있습니다. 모바일은 더보기 버튼으로 다음 페이지를 이어 붙이고(
          <code>append</code>가 <code>true</code>), 스크롤하는 동안 보고 있는
          페이지 번호를 오른쪽에 띄웁니다.
        </GuideExample>

        <GuideExample file="PagingBasicExample" title="페이징만 쓰기">
          Grid가 아닌 목록 아래에는 <code>Paging</code>을 직접 둡니다. 넘기는
          값과 받는 값은 Grid의 페이징과 같습니다. 페이지 크기 선택지는{" "}
          <code>pageSizeList</code>로 바꿉니다.
        </GuideExample>

        <GuideExample file="PagingOptionExample" title="페이징 표시 항목">
          전체 건수나 페이지 크기 선택을 숨깁니다. Grid에 같은 이름의 props로
          넘겨도 됩니다. 예제는 한 그룹에 페이지 번호 5개(
          <code>pageGroupSize</code>)입니다.
          <GuideHint>이름표 틀은 예제용이라 코드에서 뺐습니다</GuideHint>
        </GuideExample>

        <GuideExample file="PagingClassNameExample" title="페이징 배치">
          <code>className</code>에는 바깥 여백·너비만 넘깁니다. 목록과 페이징
          사이를 띄울 때 씁니다.
        </GuideExample>
      </GuideExampleSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="순서를 바꾸면 화면이 state에"
            code={
              '<Grid\n  title="코드 목록"\n  sortable\n  rowList={codeList}\n  onChangeSort={setCodeList}\n>'
            }
          >
            <code>rowList</code>에는 행을 그린 배열을 그대로 넘깁니다. 행 수와
            길이가 같아야 옮길 수 있습니다.
          </GuideGood>
          <GuideBad
            title="걸러낸 배열로 그리고 원본을 넘기기"
            code={
              '<Grid title="코드 목록" sortable rowList={codeList}>\n  ...\n  {codeList.filter(isVisible).map(...)}'
            }
          >
            행 수와 rowList 길이가 달라 순서를 바꿀 수 없고, 개발 중에는 콘솔에
            에러가 찍힙니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="페이징은 Grid props로"
            code={
              '<Grid\n  title="전체 사용자"\n  paging={paging}\n  onChangePage={handleChangePage}\n>'
            }
          >
            한 페이지만큼 높이를 잡고, 모바일에서는 스크롤하는 동안 보고 있는
            페이지도 보여줍니다.
          </GuideGood>
          <GuideBad
            title="Grid 아래에 Paging 따로 두기"
            code={
              '<Grid title="전체 사용자">...</Grid>\n<Paging paging={paging} onChange={handleChangePage} />'
            }
          >
            Grid가 페이징을 모르므로 높이가 페이지마다 달라지고 모바일 페이지
            표시도 없습니다. <code>Paging</code>은 Grid가 아닌 목록에만 직접
            씁니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideComponentPage>
  );
}
