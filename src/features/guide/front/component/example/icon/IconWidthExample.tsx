/**
 * Icon 가이드의 너비(width) 예제를 정의한다.
 */
// @guide-start
import { Icon } from "@/components/common/Icon";
// @guide-end

/**
 * 단계에 없는 크기의 아이콘을 그린다.
 */
export function IconWidthExample() {
  return (
    // @guide-start
    <div className="flex items-center gap-4">
      <Icon name="inbox" width={32} />
      <Icon name="inbox" width={48} />
      <Icon name="inbox" width="4rem" />
    </div>
    // @guide-end
  );
}
