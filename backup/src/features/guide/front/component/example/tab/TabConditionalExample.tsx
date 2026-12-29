/**
 * Tab 가이드의 조건부 탭 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Switch } from "@/components/common/form/Form";
import { Tab, TabGroup } from "@/components/common/Tab";
// @guide-end

/**
 * 스위치로 권한 탭을 보이거나 숨기는 탭 묶음을 그린다.
 */
export function TabConditionalExample() {
  // @guide-start
  const [isRoleTabVisible, setIsRoleTabVisible] = useState(true);
  // @guide-end

  return (
    // @guide-start
    <div className="flex flex-col gap-3">
      <Switch
        name="isRoleTabVisible"
        options={[{ label: "권한 탭 보이기" }]}
        value={isRoleTabVisible}
        onChange={setIsRoleTabVisible}
      />
      <TabGroup>
        <Tab value="basic" label="기본 정보">
          <p className="text-sm text-text-muted">기본 정보 영역</p>
        </Tab>

        {/* 권한을 볼 수 있을 때만 탭을 둠 */}
        {isRoleTabVisible && (
          <Tab value="role" label="권한">
            <p className="text-sm text-text-muted">권한 영역</p>
          </Tab>
        )}
      </TabGroup>
    </div>
    // @guide-end
  );
}
