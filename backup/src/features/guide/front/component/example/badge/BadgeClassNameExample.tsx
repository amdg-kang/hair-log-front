/**
 * Badge 가이드의 배치(className) 예제를 정의한다.
 */
// @guide-start
import { Badge } from "@/components/common/Badge";
// @guide-end

/**
 * 이름 오른쪽 끝에 붙인 상태 배지를 그린다.
 */
export function BadgeClassNameExample() {
  return (
    // @guide-start
    <div className="flex w-64 items-center rounded-lg border border-border px-4 py-3 text-sm text-text">
      홍길동
      <Badge color="success" dot className="ml-auto">
        활성
      </Badge>
    </div>
    // @guide-end
  );
}
