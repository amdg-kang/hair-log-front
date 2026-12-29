/**
 * 알림·확인창·팝업 가이드의 닫힌 뒤 실행(callback) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
import {
  PopupLayerFooter,
  alertLayer,
  confirmLayer,
  popupLayer,
} from "@/components/common/layerModal/LayerModal";
import type { PopupLayerProps } from "@/components/common/layerModal/LayerModal";
import { toast } from "@/components/common/toast/Toast";

/**
 * 고른 색을 돌려주는 팝업을 그린다.
 *
 * @param props 팝업 속성
 * @param props.close 팝업을 닫는 함수. 고른 색을 넘김
 */
function SampleColorPopup({ close }: PopupLayerProps<undefined, string>) {
  return (
    <>
      <p className="text-sm text-text-muted">색을 고르세요.</p>

      <PopupLayerFooter>
        <Button onClick={() => close("빨강")}>빨강</Button>
        <Button onClick={() => close("파랑")}>파랑</Button>
      </PopupLayerFooter>
    </>
  );
}
// @guide-end

/**
 * 닫힌 뒤 결과를 알리는 알림창, 확인창, 업무 팝업을 여는 버튼을 그린다.
 */
export function LayerCallbackExample() {
  return (
    // @guide-start
    <ButtonGroup>
      <Button
        onClick={() =>
          alertLayer("저장했습니다.", {
            callback: () => toast("알림창을 닫았습니다."),
          })
        }
      >
        알림창
      </Button>
      <Button
        onClick={() =>
          confirmLayer("저장할까요?", {
            callback: (result) => toast(`확인창 결과: ${result}`),
          })
        }
      >
        확인창
      </Button>
      <Button
        onClick={() =>
          popupLayer(SampleColorPopup, {
            title: "색 고르기",
            size: "xs",
            callback: (color) => toast(`팝업 결과: ${color}`),
          })
        }
      >
        업무 팝업
      </Button>
    </ButtonGroup>
    // @guide-end
  );
}
