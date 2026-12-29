/**
 * Badge 가이드의 점(dot) 예제를 정의한다.
 */
// @guide-start
import { Badge } from "@/components/common/Badge";
// @guide-end

/**
 * 글자 앞에 점이 있는 상태 배지를 그린다.
 */
export function BadgeDotExample() {
  return (
    // @guide-start
    <div className="flex items-center gap-2">
      <Badge color="success" dot>
        활성
      </Badge>
      <Badge color="gray" dot>
        휴면
      </Badge>
      <Badge color="danger" dot>
        정지
      </Badge>
    </div>
    // @guide-end
  );
}
