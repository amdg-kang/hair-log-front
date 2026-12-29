/**
 * Button 가이드의 모양(variant) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
// @guide-end

/**
 * 모양 네 가지마다 작업 종류 없이, 기본·강조·위험 톤의 작업으로 그린다.
 */
export function ButtonVariantExample() {
  return (
    <div className="flex flex-col gap-3">
      {/* @guide-start */}
      <ButtonGroup>
        <Button variant="line">line</Button>
        <Button variant="line" action="update">
          수정
        </Button>
        <Button variant="line" action="save">
          저장
        </Button>
        <Button variant="line" action="delete">
          삭제
        </Button>
      </ButtonGroup>

      <ButtonGroup>
        <Button variant="fill">fill</Button>
        <Button variant="fill" action="update">
          수정
        </Button>
        <Button variant="fill" action="save">
          저장
        </Button>
        <Button variant="fill" action="delete">
          삭제
        </Button>
      </ButtonGroup>

      <ButtonGroup>
        <Button variant="soft">soft</Button>
        <Button variant="soft" action="update">
          수정
        </Button>
        <Button variant="soft" action="save">
          저장
        </Button>
        <Button variant="soft" action="delete">
          삭제
        </Button>
      </ButtonGroup>

      <ButtonGroup>
        <Button variant="ghost">ghost</Button>
        <Button variant="ghost" action="update">
          수정
        </Button>
        <Button variant="ghost" action="save">
          저장
        </Button>
        <Button variant="ghost" action="delete">
          삭제
        </Button>
      </ButtonGroup>

      {/* @guide-end */}
    </div>
  );
}
