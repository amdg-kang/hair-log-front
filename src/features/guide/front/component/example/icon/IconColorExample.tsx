/**
 * Icon 가이드의 색 예제를 정의한다.
 */
// @guide-start
import { Icon } from "@/components/common/Icon";
// @guide-end

/**
 * 감싼 글자의 색을 따라가는 아이콘을 그린다.
 */
export function IconColorExample() {
  return (
    // @guide-start
    <div className="flex flex-col gap-2 text-sm">
      <p className="flex items-center gap-1.5 text-text-muted">
        <Icon name="info" size="sm" />
        조회 결과는 최대 1,000건까지 보여줍니다.
      </p>
      <p className="flex items-center gap-1.5 text-success-ink">
        <Icon name="circle-check" size="sm" />
        저장했습니다.
      </p>
      <p className="flex items-center gap-1.5 text-danger-ink">
        <Icon name="circle-exclamation-point" size="sm" />
        필수 항목을 입력하세요.
      </p>
    </div>
    // @guide-end
  );
}
