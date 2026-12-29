/**
 * 목록 화면 템플릿에서 조회 조건과 페이징을 모두 뺀 예제(그리드만)를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Grid } from "@/components/common/Grid";
import { Page } from "@/components/layout/Page";
import { USER_LIST } from "@/temp/data/user";
// @guide-end

/**
 * 그리드 하나만 둔 목록 화면을 그린다. 건수가 적어 한 번에 모두 받는 목록에 쓴다.
 */
export function TemplateListGridOnlyExample() {
  // @guide-start
  // 목록 조회 API 대신 목업 목록을 받아 둠
  const [userList] = useState(USER_LIST);
  // @guide-end

  return (
    // @guide-start
    <Page>
      <Grid title="사용자 목록">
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
