/**
 * 가이드 컴포넌트의 예제 카드 예제가 실행하는 배지 예제를 정의한다.
 */
// @guide-start
import { Badge } from "@/components/common/Badge";
// @guide-end

/**
 * 색이 다른 배지 세 개를 그린다.
 */
export function SampleBadgeExample() {
  return (
    // @guide-start
    <div className="flex flex-wrap items-center gap-2">
      <Badge color="success">활성</Badge>
      <Badge color="gray">휴면</Badge>
      <Badge color="danger">정지</Badge>
    </div>
    // @guide-end
  );
}
