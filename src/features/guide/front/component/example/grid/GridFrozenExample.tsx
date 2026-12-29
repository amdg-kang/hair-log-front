/**
 * Grid 가이드의 열 고정(frozenColumn) 예제를 정의한다.
 */
// @guide-start
import { Grid } from "@/components/common/Grid";
import { USER_LIST } from "@/temp/data/user";
// @guide-end

/**
 * 가로로 넓은 표에서 이름 열을 왼쪽에 고정한 그리드를 그린다.
 */
export function GridFrozenExample() {
  return (
    // @guide-start
    <Grid title="사용자 목록" frozenColumn={1}>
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
            <th scope="col" className="w-24 text-center">
              순서
            </th>
          </tr>
        </thead>
        <tbody>
          {USER_LIST.map((user) => (
            <tr key={user.userNo}>
              <td className="font-semibold text-text">{user.userNm}</td>
              <td>{user.deptNm}</td>
              <td>{user.email}</td>
              <td className="text-center">{user.regDt}</td>
              <td className="text-center">{user.sortSeq}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Grid>
    // @guide-end
  );
}
