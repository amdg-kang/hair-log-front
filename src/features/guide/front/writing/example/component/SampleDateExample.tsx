/**
 * 가이드 컴포넌트의 함수 표·동작 표 예제가 실행하는 날짜 서식 예제를 정의한다.
 */
// @guide-start
import { formatDate } from "@/utils/dateUtil";
// @guide-end

/**
 * 날짜 하나를 기본 서식과 다른 서식으로 그린다.
 */
export function SampleDateExample() {
  return (
    // @guide-start
    <div className="flex flex-col gap-1 text-sm">
      <p>기본: {formatDate("20261208")}</p>
      <p>점: {formatDate("20261208", "yyyy.MM.dd")}</p>
    </div>
    // @guide-end
  );
}
