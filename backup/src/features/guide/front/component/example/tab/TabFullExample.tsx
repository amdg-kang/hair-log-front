/**
 * Tab 가이드의 꽉 채우기(full) 예제를 정의한다.
 */
// @guide-start
import { Tab, TabGroup } from "@/components/common/Tab";
// @guide-end

/**
 * 묶음의 너비를 같은 비율로 나눠 쓰는 탭 묶음 두 개를 그린다.
 */
export function TabFullExample() {
  return (
    // @guide-start
    <div className="flex flex-col gap-4">
      <TabGroup variant="seg" full>
        <Tab value="day" label="일" />
        <Tab value="week" label="주" />
        <Tab value="month" label="월" />
      </TabGroup>
      <TabGroup full>
        <Tab value="basic" label="기본 정보" />
        <Tab value="role" label="권한" />
        <Tab value="history" label="접속 이력" />
      </TabGroup>
    </div>
    // @guide-end
  );
}
