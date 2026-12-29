/**
 * 폼 입력 가이드의 선택 입력(Select) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Select } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";

/** 역할 선택지 */
const ROLE_OPTION_LIST: OptionType[] = [
  { value: "ADMIN", label: "시스템 관리자" },
  { value: "OPER", label: "운영자" },
  { value: "VIEW", label: "조회 전용" },
];

/** 부서 선택지 */
const DEPT_OPTION_LIST: OptionType[] = [
  { value: "D1", label: "경영지원팀" },
  { value: "D2", label: "인사팀" },
  { value: "D3", label: "재무팀" },
  { value: "D4", label: "개발1팀" },
  { value: "D5", label: "개발2팀" },
  { value: "D6", label: "디자인팀" },
  { value: "D7", label: "고객지원팀" },
  { value: "D8", label: "마케팅팀" },
];

/** 권한 선택지 */
const AUTH_OPTION_LIST: OptionType[] = [
  { value: "READ", label: "조회" },
  { value: "REGISTER", label: "등록" },
  { value: "UPDATE", label: "수정" },
  { value: "DELETE", label: "삭제" },
  { value: "DOWNLOAD", label: "다운로드", disabled: true },
];
// @guide-end

/**
 * 한 개 선택, 검색해서 선택, 여러 개 선택과 지금 값을 그린다.
 */
export function SelectBasicExample() {
  // @guide-start
  const [roleCd, setRoleCd] = useState("");
  const [deptCd, setDeptCd] = useState("");
  const [authCdList, setAuthCdList] = useState<string[]>(["READ"]);
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <Select
        name="roleCd"
        label="역할"
        placeholder="선택하세요"
        options={ROLE_OPTION_LIST}
        value={roleCd}
        onChange={setRoleCd}
      />

      <Select
        name="deptCd"
        label="부서"
        searchable
        placeholder="선택하세요"
        options={DEPT_OPTION_LIST}
        value={deptCd}
        onChange={setDeptCd}
      />

      <Select
        name="authCdList"
        label="권한"
        multiple
        placeholder="선택하세요"
        options={AUTH_OPTION_LIST}
        value={authCdList}
        onChange={setAuthCdList}
      />

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        roleCd: {JSON.stringify(roleCd)} / deptCd: {JSON.stringify(deptCd)} /
        authCdList: {JSON.stringify(authCdList)}
      </p>
    </div>
  );
}
