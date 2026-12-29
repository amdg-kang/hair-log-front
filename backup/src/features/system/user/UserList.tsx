/**
 * 사용자 목록 화면(`/system/user/list`)을 정의한다.
 *
 * 지금은 조회 API가 없어 목업 데이터(`src/temp/data/user.ts`)를 그리드로 보여준다.
 * 이름을 누르면 번호를 넘겨 상세 화면으로 간다.
 */
import { useState } from "react";
import { useNavigate } from "react-router";
import { Badge } from "@/components/common/Badge";
import type { BadgeColorType } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Grid, getGridRowStatus } from "@/components/common/Grid";
import type { PagingType } from "@/components/common/paging/Paging";
import { PageHeader } from "@/components/layout/PageHeader";
import type {
  UserDetailStateType,
  UserStatusCdType,
  UserType,
} from "@/features/system/user/userType";
import { getMockUserList, USER_LIST } from "@/temp/data/user";

/** 사용자 상태 하나를 보여줄 방법 */
type UserStatusInfoType = {
  /** 상태 이름 */
  label: string;

  /** 배지 색 */
  color: BadgeColorType;
};

/** 상태 코드별 이름과 배지 색 */
const USER_STATUS: Record<UserStatusCdType, UserStatusInfoType> = {
  ACTIVE: { label: "활성", color: "success" },
  DORMANT: { label: "휴면", color: "gray" },
  BANNED: { label: "정지", color: "danger" },
};

/**
 * 순서를 바꾼 목록의 표시 순서를 1부터 다시 매긴다.
 *
 * @param userList 순서를 바꾼 사용자 목록
 * @returns 표시 순서를 다시 매긴 새 목록
 */
function updateUserSortSeq(userList: UserType[]) {
  return userList.map((user, i) => ({ ...user, sortSeq: i + 1 }));
}

/**
 * 사용자 목록 화면을 그린다.
 */
export default function UserList() {
  const navigate = useNavigate();
  const [userList, setUserList] = useState(USER_LIST);
  const [recentUserList, setRecentUserList] = useState(USER_LIST.slice(0, 4));

  // 삭제를 누른 사용자 번호. 저장하기 전까지는 행을 남겨 두고 삭제 예정으로 표시
  const [deleteUserNoList, setDeleteUserNoList] = useState<number[]>([]);

  // 페이징 예시. 첫 페이지를 받아 둠
  const [pageUserList, setPageUserList] = useState(
    () => getMockUserList({}).data,
  );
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

    setPageUserList(append ? [...pageUserList, ...newUserList] : newUserList);
    setPaging(newPaging);
  }

  /**
   * 사용자 이름을 누르면 번호를 넘겨 상세 화면으로 간다.
   *
   * @param userNo 누른 사용자의 번호
   */
  function handleClickUser(userNo: number) {
    const state: UserDetailStateType = { userNo };

    // 번호는 URL에 넣지 않고 state로 넘김
    navigate("/system/user/detail", { state });
  }

  /**
   * 행을 끌어 놓으면 바뀐 순서로 표시 순서를 다시 매겨 넣는다.
   *
   * @param sortedList 순서가 바뀐 사용자 목록
   */
  function handleChangeSort(sortedList: UserType[]) {
    setUserList(updateUserSortSeq(sortedList));
  }

  /**
   * 추가를 누르면 빈 사용자 한 줄을 목록 끝에 붙인다.
   */
  function handleAdd() {
    const userNo = Math.max(...userList.map((user) => user.userNo)) + 1;
    const newUser: UserType = {
      userNo,
      userNm: `새 사용자 ${userNo}`,
      deptNm: "-",
      email: "-",
      statusCd: "ACTIVE",
      regDt: "-",
      sortSeq: userList.length + 1,
    };

    setUserList([...userList, newUser]);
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

  return (
    <section className="flex flex-col gap-5">
      <PageHeader>
        <Button action="add">등록</Button>
      </PageHeader>

      {/* 표: 상태 열, 순서 바꾸기, 5행 높이, 손잡이·상태·이름 열 고정 */}
      <Grid
        title="사용자 목록"
        status
        sortable
        rowList={userList}
        onChangeSort={handleChangeSort}
        height={5}
        frozenColumn={3}
        buttons={[
          {
            id: "add",
            label: "추가",
            action: "addRow",
            onClick: handleAdd,
          },
        ]}
      >
        <table className="min-w-240">
          <thead>
            <tr>
              <th scope="col" className="w-32">
                이름
              </th>
              <th scope="col" className="w-32">
                부서
              </th>
              <th scope="col">이메일</th>
              <th scope="col" className="w-24 text-center">
                상태
              </th>
              <th scope="col" className="w-32 text-center">
                가입일
              </th>
              <th scope="col" className="w-20 text-center">
                순서
              </th>
              <th scope="col" className="w-20 text-center">
                관리
              </th>
            </tr>
          </thead>
          <tbody>
            {userList.map((user) => {
              const initialUser = USER_LIST.find(
                (item) => item.userNo === user.userNo,
              );
              const isDeleting = deleteUserNoList.includes(user.userNo);
              const status = USER_STATUS[user.statusCd];

              return (
                <tr
                  key={user.userNo}
                  data-row-status={getGridRowStatus({
                    original: initialUser,
                    values: user,
                    action: isDeleting ? "pendingDelete" : undefined,
                  })}
                  // 저장하지 않은 새 줄은 순서를 바꿀 수 없음
                  data-sort-disabled={!initialUser || undefined}
                >
                  <td>
                    <button
                      type="button"
                      className="max-w-full truncate font-semibold text-text hover:underline"
                      onClick={() => handleClickUser(user.userNo)}
                    >
                      {user.userNm}
                    </button>
                  </td>
                  <td>{user.deptNm}</td>
                  <td>{user.email}</td>
                  <td className="text-center">
                    <Badge color={status.color} dot>
                      {status.label}
                    </Badge>
                  </td>
                  <td className="text-center">{user.regDt}</td>
                  <td className="text-center">{user.sortSeq}</td>
                  <td className="text-center">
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

      {/* 목록: ul로 그린 그리드도 순서를 바꿀 수 있음. li에는 겉모양만, 안쪽 배치는 안의 div에 줌 */}
      <Grid
        title="최근 가입"
        sortable
        rowList={recentUserList}
        onChangeSort={setRecentUserList}
      >
        <ul>
          {recentUserList.map((user) => (
            <li
              key={user.userNo}
              className="border-t border-border px-4.5 py-3"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="truncate font-semibold text-text">
                  {user.userNm}
                </span>
                <span className="shrink-0 text-sm text-text-subtle">
                  {user.regDt}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </Grid>

      {/* 페이징: 한 페이지만큼 높이를 잡고, 모바일은 더보기로 이어 붙임 */}
      <Grid title="전체 사용자" paging={paging} onChangePage={handleChangePage}>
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
              <th scope="col" className="w-24 text-center">
                상태
              </th>
            </tr>
          </thead>
          <tbody>
            {pageUserList.map((user) => {
              const status = USER_STATUS[user.statusCd];

              return (
                <tr key={user.userNo}>
                  <td>{user.userNm}</td>
                  <td>{user.deptNm}</td>
                  <td>{user.email}</td>
                  <td className="text-center">
                    <Badge color={status.color} dot>
                      {status.label}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Grid>
    </section>
  );
}
