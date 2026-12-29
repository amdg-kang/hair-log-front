/**
 * 폼 입력 가이드의 크기(size) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/form/Form";
// @guide-end

/**
 * 크기 다섯 단계의 입력을 같은 크기의 버튼과 나란히 그린다.
 */
export function FormSizeExample() {
  // @guide-start
  const [keyword, setKeyword] = useState("");
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <div className="flex gap-2">
        <Input
          name="keyword"
          size="xs"
          placeholder="xs 28"
          value={keyword}
          onChange={setKeyword}
        />
        <Button size="xs">조회</Button>
      </div>

      <div className="flex gap-2">
        <Input
          name="keyword"
          size="sm"
          placeholder="sm 32"
          value={keyword}
          onChange={setKeyword}
        />
        <Button size="sm">조회</Button>
      </div>
      <div className="flex gap-2">
        <Input
          name="keyword"
          size="md"
          placeholder="md 38"
          value={keyword}
          onChange={setKeyword}
        />
        <Button size="md">조회</Button>
      </div>
      <div className="flex gap-2">
        <Input
          name="keyword"
          size="lg"
          placeholder="lg 44"
          value={keyword}
          onChange={setKeyword}
        />
        <Button size="lg">조회</Button>
      </div>
      <div className="flex gap-2">
        <Input
          name="keyword"
          size="xl"
          placeholder="xl 52"
          value={keyword}
          onChange={setKeyword}
        />
        <Button size="xl">조회</Button>
      </div>

      {/* @guide-end */}
    </div>
  );
}
