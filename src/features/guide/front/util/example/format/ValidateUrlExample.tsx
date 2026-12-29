/**
 * 형식 유틸 가이드의 validateUrl 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Input } from "@/components/common/form/Form";
import { validateUrl } from "@/utils/formatUtil";
// @guide-end

/**
 * 친 주소가 URL 형식일 때만 링크로 그린다.
 */
export function ValidateUrlExample() {
  // @guide-start
  const [homepage, setHomepage] = useState("https://example.com");
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      <Input
        name="homepage"
        label="홈페이지"
        value={homepage}
        onChange={setHomepage}
      />

      {/* @guide-start */}
      {/* 형식이 맞을 때만 링크로, 아니면 글자로 보여줌 */}
      {validateUrl(homepage) ? (
        <a
          href={homepage}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-primary underline"
        >
          {homepage}
        </a>
      ) : (
        <p className="text-sm">{homepage}</p>
      )}

      {/* @guide-end */}
    </div>
  );
}
