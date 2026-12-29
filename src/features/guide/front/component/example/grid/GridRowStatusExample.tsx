/**
 * Grid 가이드의 행 상태 정하기(getGridRowStatus) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Grid, getGridRowStatus } from "@/components/common/Grid";
import { USER_LIST } from "@/temp/data/user";
// @guide-end

// @guide-start
/** 처음 조회한 사용자 목록. 행 상태를 정할 때 원본으로 씀 */
const INITIAL_USER_LIST = USER_LIST.slice(0, 4);
// @guide-end

/**
 * 추가·수정·삭제한 행에 상태 아이콘이 붙는 그리드를 그린다.
 */
export function GridRowStatusExample() {
  // @guide-start
  const [userList, setUserList] = useState(INITIAL_USER_LIST);

  // 삭제를 누른 사용자 번호. 저장하기 전까지는 행을 남겨 두고 삭제 예정으로 표시
  const [deleteUserNoList, setDeleteUserNoList] = useState<number[]>([]);

  /**
   * 추가를 누르면 빈 사용자 한 줄을 목록 끝에 붙인다.
   */
  function handleAdd() {
    const userNo = Math.max(...userList.map((user) => user.userNo)) + 1;
    const newUser = {
      ...userList[0],
      userNo,
      userNm: `새 사용자 ${userNo}`,
      deptNm: "-",
    };

    setUserList([...userList, newUser]);
  }

  /**
   * 수정을 누르면 부서를 바꾸고, 다시 누르면 처음 부서로 되돌린다.
   *
   * @param userNo 누른 사용자의 번호
   */
  function handleUpdate(userNo: number) {
    const initialUser = INITIAL_USER_LIST.find(
      (user) => user.userNo === userNo,
    );

    setUserList(
      userList.map((user) => {
        // 누른 행만 바꿈
        if (user.userNo !== userNo) return user;

        // 이미 바꾼 부서면 처음 부서로 되돌림. 새로 추가한 행은 처음 부서가 없음
        const isChanged = user.deptNm === "기획팀";
        const deptNm = isChanged ? (initialUser?.deptNm ?? "-") : "기획팀";

        return { ...user, deptNm };
      }),
    );
  }

  /**
   * 삭제를 누르면 삭제 예정으로 표시하고, 다시 누르면 되돌린다.
   *
   * @param userNo 누른 사용자의 번호
   */
  function handleDelete(userNo: number) {
    // 이미 삭제 예정이면 되돌림
    if (deleteUserNoList.includes(userNo)) {
      setDeleteUserNoList(deleteUserNoList.filter((no) => no !== userNo));
      return;
    }

    setDeleteUserNoList([...deleteUserNoList, userNo]);
  }
  // @guide-end

  return (
    // @guide-start
    <Grid
      title="사용자 목록"
      status
      buttons={[
        {
          id: "add",
          label: "추가",
          action: "addRow",
          onClick: handleAdd,
        },
      ]}
    >
      <table>
        <thead>
          <tr>
            <th scope="col">이름</th>
            <th scope="col">부서</th>
            <th scope="col" className="w-24 text-center">
              관리
            </th>
          </tr>
        </thead>
        <tbody>
          {userList.map((user) => {
            const initialUser = INITIAL_USER_LIST.find(
              (item) => item.userNo === user.userNo,
            );
            const isDeleting = deleteUserNoList.includes(user.userNo);

            return (
              <tr
                key={user.userNo}
                data-row-status={getGridRowStatus({
                  original: initialUser,
                  values: user,
                  action: isDeleting ? "pendingDelete" : undefined,
                })}
              >
                <td>{user.userNm}</td>
                <td>{user.deptNm}</td>
                <td className="text-center">
                  <Button
                    variant="ghost"
                    size="xs"
                    action="update"
                    icon="pencil"
                    aria-label="수정"
                    onClick={() => handleUpdate(user.userNo)}
                  />
                  <Button
                    variant="ghost"
                    size="xs"
                    action={isDeleting ? "restore" : "delete"}
                    icon={isDeleting ? "rotate-ccw" : "trash"}
                    aria-label={isDeleting ? "삭제 취소" : "삭제"}
                    onClick={() => handleDelete(user.userNo)}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Grid>
    // @guide-end
  );
}
