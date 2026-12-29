/**
 * 폼 입력 가이드의 Enter로 조회(Form onSubmit) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Form, Input, Select } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";

/** 상태 선택지. 빈 값은 전체 */
const STATUS_OPTION_LIST: OptionType[] = [
  { value: "", label: "전체 상태" },
  { value: "ACTIVE", label: "활성" },
  { value: "STOP", label: "정지" },
];
// @guide-end

/**
 * 검색어 입력에서 Enter를 누르거나 조회 버튼을 누르면 조회하는 조회 조건 줄을 그린다.
 */
export function FormSubmitExample() {
  // @guide-start
  const [keyword, setKeyword] = useState("");
  const [statusCd, setStatusCd] = useState("");

  /**
   * Enter를 누르거나 조회 버튼을 누르면 조회 조건을 알린다.
   */
  function handleSearch() {
    toast(`조회: 검색어 "${keyword}", 상태 "${statusCd}"`);
  }
  // @guide-end

  return (
    // @guide-start
    <Form className="flex max-w-xl gap-2" onSubmit={handleSearch}>
      <Select
        name="statusCd"
        width={120}
        aria-label="상태"
        options={STATUS_OPTION_LIST}
        value={statusCd}
        onChange={setStatusCd}
      />
      <Input
        name="keyword"
        className="flex-1"
        icon="search"
        aria-label="검색어"
        placeholder="이름, 이메일로 검색"
        value={keyword}
        onChange={setKeyword}
      />
      <Button type="submit" action="search">
        조회
      </Button>
    </Form>
    // @guide-end
  );
}
