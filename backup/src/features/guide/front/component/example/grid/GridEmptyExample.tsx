/**
 * Grid 가이드의 빈 목록 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Grid } from "@/components/common/Grid";
import { USER_LIST } from "@/temp/data/user";
// @guide-end

/**
 * 조회 전에는 비어 있고, 조회를 누르면 행이 채워지는 그리드를 그린다.
 */
export function GridEmptyExample() {
  // @guide-start
  const [userList, setUserList] = useState<typeof USER_LIST>([]);

  /**
   * 조회를 누르면 사용자 목록을 채운다.
   */
  function handleSearch() {
    setUserList(USER_LIST.slice(0, 3));
  }

  /**
   * 비우기를 누르면 목록을 비운다.
   */
  function handleReset() {
    setUserList([]);
  }
  // @guide-end

  return (
    // @guide-start
    <Grid
      title="사용자 목록"
      height={3}
      buttons={[
        {
          id: "reset",
          label: "비우기",
          action: "reset",
          onClick: handleReset,
        },
        {
          id: "search",
          label: "조회",
          action: "search",
          onClick: handleSearch,
        },
      ]}
    >
      <table className="min-w-300">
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
    // @guide-end
  );
}
