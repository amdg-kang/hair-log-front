/**
 * Tab 가이드의 기본 예제를 정의한다.
 */
// @guide-start
import { Tab, TabGroup } from "@/components/common/Tab";
// @guide-end

/**
 * 내용이 있는 탭 세 개를 그린다.
 */
export function TabBasicExample() {
  return (
    // @guide-start
    <TabGroup>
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
      <Tab value="history" label="접속 이력">
        <p className="text-sm text-text-muted">
          최근 접속 일시와 IP를 보여주는 영역입니다.
        </p>
      </Tab>
    </TabGroup>
    // @guide-end
  );
}
