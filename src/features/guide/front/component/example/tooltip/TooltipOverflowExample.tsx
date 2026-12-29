/**
 * Tooltip 가이드의 잘린 글자(overflowOnly) 예제를 정의한다.
 */
// @guide-start
import { Tooltip } from "@/components/common/Tooltip";
// @guide-end

/**
 * 글자가 잘린 칸에만 전체 내용 툴팁이 뜨는 목록을 그린다.
 */
export function TooltipOverflowExample() {
  return (
    // @guide-start
    <div className="flex flex-col gap-2 text-sm">
      <Tooltip
        overflowOnly
        content="시스템 설정 > 권한 관리 > 역할별 메뉴 권한 일괄 설정"
      >
        <span tabIndex={0} className="block w-48 truncate">
          시스템 설정 &gt; 권한 관리 &gt; 역할별 메뉴 권한 일괄 설정
        </span>
      </Tooltip>
      <Tooltip overflowOnly content="사용자 목록">
        <span tabIndex={0} className="block w-48 truncate">
          사용자 목록
        </span>
      </Tooltip>
    </div>
    // @guide-end
  );
}
