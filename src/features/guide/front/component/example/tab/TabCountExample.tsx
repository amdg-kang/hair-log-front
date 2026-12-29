/**
 * Tab 가이드의 건수(count) 예제를 정의한다.
 */
// @guide-start
import { Tab, TabGroup } from "@/components/common/Tab";
// @guide-end

/**
 * 이름 옆에 건수를 붙인 상태 필터 탭을 그린다.
 */
export function TabCountExample() {
  return (
    // @guide-start
    <TabGroup variant="chip">
      <Tab value="all" label="전체" count={12480} />
      <Tab value="active" label="활성" count={9734} />
      <Tab value="dormant" label="휴면" count={2516} />
      <Tab value="banned" label="정지" count={230} />
    </TabGroup>
    // @guide-end
  );
}
