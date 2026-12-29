/**
 * Tab 가이드의 선택 직접 관리(value, onChange) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Tab, TabGroup } from "@/components/common/Tab";
import { USER_LIST } from "@/temp/data/user";
// @guide-end

/**
 * 고른 상태의 사용자만 보여주는 상태 필터 탭을 그린다.
 */
export function TabControlExample() {
  // @guide-start
  const [statusCd, setStatusCd] = useState("ALL");

  const activeCnt = USER_LIST.filter(
    (user) => user.statusCd === "ACTIVE",
  ).length;
  const dormantCnt = USER_LIST.filter(
    (user) => user.statusCd === "DORMANT",
  ).length;

  // 전체 탭이면 거르지 않음
  const filteredUserList =
    statusCd === "ALL"
      ? USER_LIST
      : USER_LIST.filter((user) => user.statusCd === statusCd);
  // @guide-end

  return (
    // @guide-start
    <div className="flex flex-col gap-3">
      <TabGroup variant="chip" value={statusCd} onChange={setStatusCd}>
        <Tab value="ALL" label="전체" count={USER_LIST.length} />
        <Tab value="ACTIVE" label="활성" count={activeCnt} />
        <Tab value="DORMANT" label="휴면" count={dormantCnt} />
      </TabGroup>
      <ul className="flex flex-col gap-1 text-sm text-text-muted">
        {filteredUserList.map((user) => (
          <li key={user.userNo}>
            {user.userNm} · {user.deptNm}
          </li>
        ))}
      </ul>
    </div>
    // @guide-end
  );
}
