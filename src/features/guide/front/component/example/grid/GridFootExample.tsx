/**
 * Grid 가이드의 합계 행(tfoot) 예제를 정의한다.
 */
// @guide-start
import { Grid } from "@/components/common/Grid";
// @guide-end

// @guide-start
/** 부서별 인원 */
type DeptUserCntType = {
  /** 부서 이름 */
  deptNm: string;

  /** 인원 */
  userCnt: number;
};

/** 부서별 인원 목록 */
const DEPT_USER_CNT_LIST: DeptUserCntType[] = [
  { deptNm: "운영팀", userCnt: 12 },
  { deptNm: "영업팀", userCnt: 8 },
  { deptNm: "개발팀", userCnt: 21 },
];
// @guide-end

/**
 * 부서별 인원과 아래에 합계 행이 있는 그리드를 그린다.
 */
export function GridFootExample() {
  // @guide-start
  const totalCnt = DEPT_USER_CNT_LIST.reduce(
    (sum, dept) => sum + dept.userCnt,
    0,
  );
  // @guide-end

  return (
    // @guide-start
    <Grid title="부서별 인원">
      <table>
        <thead>
          <tr>
            <th scope="col">부서</th>
            <th scope="col" className="w-32 text-right">
              인원
            </th>
          </tr>
        </thead>
        <tbody>
          {DEPT_USER_CNT_LIST.map((dept) => (
            <tr key={dept.deptNm}>
              <td>{dept.deptNm}</td>
              <td className="text-right">{dept.userCnt}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td className="font-semibold text-text">합계</td>
            <td className="text-right font-semibold text-text">{totalCnt}</td>
          </tr>
        </tfoot>
      </table>
    </Grid>
    // @guide-end
  );
}
