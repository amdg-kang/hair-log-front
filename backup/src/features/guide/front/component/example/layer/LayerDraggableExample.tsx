/**
 * 알림·확인창·팝업 가이드의 끌어 옮기기(draggable) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
import {
  PopupLayerFooter,
  alertLayer,
  popupLayer,
} from "@/components/common/layerModal/LayerModal";
import type { PopupLayerProps } from "@/components/common/layerModal/LayerModal";

/**
 * 닫기 버튼만 있는 안내 팝업을 그린다.
 *
 * @param props 팝업 속성
 * @param props.close 팝업을 닫는 함수
 */
function SampleNoticePopup({ close }: PopupLayerProps) {
  return (
    <>
      <p className="text-sm text-text-muted">
        머리글을 잡고 끌어도 움직이지 않습니다.
      </p>

      <PopupLayerFooter>
        <Button onClick={() => close()}>닫기</Button>
      </PopupLayerFooter>
    </>
  );
}
// @guide-end

/**
 * 끌어 옮길 수 없는 알림창과 업무 팝업을 여는 버튼을 그린다.
 */
export function LayerDraggableExample() {
  return (
    // @guide-start
    <ButtonGroup>
      <Button
        onClick={() =>
          alertLayer("창을 끌어도 움직이지 않습니다.", { draggable: false })
        }
      >
        알림창
      </Button>
      <Button
        onClick={() =>
          popupLayer(SampleNoticePopup, {
            title: "고정된 팝업",
            size: "sm",
            draggable: false,
          })
        }
      >
        업무 팝업
      </Button>
    </ButtonGroup>
    // @guide-end
  );
}
