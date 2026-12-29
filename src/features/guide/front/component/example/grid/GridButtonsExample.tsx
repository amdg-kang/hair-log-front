/**
 * Grid 가이드의 제목 버튼(buttons) 예제를 정의한다.
 */
// @guide-start
import { Grid } from "@/components/common/Grid";
import { toast } from "@/components/common/toast/Toast";
import { USER_LIST } from "@/temp/data/user";
// @guide-end

/**
 * 제목 오른쪽에 다운로드·행 추가·행 삭제 버튼이 있는 그리드를 그린다.
 */
export function GridButtonsExample() {
  // @guide-start
  /**
   * 행 추가 버튼을 누르면 행을 추가한다고 알린다.
   */
  function handleAddRow() {
    toast("행 추가를 눌렀습니다.");
  }

  /**
   * 행 삭제 버튼을 누르면 선택한 행을 삭제한다고 알린다.
   */
  function handleDeleteRow() {
    toast("행 삭제를 눌렀습니다.");
  }

  /**
   * 다운로드 버튼을 누르면 내려받는다고 알린다.
   */
  function handleDownload() {
    toast("다운로드를 눌렀습니다.");
  }
  // @guide-end

  return (
    // @guide-start
    <Grid
      title="사용자 목록"
      buttons={[
        {
          id: "download",
          label: "다운로드",
          action: "download",
          onClick: handleDownload,
        },
        {
          id: "addRow",
          label: "행 추가",
          action: "addRow",
          onClick: handleAddRow,
        },
        {
          id: "deleteRow",
          label: "행 삭제",
          action: "deleteRow",
          onClick: handleDeleteRow,
        },
      ]}
    >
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
          {USER_LIST.slice(0, 3).map((user) => (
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
