/**
 * Badge 가이드의 아이콘 배지 툴팁 예제를 정의한다.
 */
// @guide-start
import { Badge } from "@/components/common/Badge";
import { Tooltip } from "@/components/common/Tooltip";
// @guide-end

/**
 * 마우스를 올리면 이름이 뜨는 아이콘 배지를 그린다.
 */
export function BadgeTooltipExample() {
  return (
    // @guide-start
    <div className="flex items-center gap-2">
      <Tooltip content="추가" position="top">
        <Badge color="primary" icon="plus" aria-label="추가" />
      </Tooltip>
      <Tooltip content="수정" position="top">
        <Badge color="warning" icon="pencil" aria-label="수정" />
      </Tooltip>
      <Tooltip content="삭제" position="top">
        <Badge color="danger" icon="trash" aria-label="삭제" />
      </Tooltip>
    </div>
    // @guide-end
  );
}
