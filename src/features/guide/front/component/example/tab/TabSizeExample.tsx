/**
 * Tab 가이드의 크기(size) 예제를 정의한다.
 */
// @guide-start
import { Tab, TabGroup } from "@/components/common/Tab";
// @guide-end

/**
 * 크기 다섯 단계의 탭 묶음을 위아래로 그린다.
 */
export function TabSizeExample() {
  return (
    // @guide-start
    <div className="flex flex-col items-start gap-3">
      <TabGroup variant="seg" size="xs">
        <Tab value="day" label="일" />
        <Tab value="week" label="주" />
        <Tab value="month" label="월" />
      </TabGroup>
      <TabGroup variant="seg" size="sm">
        <Tab value="day" label="일" />
        <Tab value="week" label="주" />
        <Tab value="month" label="월" />
      </TabGroup>
      <TabGroup variant="seg">
        <Tab value="day" label="일" />
        <Tab value="week" label="주" />
        <Tab value="month" label="월" />
      </TabGroup>
      <TabGroup variant="seg" size="lg">
        <Tab value="day" label="일" />
        <Tab value="week" label="주" />
        <Tab value="month" label="월" />
      </TabGroup>
      <TabGroup variant="seg" size="xl">
        <Tab value="day" label="일" />
        <Tab value="week" label="주" />
        <Tab value="month" label="월" />
      </TabGroup>
    </div>
    // @guide-end
  );
}
