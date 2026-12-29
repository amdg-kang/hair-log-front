/**
 * Paging 가이드의 표시 항목(showTotal, showPageSize) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Paging } from "@/components/common/paging/Paging";
import type { PagingType } from "@/components/common/paging/Paging";
// @guide-end

/**
 * 전체 건수나 페이지 크기 선택을 숨긴 페이징을 위아래로 그린다. 이름표와 테두리는 예제용 틀이다.
 */
export function PagingOptionExample() {
  // @guide-start
  const [paging, setPaging] = useState<PagingType>({
    pageNo: 1,
    pageSize: 10,
    pageGroupSize: 5,
    total: 123,
  });

  /**
   * 페이지나 크기를 바꾸면 바뀐 페이징 정보를 넣는다. 화면에서는 여기서 다시 조회한다.
   *
   * @param nextPaging 바뀐 페이징 정보
   */
  function handleChangePage(nextPaging: PagingType) {
    setPaging(nextPaging);
  }
  // @guide-end

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-col gap-2 rounded-xl border border-dashed border-border-strong bg-surface p-3">
        <code className="self-start">showPageSize={"{false}"}</code>

        {/* @guide-start */}
        <Paging
          paging={paging}
          showPageSize={false}
          onChange={handleChangePage}
        />

        {/* @guide-end */}
      </div>
      <div className="flex flex-col gap-2 rounded-xl border border-dashed border-border-strong bg-surface p-3">
        <code className="self-start">showTotal={"{false}"}</code>

        {/* @guide-start */}
        <Paging paging={paging} showTotal={false} onChange={handleChangePage} />

        {/* @guide-end */}
      </div>
    </div>
  );
}
