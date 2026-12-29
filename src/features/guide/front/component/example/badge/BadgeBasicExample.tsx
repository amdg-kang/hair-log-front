/**
 * Badge 가이드의 기본 예제를 정의한다.
 */
// @guide-start
import { Badge } from "@/components/common/Badge";
// @guide-end

/**
 * 아무 값도 주지 않은 배지와 색을 준 배지를 그린다.
 */
export function BadgeBasicExample() {
  return (
    // @guide-start
    <div className="flex items-center gap-2">
      <Badge>숨김</Badge>
      <Badge color="primary">시스템</Badge>
    </div>
    // @guide-end
  );
}
