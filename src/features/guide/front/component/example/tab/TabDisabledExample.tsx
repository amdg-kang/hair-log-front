/**
 * Tab 가이드의 누를 수 없는 탭(disabled) 예제를 정의한다.
 */
// @guide-start
import { Tab, TabGroup } from "@/components/common/Tab";
// @guide-end

/**
 * 누를 수 없는 탭이 하나 있는 밑줄형과 박스형 탭 묶음을 그린다.
 */
export function TabDisabledExample() {
  return (
    // @guide-start
    <div className="flex flex-col gap-4">
      <TabGroup>
        <Tab value="basic" label="기본 정보" />
        <Tab value="role" label="권한" />
        <Tab value="history" label="접속 이력" disabled />
      </TabGroup>
      <TabGroup variant="box">
        <Tab value="basic" label="기본 정보" />
        <Tab value="role" label="권한" />
        <Tab value="history" label="접속 이력" disabled />
      </TabGroup>
    </div>
    // @guide-end
  );
}
