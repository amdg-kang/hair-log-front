/**
 * 알림·확인창·팝업 가이드의 업무 팝업 크기(size) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
import {
  PopupLayerFooter,
  popupLayer,
} from "@/components/common/layerModal/LayerModal";
import type {
  PopupLayerProps,
  PopupLayerSizeType,
} from "@/components/common/layerModal/LayerModal";
// @guide-end

/** 예제에서 여는 팝업 크기 */
const POPUP_SIZE_LIST: PopupLayerSizeType[] = [
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "full",
];

// @guide-start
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
        팝업의 너비는 size로 고릅니다. 높이는 내용에 맞춥니다.
      </p>

      <PopupLayerFooter>
        <Button onClick={() => close()}>닫기</Button>
      </PopupLayerFooter>
    </>
  );
}
// @guide-end

/**
 * 크기마다 팝업을 여는 버튼을 그린다.
 */
export function LayerPopupSizeExample() {
  return (
    <ButtonGroup>
      {POPUP_SIZE_LIST.map((size) => (
        // @guide-start
        <Button
          key={size}
          onClick={() =>
            popupLayer(SampleNoticePopup, { title: `size="${size}"`, size })
          }
        >
          {size}
        </Button>
        // @guide-end
      ))}
    </ButtonGroup>
  );
}
