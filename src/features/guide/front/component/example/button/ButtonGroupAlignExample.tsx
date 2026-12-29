/**
 * Button 가이드의 묶음 정렬(ButtonGroup align) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
// @guide-end

/**
 * 정렬 네 가지의 버튼 묶음을 위아래로 그린다. 정렬 이름표와 테두리는 예제용 틀이다.
 */
export function ButtonGroupAlignExample() {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-col gap-2 rounded-xl border border-dashed border-border-strong bg-surface p-3">
        <code className="self-start">left</code>

        {/* @guide-start */}
        <ButtonGroup align="left">
          <Button action="cancel">취소</Button>
          <Button action="save">저장</Button>
        </ButtonGroup>

        {/* @guide-end */}
      </div>
      <div className="flex flex-col gap-2 rounded-xl border border-dashed border-border-strong bg-surface p-3">
        <code className="self-start">center</code>

        {/* @guide-start */}
        <ButtonGroup align="center">
          <Button action="cancel">취소</Button>
          <Button action="save">저장</Button>
        </ButtonGroup>

        {/* @guide-end */}
      </div>
      <div className="flex flex-col gap-2 rounded-xl border border-dashed border-border-strong bg-surface p-3">
        <code className="self-start">right</code>

        {/* @guide-start */}
        <ButtonGroup align="right">
          <Button action="cancel">취소</Button>
          <Button action="save">저장</Button>
        </ButtonGroup>

        {/* @guide-end */}
      </div>
      <div className="flex flex-col gap-2 rounded-xl border border-dashed border-border-strong bg-surface p-3">
        <code className="self-start">between</code>

        {/* @guide-start */}
        <ButtonGroup align="between">
          <Button action="cancel">취소</Button>
          <Button action="save">저장</Button>
        </ButtonGroup>

        {/* @guide-end */}
      </div>
    </div>
  );
}
