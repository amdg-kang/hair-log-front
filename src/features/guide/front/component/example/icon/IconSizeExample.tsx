/**
 * Icon 가이드의 크기(size) 예제를 정의한다.
 */
// @guide-start
import { Icon } from "@/components/common/Icon";
// @guide-end

/**
 * 크기 다섯 단계의 아이콘을 나란히 그린다.
 */
export function IconSizeExample() {
  return (
    // @guide-start
    <div className="flex items-center gap-4">
      <Icon name="star" size="xs" />
      <Icon name="star" size="sm" />
      <Icon name="star" size="md" />
      <Icon name="star" size="lg" />
      <Icon name="star" size="xl" />
    </div>
    // @guide-end
  );
}
