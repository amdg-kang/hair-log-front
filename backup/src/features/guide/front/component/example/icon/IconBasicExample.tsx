/**
 * Icon 가이드의 기본 예제를 정의한다.
 */
// @guide-start
import { Icon } from "@/components/common/Icon";
// @guide-end

/**
 * 이름만 넘긴 아이콘 여러 개를 그린다.
 */
export function IconBasicExample() {
  return (
    // @guide-start
    <div className="flex items-center gap-4">
      <Icon name="plus" />
      <Icon name="trash" />
      <Icon name="settings" />
      <Icon name="search" />
      <Icon name="circle-question-mark" />
    </div>
    // @guide-end
  );
}
