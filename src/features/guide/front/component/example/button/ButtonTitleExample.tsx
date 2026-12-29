/**
 * Button 가이드의 툴팁(title) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
// @guide-end

/**
 * 마우스를 올리면 설명이 뜨는 버튼을 그린다.
 */
export function ButtonTitleExample() {
  return (
    // @guide-start
    <ButtonGroup>
      <Button icon="download" title="조회한 목록을 엑셀로 내려받습니다">
        엑셀
      </Button>
      <Button icon="settings" aria-label="설정" />
    </ButtonGroup>
    // @guide-end
  );
}
