/**
 * Grid 가이드의 행 순서 바꾸기(sortable) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Grid } from "@/components/common/Grid";
import { USER_LIST } from "@/temp/data/user";
// @guide-end

/**
 * 행을 끌어 순서를 바꾸는 그리드를 그린다.
 */
export function GridSortableExample() {
  // @guide-start
  const [userList, setUserList] = useState(USER_LIST.slice(0, 5));

  /**
   * 행을 끌어 놓으면 바뀐 순서로 표시 순서를 1부터 다시 매겨 넣는다.
   *
   * @param sortedList 순서가 바뀐 사용자 목록
   */
  function handleChangeSort(sortedList: typeof userList) {
    setUserList(sortedList.map((user, i) => ({ ...user, sortSeq: i + 1 })));
  }
  // @guide-end

  return (
    // @guide-start
    <Grid
      title="사용자 순서"
      sortable
      rowList={userList}
      onChangeSort={handleChangeSort}
    >
      <table>
        <thead>
          <tr>
            <th scope="col">이름</th>
            <th scope="col">부서</th>
            <th scope="col" className="w-20 text-center">
              순서
            </th>
          </tr>
        </thead>
        <tbody>
          {userList.map((user) => (
            <tr
              key={user.userNo}
              // 정지된 사용자는 순서를 바꾸지 않음
              data-sort-disabled={user.statusCd === "BANNED" || undefined}
            >
              <td>{user.userNm}</td>
              <td>{user.deptNm}</td>
              <td className="text-center">{user.sortSeq}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Grid>
    // @guide-end
  );
}
