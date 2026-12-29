/**
 * Grid 가이드의 높이(height) 예제를 정의한다.
 */
// @guide-start
import { Grid } from "@/components/common/Grid";
import { USER_LIST } from "@/temp/data/user";
// @guide-end

/**
 * 네 행 높이로 잡고 넘치는 행은 안에서 스크롤하는 그리드를 그린다.
 */
export function GridHeightExample() {
  return (
    // @guide-start
    <Grid title="사용자 목록" height={4}>
      <table>
        <thead>
          <tr>
            <th scope="col">이름</th>
            <th scope="col">부서</th>
            <th scope="col" className="w-32 text-center">
              가입일
            </th>
          </tr>
        </thead>
        <tbody>
          {USER_LIST.map((user) => (
            <tr key={user.userNo}>
              <td>{user.userNm}</td>
              <td>{user.deptNm}</td>
              <td className="text-center">{user.regDt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Grid>
    // @guide-end
  );
}
