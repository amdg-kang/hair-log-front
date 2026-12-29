/**
 * 목록 화면의 조회 조건 영역(`SearchPanel`)과 그 안의 기본 조건(`SearchBasic`), 상세 조건(`SearchDetail`), 줄(`SearchRow`)을 정의한다.
 *
 * 조건 값은 화면이 가진다. 패널은 조건을 줄과 칸으로 놓고, 조회·초기화·상세 조건 버튼을 붙인다.
 * PC는 한 줄이 기본 4칸이고, 조회 버튼들은 기본 조건 첫 줄의 마지막 칸에 둔다. 상세 조건도 같은 칸으로 나눠 칸이 세로로 맞는다.
 * 모바일은 상세 조건 버튼을 기본 조건 아래에, 초기화·조회 버튼을 조건 맨 아래에 둔다.
 */
import {
  Children,
  createContext,
  use,
  useId,
  useLayoutEffect,
  useState,
} from "react";
import type { ReactNode, Ref } from "react";
import { Button, ButtonGroup } from "@/components/common/Button";
import { Form } from "@/components/common/form/Form";
import type { FormHandleType } from "@/components/common/form/Form";
import { FormRow } from "@/components/common/form/FormRow";
import type {
  FormColsMOType,
  FormColsType,
} from "@/components/common/form/FormRow";

/** `SearchPanel`의 props */
type SearchPanelProps = {
  /**
   * 공통 검사에 쓸 ref.
   *
   * 화면은 `useRef<FormHandleType>(null)`로 만들어 넘기고, 조회할 때 `validateForm(searchRef)`를 부름
   */
  ref?: Ref<FormHandleType>;

  /** 기본 조건(`SearchBasic`)과 상세 조건(`SearchDetail`). 이 순서로 둠 */
  children: ReactNode;

  /** 조회 버튼을 누르거나 입력칸에서 Enter를 누를 때. 조건 값으로 목록을 다시 받음 */
  onSearch: () => void;

  /** 초기화 버튼을 누를 때. 조건 값만 처음 값으로 되돌리고 조회하지 않음 */
  onReset: () => void;

  /**
   * 조건 값이 바뀔 때. 바뀐 입력의 `name`과 바뀐 값을 받음.
   *
   * 입력에 `onChange`를 직접 주면 그 입력은 이 함수 대신 그 함수를 부름
   */
  onChange?: (name: string, value: unknown) => void;

  /**
   * 안의 줄(`SearchRow`)의 PC 칸 수(1~5). 기본 4. 줄에 `cols`를 주면 그 줄만 그 값을 씀.
   *
   * 기본 조건의 첫 줄은 마지막 칸에 버튼을 두므로 조건을 칸 수 − 1개까지 둠
   */
  cols?: FormColsType;

  /**
   * 안의 줄(`SearchRow`)의 모바일 칸 수(1~2). 기본 1. 줄에 `colsMO`를 주면 그 줄만 그 값을 씀.
   *
   * PC 칸 수보다 클 수 없어, `cols`가 1이면 모바일도 1칸
   */
  colsMO?: FormColsMOType;

  /** 배치(바깥 여백, 너비, 정렬)에 쓸 클래스 */
  className?: string;
};

/** `SearchBasic`의 props */
type SearchBasicProps = {
  /** 늘 보이는 조건의 줄(`SearchRow`) */
  children: ReactNode;
};

/** `SearchDetail`의 props */
type SearchDetailProps = {
  /** 상세 조건 버튼을 눌러야 보이는 조건의 줄(`SearchRow`) */
  children: ReactNode;
};

/** `SearchRow`의 props */
type SearchRowProps = {
  /**
   * 조건. 폼 입력이나, 입력 여러 개를 라벨 하나로 묶은 `Field`.
   *
   * 조건마다 1칸(기간은 2칸)이고, `full`을 준 조건은 뒤 조건의 칸을 남기고 남은 칸을 채움.
   * 한 줄에 칸 수만큼까지 두고, 기본 조건의 첫 줄은 버튼 칸을 빼고 칸 수 − 1만큼까지 둠
   */
  children: ReactNode;

  /** 이 줄의 PC 칸 수(1~5). 없으면 `SearchPanel`의 `cols`, 그것도 없으면 4 */
  cols?: FormColsType;

  /** 이 줄의 모바일 칸 수(1~2). 없으면 `SearchPanel`의 `colsMO`, 그것도 없으면 1 */
  colsMO?: FormColsMOType;
};

/** `SearchDetailButton`의 props */
type SearchDetailButtonProps = {
  /** 배치(바깥 여백, 너비)에 쓸 클래스 */
  className?: string;
};

/** 패널 안의 부품이 함께 쓰는 상태 */
type SearchPanelContextType = {
  /** 상세 조건 영역의 id. 상세 조건 버튼이 가리킴 */
  detailId: string;

  /** 상세 조건이 있는지 여부. 있을 때만 상세 조건 버튼을 둠 */
  hasDetail: boolean;

  /** 상세 조건을 펼쳤는지 여부 */
  isDetailOpen: boolean;

  /** 상세 조건이 있는지 알림. `SearchDetail`이 그려질 때와 빠질 때 부름 */
  setHasDetail: (hasDetail: boolean) => void;

  /** 상세 조건을 펼치거나 접음 */
  toggleDetail: () => void;

  /** 초기화 버튼을 누를 때 */
  onReset: () => void;
};

/** 패널 안의 부품이 함께 쓰는 상태. `SearchPanel` 밖에서는 없음 */
const SearchPanelContext = createContext<SearchPanelContextType | null>(null);

/** 줄의 마지막 칸에 둘 PC 버튼. 기본 조건의 첫 줄에만 넘기고, 나머지 줄은 `null` */
const SearchButtonCellContext = createContext<ReactNode>(null);

/** 조회 조건의 PC 칸 수 기본값. 버튼이 1칸을 쓰므로 폼(3칸)보다 1칸 많음 */
const DEFAULT_SEARCH_COLS: FormColsType = 4;

/**
 * 패널 안의 부품이 함께 쓰는 상태를 꺼낸다.
 *
 * @param context `use(SearchPanelContext)`로 꺼낸 값. 패널 밖이면 `null`
 * @param name 꺼내는 컴포넌트의 이름. 에러 문구에 씀
 * @returns 패널 상태
 * - `detailId`: 상세 조건 영역의 id
 * - `hasDetail`: 상세 조건이 있는지 여부
 * - `isDetailOpen`: 상세 조건을 펼쳤는지 여부
 * - `setHasDetail`: 상세 조건이 있는지 알리는 함수
 * - `toggleDetail`: 상세 조건을 펼치거나 접는 함수
 * - `onReset`: 초기화 버튼을 누를 때 부를 함수
 * @throws `SearchPanel` 밖에서 쓰면 에러
 */
function getSearchPanelContext(
  context: SearchPanelContextType | null,
  name: string,
) {
  // 패널 밖에 두면 버튼과 상세 조건을 그릴 수 없으므로 바로 알림
  if (!context) {
    throw new Error(`${name}은(는) SearchPanel 안에 둡니다.`);
  }

  return context;
}

/**
 * 조회 조건 영역을 그린다.
 *
 * 입력칸에서 Enter를 누르면 조회한다. 조건마다 라벨을 단다. 조회 버튼들이 라벨 높이만큼 내려가 첫 줄 입력칸과 높이를 맞추기 때문이다.
 *
 * @param props 패널 속성
 * @param props.ref 공통 검사에 쓸 ref
 * @param props.children 기본 조건과 상세 조건
 * @param props.onSearch 조회 버튼이나 Enter를 누를 때
 * @param props.onReset 초기화 버튼을 누를 때
 * @param props.onChange 조건 값이 바뀔 때
 * @param props.cols 안의 줄의 PC 칸 수. 기본 4
 * @param props.colsMO 안의 줄의 모바일 칸 수. 기본 1
 * @param props.className 배치에 쓸 클래스
 *
 * @example
 * <SearchPanel onChange={handleChangeFilter} onSearch={handleSearch} onReset={handleReset}>
 *   <SearchBasic>
 *     <SearchRow>
 *       <Input name="userNm" label="이름" value={filter.userNm} full />
 *       <Select name="statusCd" label="상태" options={statusOptionList} value={filter.statusCd} />
 *     </SearchRow>
 *   </SearchBasic>
 *   <SearchDetail>
 *     <SearchRow>
 *       <Input name="deptNm" label="부서" value={filter.deptNm} />
 *     </SearchRow>
 *   </SearchDetail>
 * </SearchPanel>
 */
export function SearchPanel({
  ref,
  children,
  onSearch,
  onReset,
  onChange,
  cols,
  colsMO,
  className = "",
}: SearchPanelProps) {
  const detailId = useId();
  const [hasDetail, setHasDetail] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  /**
   * 상세 조건을 펼치거나 접는다.
   */
  function toggleDetail() {
    setIsDetailOpen(!isDetailOpen);
  }

  const context: SearchPanelContextType = {
    detailId,
    hasDetail,
    isDetailOpen,
    setHasDetail,
    toggleDetail,
    onReset,
  };

  return (
    <Form
      ref={ref}
      role="search"
      aria-label="조회 조건"
      onChange={onChange}
      cols={cols ?? DEFAULT_SEARCH_COLS}
      colsMO={colsMO}
      onSubmit={onSearch}
      className={`flex flex-col rounded-card border border-border bg-surface px-5 pt-4 pb-1 shadow-surface ${className}`}
    >
      <SearchPanelContext value={context}>{children}</SearchPanelContext>

      {/* 모바일은 초기화·조회를 조건 맨 아래에 같은 너비로 둠. 툴팁을 볼 수 없어 초기화에도 글자를 붙임 */}
      <ButtonGroup full className="mb-3 lg:hidden">
        <Button action="reset" onClick={onReset}>
          초기화
        </Button>
        <Button type="submit" action="search">
          조회
        </Button>
      </ButtonGroup>
    </Form>
  );
}

/**
 * 상세 조건을 펼치거나 접는 버튼을 그린다. 펼치면 강조 바탕이다.
 *
 * @param props 버튼 속성
 * @param props.className 배치에 쓸 클래스
 */
function SearchDetailButton({ className }: SearchDetailButtonProps) {
  const { detailId, isDetailOpen, toggleDetail } = getSearchPanelContext(
    use(SearchPanelContext),
    "SearchDetailButton",
  );

  return (
    <Button
      icon="sliders-horizontal"
      variant={isDetailOpen ? "soft" : "line"}
      aria-expanded={isDetailOpen}
      aria-controls={detailId}
      onClick={toggleDetail}
      className={className}
    >
      상세 조건
    </Button>
  );
}

/**
 * 늘 보이는 기본 조건과 상세 조건·초기화·조회 버튼을 그린다.
 *
 * 버튼은 PC에서 첫 줄의 마지막 칸에 둔다. 모바일은 상세 조건 버튼만 기본 조건 아래에 두고, 초기화·조회는 패널이 맨 아래에 둔다.
 *
 * @param props 기본 조건 속성
 * @param props.children 조건의 줄
 */
export function SearchBasic({ children }: SearchBasicProps) {
  const { hasDetail, onReset } = getSearchPanelContext(
    use(SearchPanelContext),
    "SearchBasic",
  );

  const [firstRow, ...restRowList] = Children.toArray(children);

  // PC 버튼. 라벨 줄(20px)과 그 아래 간격(6px)만큼 내려 첫 줄 입력칸과 높이를 맞춤. 칸이 좁으면 줄을 바꿔 오른쪽에 붙임
  // 모바일에서 숨기는 클래스가 버튼 묶음의 flex와 겹치지 않게 바깥 틀에 둠
  const buttonCell = (
    <div className="hidden pt-6.5 lg:block">
      <ButtonGroup align="right">
        {/* 상세 조건이 있는 패널만 펼치는 버튼을 둠 */}
        {hasDetail && <SearchDetailButton />}

        <Button action="reset" aria-label="초기화" onClick={onReset} />
        <Button type="submit" action="search">
          조회
        </Button>
      </ButtonGroup>
    </div>
  );

  return (
    <>
      {/* 버튼은 첫 줄의 마지막 칸에만 둠 */}
      <SearchButtonCellContext value={buttonCell}>
        {firstRow}
      </SearchButtonCellContext>

      {restRowList}

      {/* 모바일의 상세 조건 버튼. 펼쳐도 자리가 바뀌지 않게 펼쳐지는 조건 바로 위에 둠 */}
      {hasDetail && <SearchDetailButton className="mb-2 w-full lg:hidden" />}
    </>
  );
}

/**
 * 상세 조건 버튼을 눌러야 보이는 조건을 그린다. 처음에는 접혀 있다.
 *
 * 접어도 그려 둔다. 패널이 상세 조건이 있는지 알아야 버튼을 두기 때문이다.
 *
 * @param props 상세 조건 속성
 * @param props.children 조건의 줄
 */
export function SearchDetail({ children }: SearchDetailProps) {
  const { detailId, isDetailOpen, setHasDetail } = getSearchPanelContext(
    use(SearchPanelContext),
    "SearchDetail",
  );

  // 그려질 때 패널에 알려 상세 조건 버튼을 두고, 빠지면 버튼도 뺌. 버튼이 늦게 나타나 깜박이지 않게 그리기 전에 알림
  useLayoutEffect(() => {
    setHasDetail(true);
    return () => setHasDetail(false);
  }, [setHasDetail]);

  return (
    <div
      id={detailId}
      hidden={!isDetailOpen}
      className="mt-1 border-t border-border pt-4 lg:mt-0"
    >
      {children}
    </div>
  );
}

/**
 * 조건 한 줄을 그린다. 조건마다 1칸(기간은 2칸)이고, `full`을 준 조건은 남은 칸을 차지한다.
 *
 * 폼 입력의 줄(`FormRow`)을 그대로 쓴다. 칸을 나누는 규칙은 폼과 같고, PC 칸 수의 기본값만 4다. (모바일 1)
 * 기본 조건의 첫 줄이면 마지막 칸에 PC 버튼을 더한다.
 *
 * @param props 줄 속성
 * @param props.children 조건
 * @param props.cols 이 줄의 PC 칸 수
 * @param props.colsMO 이 줄의 모바일 칸 수
 */
export function SearchRow({ children, cols, colsMO }: SearchRowProps) {
  const buttonCell = use(SearchButtonCellContext);

  return (
    <FormRow cols={cols} colsMO={colsMO}>
      {children}

      {/* 기본 조건의 첫 줄만 버튼 칸이 있음 */}
      {buttonCell}
    </FormRow>
  );
}
