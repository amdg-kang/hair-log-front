/**
 * 가이드 컴포넌트의 함수 표 예제가 실행하는 조사 예제를 정의한다.
 */
// @guide-start
import { getJosa } from "@/utils/stringUtil";
// @guide-end

/**
 * 말 뒤에 알맞은 조사를 붙여 그린다.
 */
export function SampleJosaExample() {
  return (
    // @guide-start
    <p className="text-sm">
      사과{getJosa("사과", "을")} 먹습니다. 수박{getJosa("수박", "을")}
      먹습니다.
    </p>
    // @guide-end
  );
}
