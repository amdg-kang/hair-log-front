/**
 * 알림·확인창·팝업 가이드의 배치(className) 예제를 정의한다.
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
      <p className="text-sm text-text-muted">가운데보다 조금 위에 열립니다.</p>

      <PopupLayerFooter>
        <Button onClick={() => close()}>닫기</Button>
      </PopupLayerFooter>
    </>
  );
}
// @guide-end

/**
 * 가운데보다 위에 여는 알림창과 업무 팝업을 여는 버튼을 그린다.
 */
export function LayerClassNameExample() {
  return (
    // @guide-start
    <ButtonGroup>
      <Button
        onClick={() =>
          alertLayer("가운데보다 조금 위에 열립니다.", { className: "-mt-24" })
        }
      >
        알림창
      </Button>
      <Button
        onClick={() =>
          popupLayer(SampleNoticePopup, {
            title: "위로 올린 팝업",
            size: "sm",
            className: "md:-mt-24",
          })
        }
      >
        업무 팝업
      </Button>
    </ButtonGroup>
    // @guide-end
  );
}
