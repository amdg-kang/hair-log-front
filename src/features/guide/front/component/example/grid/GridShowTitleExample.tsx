/**
 * Grid 가이드의 제목 숨기기(showTitle) 예제를 정의한다.
 */
// @guide-start
import { Grid } from "@/components/common/Grid";
import { USER_LIST } from "@/temp/data/user";
// @guide-end

/**
 * 제목 줄 없이 표만 보이는 그리드를 그린다.
 */
export function GridShowTitleExample() {
  return (
    // @guide-start
    <Grid title="사용자 목록" showTitle={false}>
      <table>
        <thead>
          <tr>
            <th scope="col">이름</th>
            <th scope="col">부서</th>
          </tr>
        </thead>
        <tbody>
          {USER_LIST.slice(0, 3).map((user) => (
            <tr key={user.userNo}>
              <td>{user.userNm}</td>
              <td>{user.deptNm}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Grid>
    // @guide-end
  );
}
