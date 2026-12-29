/**
 * Icon 가이드의 선 굵기(strokeWidth) 예제를 정의한다.
 */
// @guide-start
import { Icon } from "@/components/common/Icon";
// @guide-end

/**
 * 선 굵기가 다른 아이콘을 나란히 그린다.
 */
export function IconStrokeExample() {
  return (
    // @guide-start
    <div className="flex items-center gap-4">
      <Icon name="bell" size="xl" strokeWidth={1} />
      <Icon name="bell" size="xl" strokeWidth={1.5} />
      <Icon name="bell" size="xl" />
      <Icon name="bell" size="xl" strokeWidth={3} />
    </div>
    // @guide-end
  );
}
