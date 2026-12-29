/**
 * Badge 가이드의 아이콘(icon) 예제를 정의한다.
 */
// @guide-start
import { Badge } from "@/components/common/Badge";
// @guide-end

/**
 * 글자 앞에 아이콘이 있는 배지와 아이콘만 있는 배지를 그린다.
 */
export function BadgeIconExample() {
  return (
    // @guide-start
    <div className="flex items-center gap-2">
      <Badge color="violet" icon="crown">
        VIP
      </Badge>
      <Badge color="sky" icon="paperclip">
        첨부 3
      </Badge>
      <Badge color="primary" icon="plus" aria-label="추가" />
      <Badge color="warning" icon="pencil" aria-label="수정" />
    </div>
    // @guide-end
  );
}
