/**
 * 가이드 컴포넌트의 GuideTable 예제를 정의한다.
 */
// @guide-start
import { GuideTable } from "@/features/guide/GuideTable";
// @guide-end

/**
 * 행의 첫 칸이 항목 이름인 설명 표를 그린다.
 */
export function GuideTableExample() {
  return (
    // @guide-start
    <GuideTable title="환경별 주소">
      <thead>
        <tr>
          <th scope="col">환경</th>
          <th scope="col">주소</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">로컬</th>
          <td>https://local.hair-log.kr</td>
        </tr>
        <tr>
          <th scope="row">개발</th>
          <td>https://dev.hair-log.kr</td>
        </tr>
      </tbody>
    </GuideTable>
    // @guide-end
  );
}
