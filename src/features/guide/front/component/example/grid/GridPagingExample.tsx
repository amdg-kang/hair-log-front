/**
 * Grid 가이드의 페이징(paging) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Grid } from "@/components/common/Grid";
import type { PagingType } from "@/components/common/paging/Paging";
import { getMockUserList } from "@/temp/data/user";
// @guide-end

/**
 * 아래에 페이징이 붙은 그리드를 그린다. 목록 조회 API 대신 목업 함수로 한 페이지씩 받는다.
 */
export function GridPagingExample() {
  // @guide-start
  // 첫 페이지를 받아 둠
  const [userList, setUserList] = useState(() => getMockUserList({}).data);
  const [paging, setPaging] = useState(() => getMockUserList({}).paging);

  /**
   * 페이지나 크기를 바꾸면 그 페이지를 다시 받는다. 모바일 더보기면 받은 목록 뒤에 이어 붙인다.
   *
   * @param nextPaging 바뀐 페이징 정보
   * @param append 받은 목록을 이어 붙일지 여부
   */
  function handleChangePage(nextPaging: PagingType, append: boolean) {
    const { data: newUserList, paging: newPaging } =
      getMockUserList(nextPaging);

    setUserList(append ? [...userList, ...newUserList] : newUserList);
    setPaging(newPaging);
  }
  // @guide-end

  return (
    // @guide-start
    <Grid title="전체 사용자" paging={paging} onChangePage={handleChangePage}>
      <table>
        <thead>
          <tr>
            <th scope="col">이름</th>
            <th scope="col">부서</th>
            <th scope="col">이메일</th>
          </tr>
        </thead>
        <tbody>
          {userList.map((user) => (
            <tr key={user.userNo}>
              <td>{user.userNm}</td>
              <td>{user.deptNm}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Grid>
    // @guide-end
  );
}
