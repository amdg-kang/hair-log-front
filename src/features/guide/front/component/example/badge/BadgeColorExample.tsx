/**
 * Badge 가이드의 색(color) 예제를 정의한다.
 */
// @guide-start
import { Badge } from "@/components/common/Badge";
// @guide-end

/**
 * 색 일곱 가지의 배지를 나란히 그린다.
 */
export function BadgeColorExample() {
  return (
    // @guide-start
    <div className="flex flex-wrap items-center gap-2">
      <Badge color="primary">primary</Badge>
      <Badge color="success">success</Badge>
      <Badge color="warning">warning</Badge>
      <Badge color="danger">danger</Badge>
      <Badge color="gray">gray</Badge>
      <Badge color="violet">violet</Badge>
      <Badge color="sky">sky</Badge>
    </div>
    // @guide-end
  );
}
