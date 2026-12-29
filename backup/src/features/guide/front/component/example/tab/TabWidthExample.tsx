/**
 * Tab 가이드의 너비(width) 예제를 정의한다.
 */
// @guide-start
import { Tab, TabGroup } from "@/components/common/Tab";
// @guide-end

/**
 * 모든 탭의 너비를 정한 묶음과, 탭 하나만 너비를 따로 준 묶음을 그린다.
 */
export function TabWidthExample() {
  return (
    // @guide-start
    <div className="flex flex-col items-start gap-3">
      <TabGroup variant="seg" width={96}>
        <Tab value="day" label="일" />
        <Tab value="week" label="주" />
        <Tab value="month" label="월" />
      </TabGroup>
      <TabGroup variant="seg" width={96}>
        <Tab value="day" label="일" />
        <Tab value="week" label="주" />
        <Tab value="custom" label="직접 입력" width="10rem" />
      </TabGroup>
    </div>
    // @guide-end
  );
}
