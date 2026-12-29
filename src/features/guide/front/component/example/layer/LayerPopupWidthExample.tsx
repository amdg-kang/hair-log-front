/**
 * 알림·확인창·팝업 가이드의 업무 팝업 너비·높이(width, height) 예제를 정의한다.
 */
// @guide-start
import { Button } from "@/components/common/Button";
import {
  PopupLayerFooter,
  popupLayer,
} from "@/components/common/layerModal/LayerModal";
import type { PopupLayerProps } from "@/components/common/layerModal/LayerModal";

/**
 * 약관 본문과 닫기 버튼이 있는 팝업을 그린다. 본문이 길면 팝업 안에서 스크롤한다.
 *
 * @param props 팝업 속성
 * @param props.close 팝업을 닫는 함수
 */
function SampleTermsPopup({ close }: PopupLayerProps) {
  return (
    <>
      <div className="flex flex-col gap-3 text-sm leading-relaxed text-text-muted">
        <p>제1조 (목적) 이 약관은 서비스 이용에 필요한 사항을 정합니다.</p>
        <p>제2조 (정의) 이 약관에서 쓰는 말의 뜻은 다음과 같습니다.</p>
        <p>제3조 (약관의 효력) 이 약관은 서비스 화면에 게시하여 알립니다.</p>
        <p>제4조 (약관의 변경) 약관을 바꾸면 시행일 7일 전에 알립니다.</p>
        <p>제5조 (이용 계약) 이용 계약은 신청과 승낙으로 맺어집니다.</p>
        <p>제6조 (개인정보) 개인정보는 관련 법령에 따라 보호합니다.</p>
        <p>제7조 (해지) 이용자는 언제든지 이용 계약을 해지할 수 있습니다.</p>
        <p>제8조 (분쟁) 분쟁은 관련 법령과 상관례에 따릅니다.</p>
      </div>

      <PopupLayerFooter>
        <Button onClick={() => close()}>닫기</Button>
      </PopupLayerFooter>
    </>
  );
}
// @guide-end

/**
 * 너비와 높이를 정한 약관 팝업을 여는 버튼을 그린다.
 */
export function LayerPopupWidthExample() {
  return (
    // @guide-start
    <Button
      onClick={() =>
        popupLayer(SampleTermsPopup, {
          title: "이용약관",
          width: 560,
          height: 360,
        })
      }
    >
      약관 보기
    </Button>
    // @guide-end
  );
}
