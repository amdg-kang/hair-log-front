/**
 * Paging 가이드의 기본 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Paging } from "@/components/common/paging/Paging";
import type { PagingType } from "@/components/common/paging/Paging";
import { getMockUserList } from "@/temp/data/user";
// @guide-end

/**
 * Grid 없이 그린 목록 아래에 페이징만 붙인다. 목록 조회 API 대신 목업 함수로 한 페이지씩 받는다.
 */
export function PagingBasicExample() {
  // @guide-start
  // 첫 페이지를 5건씩 받아 둠
  const [userList, setUserList] = useState(
    () => getMockUserList({ pageSize: 5 }).data,
  );
  const [paging, setPaging] = useState(
    () => getMockUserList({ pageSize: 5 }).paging,
  );

  /**
   * 페이지나 크기를 바꾸면 그 페이지를 다시 받는다. 모바일 더보기면 받은 목록 뒤에 이어 붙인다.
   *
   * @param nextPaging 바뀐 페이징 정보
   * @param append 받은 목록을 이어 붙일지 여부
   */
  function handleChangePage(nextPaging: PagingType, append: boolean) {
    const { data: newUserList, paging: newPaging } =
      getMockUserList(nextPaging);

    setUserList(append ? [...userList, ...newUserList] : newUserList);
    setPaging(newPaging);
  }
  // @guide-end

  return (
    // @guide-start
    <div className="flex flex-col gap-3">
      <ul className="flex flex-col gap-1 text-sm text-text-muted">
        {userList.map((user) => (
          <li key={user.userNo}>
            {user.userNm} · {user.email}
          </li>
        ))}
      </ul>
      <Paging
        paging={paging}
        pageSizeList={[5, 10, 20]}
        onChange={handleChangePage}
      />
    </div>
    // @guide-end
  );
}
