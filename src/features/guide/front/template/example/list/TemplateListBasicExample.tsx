/**
 * 목록 화면 템플릿의 기본 예제(기본·상세 조회 조건 + 그리드 + 페이징)를 정의한다.
 */
// @guide-start
import { useRef, useState } from "react";
import { Grid } from "@/components/common/Grid";
import {
  SearchBasic,
  SearchDetail,
  SearchPanel,
  SearchRow,
} from "@/components/common/SearchPanel";
import {
  DateRangePicker,
  Input,
  Select,
  validateForm,
} from "@/components/common/form/Form";
import type {
  DateRangeValueType,
  FormErrorType,
  FormHandleType,
  OptionType,
} from "@/components/common/form/Form";
import type { PagingType } from "@/components/common/paging/Paging";
import { toast } from "@/components/common/toast/Toast";
import { Page } from "@/components/layout/Page";
import { getMockUserList } from "@/temp/data/user";

/** 사용자 목록의 조회 조건 */
type UserFilterType = {
  /** 이름 */
  userNm: string;

  /** 가입일 기간 */
  regDt: DateRangeValueType;

  /** 부서 이름. 비면 전체 */
  deptNm: string;

  /** 상태 코드. 비면 전체 */
  statusCd: string;

  /** 이메일 */
  email: string;
};

/** 조회 조건의 처음 값 */
const INITIAL_USER_FILTER: UserFilterType = {
  userNm: "",
  regDt: { start: "", end: "" },
  deptNm: "",
  statusCd: "",
  email: "",
};

/** 부서 선택지 */
const DEPT_OPTION_LIST: OptionType[] = [
  { value: "운영팀", label: "운영팀" },
  { value: "영업팀", label: "영업팀" },
  { value: "개발팀", label: "개발팀" },
  { value: "고객지원팀", label: "고객지원팀" },
];

/** 상태 선택지 */
const STATUS_OPTION_LIST: OptionType[] = [
  { value: "ACTIVE", label: "활성" },
  { value: "DORMANT", label: "휴면" },
];
// @guide-end

/**
 * 기본·상세 조회 조건, 페이징이 붙은 그리드, 등록 버튼을 갖춘 목록 화면을 그린다.
 */
export function TemplateListBasicExample() {
  // @guide-start
  const searchRef = useRef<FormHandleType>(null);
  const [filter, setFilter] = useState<UserFilterType>(INITIAL_USER_FILTER);
  const [filterError, setFilterError] = useState<FormErrorType>({});

  // 마지막으로 조회한 조건. 페이지를 옮길 때는 입력 중인 조건이 아니라 이 조건으로 받음
  const [searchedFilter, setSearchedFilter] =
    useState<UserFilterType>(INITIAL_USER_FILTER);

  // 첫 페이지를 받아 둠
  const [userList, setUserList] = useState(() => getMockUserList({}).data);
  const [paging, setPaging] = useState(() => getMockUserList({}).paging);

  /**
   * 조건 값이 바뀌면 값을 넣고, 고친 칸의 오류를 지운다. 조회는 하지 않는다.
   *
   * @param name 바뀐 입력의 `name`
   * @param value 바뀐 값
   */
  function handleChangeFilter(name: string, value: unknown) {
    setFilter({ ...filter, [name]: value });
    setFilterError({ ...filterError, [name]: "" });
  }

  /**
   * 조회 버튼이나 Enter를 누르면 조건을 검사하고, 지금 조건으로 1페이지부터 다시 받는다.
   */
  function handleSearch() {
    const error = validateForm(searchRef);
    setFilterError(error);

    // 오류가 하나라도 있으면 조회하지 않음
    if (Object.values(error).some(Boolean)) return;

    // 조건이 바뀌었으므로 1페이지부터 받음
    const { data: newUserList, paging: newPaging } = getMockUserList(
      { ...paging, pageNo: 1 },
      filter,
    );

    setUserList(newUserList);
    setPaging(newPaging);
    setSearchedFilter(filter);
  }

  /**
   * 초기화 버튼을 누르면 조건만 처음 값으로 되돌린다. 조회는 하지 않는다.
   */
  function handleReset() {
    setFilter(INITIAL_USER_FILTER);
    setFilterError({});
  }

  /**
   * 페이지나 크기를 바꾸면 마지막으로 조회한 조건으로 그 페이지를 받는다. 모바일 더보기면 뒤에 이어 붙인다.
   *
   * @param nextPaging 바뀐 페이징 정보
   * @param append 받은 목록을 이어 붙일지 여부
   */
  function handleChangePage(nextPaging: PagingType, append: boolean) {
    const { data: newUserList, paging: newPaging } = getMockUserList(
      nextPaging,
      searchedFilter,
    );

    setUserList(append ? [...userList, ...newUserList] : newUserList);
    setPaging(newPaging);
  }

  /**
   * 등록을 누르면 등록 화면으로 간다.
   */
  function handleAdd() {
    toast("등록 화면으로 이동합니다.");
  }
  // @guide-end

  return (
    // @guide-start
    <Page
      buttons={[
        { id: "add", label: "등록", action: "add", onClick: handleAdd },
      ]}
    >
      <SearchPanel
        ref={searchRef}
        onChange={handleChangeFilter}
        onSearch={handleSearch}
        onReset={handleReset}
      >
        {/* 기본 조건: 늘 보임. 기간은 full로 남은 칸을 채움 */}
        <SearchBasic>
          <SearchRow>
            <Input
              name="userNm"
              label="이름"
              value={filter.userNm}
              error={filterError.userNm}
            />
            <DateRangePicker
              name="regDt"
              label="가입일"
              maxDays={365}
              full
              value={filter.regDt}
              error={filterError.regDt}
            />
          </SearchRow>
        </SearchBasic>

        {/* 상세 조건: 상세 조건 버튼으로 펼침 */}
        <SearchDetail>
          <SearchRow>
            <Select
              name="deptNm"
              label="부서"
              placeholder="전체"
              options={DEPT_OPTION_LIST}
              value={filter.deptNm}
              error={filterError.deptNm}
            />
            <Select
              name="statusCd"
              label="상태"
              placeholder="전체"
              options={STATUS_OPTION_LIST}
              value={filter.statusCd}
              error={filterError.statusCd}
            />
            <Input
              name="email"
              label="이메일"
              value={filter.email}
              error={filterError.email}
            />
          </SearchRow>
        </SearchDetail>
      </SearchPanel>

      <Grid title="사용자 목록" paging={paging} onChangePage={handleChangePage}>
        <table className="min-w-160">
          <thead>
            <tr>
              <th scope="col" className="w-32">
                이름
              </th>
              <th scope="col" className="w-32">
                부서
              </th>
              <th scope="col">이메일</th>
              <th scope="col" className="w-32 text-center">
                가입일
              </th>
            </tr>
          </thead>
          <tbody>
            {userList.map((user) => (
              <tr key={user.userNo}>
                <td>{user.userNm}</td>
                <td>{user.deptNm}</td>
                <td>{user.email}</td>
                <td className="text-center">{user.regDt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Grid>
    </Page>
    // @guide-end
  );
}
