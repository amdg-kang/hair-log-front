/**
 * Tab 가이드의 같은 너비(equal) 예제를 정의한다.
 */
// @guide-start
import { Tab, TabGroup } from "@/components/common/Tab";
// @guide-end

/**
 * 이름 길이대로인 탭 묶음과, 가장 긴 탭에 너비를 맞춘 탭 묶음을 위아래로 그린다.
 */
export function TabEqualExample() {
  return (
    // @guide-start
    <div className="flex flex-col gap-4">
      <TabGroup variant="box">
        <Tab value="all" label="전체" />
        <Tab value="waiting" label="처리 대기" />
        <Tab value="done" label="완료" />
      </TabGroup>
      <TabGroup variant="box" equal>
        <Tab value="all" label="전체" />
        <Tab value="waiting" label="처리 대기" />
        <Tab value="done" label="완료" />
      </TabGroup>
    </div>
    // @guide-end
  );
}
