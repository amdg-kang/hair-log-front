/**
 * Grid 가이드의 열 너비 조절 예제를 정의한다.
 */
// @guide-start
import { Grid } from "@/components/common/Grid";
import { USER_LIST } from "@/temp/data/user";
// @guide-end

/**
 * 열 제목의 오른쪽 끝을 끌어 열 너비를 바꿀 수 있는 그리드를 그린다.
 */
export function GridResizeExample() {
  return (
    // @guide-start
    <Grid title="사용자 목록">
      <table>
        <thead>
          <tr>
            <th scope="col" className="w-28">
              이름
            </th>
            <th scope="col">이메일</th>
            <th scope="col" className="w-32 text-center">
              가입일
            </th>
          </tr>
        </thead>
        <tbody>
          {USER_LIST.slice(0, 4).map((user) => (
            <tr key={user.userNo}>
              <td>{user.userNm}</td>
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
