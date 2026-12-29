/**
 * Button 가이드의 제출 버튼(type) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Form, Input } from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";
// @guide-end

/**
 * 폼 안에 제출 버튼과 일반 버튼을 함께 둔 조회 조건 줄을 그린다.
 */
export function ButtonTypeExample() {
  // @guide-start
  const [keyword, setKeyword] = useState("");

  /**
   * Enter를 누르거나 조회 버튼을 누르면 검색어를 알린다.
   */
  function handleSearch() {
    toast(`조회: 검색어 "${keyword}"`);
  }

  /**
   * 초기화 버튼을 누르면 검색어를 지운다. 폼을 제출하지 않는다.
   */
  function handleReset() {
    setKeyword("");
  }
  // @guide-end

  return (
    // @guide-start
    <Form className="flex max-w-md gap-2" onSubmit={handleSearch}>
      <Input
        name="keyword"
        className="flex-1"
        aria-label="검색어"
        placeholder="이름으로 검색"
        value={keyword}
        onChange={setKeyword}
      />
      <Button action="reset" onClick={handleReset}>
        초기화
      </Button>
      <Button type="submit" action="search">
        조회
      </Button>
    </Form>
    // @guide-end
  );
}
