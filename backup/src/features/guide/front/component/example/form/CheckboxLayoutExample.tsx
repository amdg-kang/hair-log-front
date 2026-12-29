/**
 * 폼 입력 가이드의 선택지 배치(direction, columns, itemWidth) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Checkbox } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";

/** 게시판 선택지. 이름 길이가 섞여 있음 */
const BOARD_OPTION_LIST: OptionType[] = [
  { value: "ALL", label: "전체" },
  { value: "NOTICE", label: "공지사항" },
  { value: "FREE", label: "자유게시판" },
  { value: "QNA", label: "Q&A" },
  { value: "DATA", label: "자료실" },
  { value: "EVENT", label: "이벤트 및 프로모션" },
  { value: "ASK", label: "1:1 문의" },
  { value: "FAQ", label: "FAQ" },
];
// @guide-end

/**
 * 같은 선택지를 배치만 바꿔 위아래로 그린다.
 */
export function CheckboxLayoutExample() {
  // @guide-start
  const [boardCdList, setBoardCdList] = useState<string[]>(["NOTICE"]);
  // @guide-end

  return (
    <div className="flex flex-col gap-3">
      {/* @guide-start */}
      <Checkbox
        name="boardCdList"
        multiple
        label="기본 (column)"
        options={BOARD_OPTION_LIST}
        value={boardCdList}
        onChange={setBoardCdList}
      />

      <Checkbox
        name="boardCdList"
        multiple
        label="글자 길이만큼 (auto)"
        itemWidth="auto"
        options={BOARD_OPTION_LIST}
        value={boardCdList}
        onChange={setBoardCdList}
      />

      <Checkbox
        name="boardCdList"
        multiple
        label="가장 긴 선택지에 맞춰 한 줄에 3개 (max, columns 3)"
        itemWidth="max"
        columns={3}
        options={BOARD_OPTION_LIST}
        value={boardCdList}
        onChange={setBoardCdList}
      />

      <Checkbox
        name="boardCdList"
        multiple
        label="100px씩 (itemWidth 100)"
        itemWidth={100}
        options={BOARD_OPTION_LIST}
        value={boardCdList}
        onChange={setBoardCdList}
      />

      <Checkbox
        name="boardCdList"
        multiple
        label="세로 (direction V)"
        direction="V"
        options={BOARD_OPTION_LIST.slice(0, 3)}
        value={boardCdList}
        onChange={setBoardCdList}
      />

      {/* @guide-end */}
    </div>
  );
}
