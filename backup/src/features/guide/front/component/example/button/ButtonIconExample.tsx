/**
 * Button 가이드의 아이콘(icon) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
// @guide-end

/**
 * 작업 종류에 없는 아이콘, 기본 아이콘을 바꾸거나 뺀 버튼, 아이콘만 있는 버튼을 그린다.
 */
export function ButtonIconExample() {
  return (
    // @guide-start
    <ButtonGroup className="flex-wrap">
      <Button icon="refresh-cw">새로고침</Button>
      <Button action="add" icon="user-plus">
        사용자 추가
      </Button>
      <Button action="delete" icon={null}>
        저장 안 함
      </Button>
      <Button action="search" aria-label="조회" />
      <Button variant="ghost" icon="ellipsis" aria-label="더 보기" />
    </ButtonGroup>
    // @guide-end
  );
}
