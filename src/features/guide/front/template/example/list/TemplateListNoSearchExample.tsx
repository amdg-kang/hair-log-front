/**
 * 목록 화면 템플릿에서 조회 조건을 뺀 예제(그리드 + 페이징)를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Grid } from "@/components/common/Grid";
import type { PagingType } from "@/components/common/paging/Paging";
import { toast } from "@/components/common/toast/Toast";
import { Page } from "@/components/layout/Page";
import { getMockUserList } from "@/temp/data/user";
// @guide-end

/**
 * 조회 조건 없이 페이징이 붙은 그리드와 등록 버튼만 둔 목록 화면을 그린다.
 */
export function TemplateListNoSearchExample() {
  // @guide-start
  // 첫 페이지를 받아 둠
  const [userList, setUserList] = useState(() => getMockUserList({}).data);
  const [paging, setPaging] = useState(() => getMockUserList({}).paging);

  /**
   * 페이지나 크기를 바꾸면 그 페이지를 받는다. 모바일 더보기면 뒤에 이어 붙인다.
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
