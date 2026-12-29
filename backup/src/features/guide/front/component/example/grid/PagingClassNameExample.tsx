/**
 * Paging 가이드의 배치(className) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Paging } from "@/components/common/paging/Paging";
import type { PagingType } from "@/components/common/paging/Paging";
// @guide-end

/**
 * 카드 목록 아래에 띄워 둔 페이징을 그린다.
 */
export function PagingClassNameExample() {
  // @guide-start
  const [paging, setPaging] = useState<PagingType>({
    pageNo: 1,
    pageSize: 10,
    pageGroupSize: 5,
    total: 48,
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
    // @guide-start
    <div>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-border p-4 text-sm">
          카드 1
        </div>
        <div className="rounded-lg border border-border p-4 text-sm">
          카드 2
        </div>
        <div className="rounded-lg border border-border p-4 text-sm">
          카드 3
        </div>
      </div>
      <Paging paging={paging} className="mt-6" onChange={handleChangePage} />
    </div>
    // @guide-end
  );
}
