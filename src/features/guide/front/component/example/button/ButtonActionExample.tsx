/**
 * Button 가이드의 작업 종류(action) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
// @guide-end

/**
 * 작업 종류마다 기본 아이콘이 붙은 버튼과 위험 색의 삭제 버튼을 그린다.
 */
export function ButtonActionExample() {
  return (
    // @guide-start
    <ButtonGroup className="flex-wrap">
      <Button action="search">조회</Button>
      <Button action="add">추가</Button>
      <Button action="update">수정</Button>
      <Button action="delete">삭제</Button>
      <Button action="addRow">행 추가</Button>
      <Button action="deleteRow">행 삭제</Button>
      <Button action="save">저장</Button>
      <Button action="cancel">취소</Button>
      <Button action="reset">초기화</Button>
      <Button action="restore">복원</Button>
      <Button action="download">다운로드</Button>
      <Button action="upload">업로드</Button>
      <Button variant="fill" action="delete">
        삭제
      </Button>
    </ButtonGroup>
    // @guide-end
  );
}
