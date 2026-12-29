/**
 * Button 가이드의 배치(className) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
// @guide-end

/**
 * 제목 줄 오른쪽 끝의 버튼과, 위와 띄운 버튼 묶음을 그린다.
 */
export function ButtonClassNameExample() {
  return (
    // @guide-start
    <div className="max-w-md rounded-lg border border-border p-4">
      <div className="flex items-center">
        <h3 className="text-sm font-bold text-text">권한 목록</h3>
        <Button size="sm" icon="plus" className="ml-auto">
          추가
        </Button>
      </div>
      <ButtonGroup align="right" className="mt-6">
        <Button>취소</Button>
        <Button action="save">저장</Button>
      </ButtonGroup>
    </div>
    // @guide-end
  );
}
