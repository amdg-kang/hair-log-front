/**
 * Tab 가이드의 배치(className) 예제를 정의한다.
 */
// @guide-start
import { Tab, TabGroup } from "@/components/common/Tab";
// @guide-end

/**
 * 제목 아래에 띄워 둔 탭을 그린다.
 */
export function TabClassNameExample() {
  return (
    // @guide-start
    <div className="max-w-md">
      <h3 className="text-sm font-bold text-text">사용자 상세</h3>
      <TabGroup className="mt-4">
        <Tab value="basic" label="기본 정보">
          <p className="text-sm text-text-muted">
            이름, 부서, 이메일을 보여주는 영역입니다.
          </p>
        </Tab>
        <Tab value="role" label="권한">
          <p className="text-sm text-text-muted">
            사용자에게 준 역할을 보여주는 영역입니다.
          </p>
        </Tab>
      </TabGroup>
    </div>
    // @guide-end
  );
}
