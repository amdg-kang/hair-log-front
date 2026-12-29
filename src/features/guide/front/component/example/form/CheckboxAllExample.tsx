/**
 * 폼 입력 가이드의 전체 선택 체크박스(Checkbox indeterminate) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Checkbox } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";

/** 게시판 선택지 */
const BOARD_OPTION_LIST: OptionType[] = [
  { value: "NOTICE", label: "공지사항" },
  { value: "FREE", label: "자유게시판" },
  { value: "QNA", label: "Q&A" },
  { value: "FAQ", label: "FAQ" },
];
// @guide-end

/**
 * 전체 선택 체크박스와 게시판 체크박스 묶음을 그린다.
 */
export function CheckboxAllExample() {
  // @guide-start
  const [boardCdList, setBoardCdList] = useState<string[]>(["NOTICE"]);

  // 전체 선택 체크박스의 상태. 일부만 고르면 가로줄(−)
  const isAllChecked = boardCdList.length === BOARD_OPTION_LIST.length;
  const isSomeChecked = boardCdList.length > 0 && !isAllChecked;

  /**
   * 전체 선택을 바꾸면 모든 게시판을 체크하거나 해제한다.
   *
   * @param checked 전체 선택 체크 여부
   */
  function handleChangeAll(checked: boolean) {
    const nextBoardCdList = checked
      ? BOARD_OPTION_LIST.map((option) => option.value)
      : [];
    setBoardCdList(nextBoardCdList);
  }
  // @guide-end

  return (
    <div className="flex flex-col gap-3">
      {/* @guide-start */}
      <Checkbox
        name="isAllChecked"
        options={[{ label: "전체 선택" }]}
        value={isAllChecked}
        indeterminate={isSomeChecked}
        onChange={handleChangeAll}
      />

      <Checkbox
        name="boardCdList"
        multiple
        options={BOARD_OPTION_LIST}
        value={boardCdList}
        onChange={setBoardCdList}
      />

      {/* @guide-end */}
    </div>
  );
}
