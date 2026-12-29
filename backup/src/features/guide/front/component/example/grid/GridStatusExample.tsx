/**
 * Grid 가이드의 행 상태 열(status) 예제를 정의한다.
 */
// @guide-start
import { Grid } from "@/components/common/Grid";
import type { GridRowStatusType } from "@/components/common/Grid";
// @guide-end

// @guide-start
/** 행 상태 하나의 설명 */
type RowStatusGuideType = {
  /** 행 상태 */
  rowStatus: GridRowStatusType;

  /** 언제 쓰는지 */
  description: string;
};

/** 행 상태 여섯 가지 */
const ROW_STATUS_LIST: RowStatusGuideType[] = [
  { rowStatus: "added", description: "화면에서 새로 추가한 행" },
  { rowStatus: "modified", description: "조회한 뒤 값을 고친 행" },
  { rowStatus: "pendingDelete", description: "삭제를 눌러 저장을 기다리는 행" },
  { rowStatus: "deleted", description: "저장까지 끝난 삭제 행" },
  {
    rowStatus: "pendingRestore",
    description: "복원을 눌러 저장을 기다리는 행",
  },
  { rowStatus: "error", description: "저장하다 오류가 난 행" },
];
// @guide-end

/**
 * 행 상태 여섯 가지를 상태 열과 함께 그린다.
 */
export function GridStatusExample() {
  return (
    // @guide-start
    <Grid title="행 상태" status>
      <table>
        <thead>
          <tr>
            <th scope="col" className="w-40">
              값
            </th>
            <th scope="col">언제</th>
          </tr>
        </thead>
        <tbody>
          {ROW_STATUS_LIST.map((item) => (
            <tr key={item.rowStatus} data-row-status={item.rowStatus}>
              <td>{item.rowStatus}</td>
              <td>{item.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Grid>
    // @guide-end
  );
}
