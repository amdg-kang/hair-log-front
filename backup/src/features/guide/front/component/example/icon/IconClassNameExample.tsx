/**
 * Icon 가이드의 배치(className) 예제를 정의한다.
 */
// @guide-start
import { Icon } from "@/components/common/Icon";
// @guide-end

/**
 * 여러 줄 안내 문구의 첫 줄에 맞춘 아이콘을 그린다.
 */
export function IconClassNameExample() {
  return (
    // @guide-start
    <p className="flex max-w-sm gap-1.5 text-sm leading-relaxed text-text-muted">
      <Icon name="info" size="sm" className="mt-1 shrink-0" />
      조회 결과는 최대 1,000건까지 보여줍니다. 더 많이 보려면 조회 조건을 좁혀
      다시 조회하세요.
    </p>
    // @guide-end
  );
}
