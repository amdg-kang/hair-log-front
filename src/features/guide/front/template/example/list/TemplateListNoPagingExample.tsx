/**
 * 목록 화면 템플릿에서 페이징을 뺀 예제(조회 조건 + 그리드)를 정의한다.
 */
// @guide-start
import { useRef, useState } from "react";
import { Grid } from "@/components/common/Grid";
import {
  SearchBasic,
  SearchPanel,
  SearchRow,
} from "@/components/common/SearchPanel";
import { Input, Select, validateForm } from "@/components/common/form/Form";
import type {
  FormErrorType,
  FormHandleType,
  OptionType,
} from "@/components/common/form/Form";
import { Page } from "@/components/layout/Page";
import { getMockUserList } from "@/temp/data/user";

/** 사용자 목록의 조회 조건 */
type UserFilterType = {
  /** 이름 */
  userNm: string;

  /** 부서 이름 */
  deptNm: string;
};

/** 조회 조건의 처음 값 */
const INITIAL_USER_FILTER: UserFilterType = {
  userNm: "",
  deptNm: "",
};

/** 부서 선택지 */
const DEPT_OPTION_LIST: OptionType[] = [
  { value: "운영팀", label: "운영팀" },
  { value: "영업팀", label: "영업팀" },
  { value: "개발팀", label: "개발팀" },
  { value: "고객지원팀", label: "고객지원팀" },
];

/**
 * 페이징 없는 목록 조회 API 대신, 목업에서 조건에 맞는 사용자를 앞에서부터 20명만 받는다.
 *
 * @param filter 조회 조건
 * @returns 조건에 맞는 사용자 목록
 */
function getUserList(filter: UserFilterType) {
  return getMockUserList({ pageSize: 20 }, filter).data;
}
// @guide-end

/**
 * 조회 조건과 페이징 없는 그리드를 둔 목록 화면을 그린다.
 */
export function TemplateListNoPagingExample() {
  // @guide-start
  const searchRef = useRef<FormHandleType>(null);
  const [filter, setFilter] = useState<UserFilterType>(INITIAL_USER_FILTER);
  const [filterError, setFilterError] = useState<FormErrorType>({});

  // 처음 목록을 받아 둠
  const [userList, setUserList] = useState(() =>
    getUserList(INITIAL_USER_FILTER),
  );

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
   * 조회 버튼이나 Enter를 누르면 조건을 검사하고, 지금 조건으로 목록을 다시 받는다.
   */
  function handleSearch() {
    const error = validateForm(searchRef);
    setFilterError(error);

    // 오류가 하나라도 있으면 조회하지 않음
    if (Object.values(error).some(Boolean)) return;

    setUserList(getUserList(filter));
  }

  /**
   * 초기화 버튼을 누르면 조건만 처음 값으로 되돌린다. 조회는 하지 않는다.
   */
  function handleReset() {
    setFilter(INITIAL_USER_FILTER);
    setFilterError({});
  }
  // @guide-end

  return (
    // @guide-start
    <Page>
      <SearchPanel
        ref={searchRef}
        onChange={handleChangeFilter}
        onSearch={handleSearch}
        onReset={handleReset}
      >
        <SearchBasic>
          <SearchRow>
            <Input
              name="userNm"
              label="이름"
              value={filter.userNm}
              error={filterError.userNm}
            />
            <Select
              name="deptNm"
              label="부서"
              placeholder="전체"
              options={DEPT_OPTION_LIST}
              value={filter.deptNm}
              error={filterError.deptNm}
            />
          </SearchRow>
        </SearchBasic>
      </SearchPanel>

      <Grid title="사용자 목록" height={10}>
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
