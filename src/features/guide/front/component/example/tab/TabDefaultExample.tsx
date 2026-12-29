/**
 * Tab 가이드의 처음 선택(defaultValue) 예제를 정의한다.
 */
// @guide-start
import { Tab, TabGroup } from "@/components/common/Tab";
// @guide-end

/**
 * 두 번째 탭을 처음부터 선택해 둔 탭 묶음을 그린다.
 */
export function TabDefaultExample() {
  return (
    // @guide-start
    <TabGroup defaultValue="role">
      <Tab value="basic" label="기본 정보">
        <p className="text-sm text-text-muted">기본 정보 영역</p>
      </Tab>
      <Tab value="role" label="권한">
        <p className="text-sm text-text-muted">
          처음부터 선택된 권한 영역입니다.
        </p>
      </Tab>
      <Tab value="history" label="접속 이력">
        <p className="text-sm text-text-muted">접속 이력 영역</p>
      </Tab>
    </TabGroup>
    // @guide-end
  );
}
