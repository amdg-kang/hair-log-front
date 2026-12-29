/**
 * 알림·확인창·팝업 가이드의 종류(type) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
import { alertLayer } from "@/components/common/layerModal/LayerModal";
import type { LayerTypeType } from "@/components/common/layerModal/LayerModal";
// @guide-end

/** 예제에서 여는 종류와 문구 */
const TYPE_SAMPLE_LIST: {
  type: LayerTypeType;
  label: string;
  message: string;
}[] = [
  { type: "I", label: "I 정보", message: "다음 달부터 새 요금이 적용됩니다." },
  { type: "S", label: "S 성공", message: "메뉴를 저장했습니다." },
  { type: "W", label: "W 주의", message: "저장하지 않은 내용이 있습니다." },
  { type: "D", label: "D 위험", message: "서버에 연결하지 못했습니다." },
];

/**
 * 종류마다 알림창을 여는 버튼을 그린다.
 */
export function LayerAlertTypeExample() {
  return (
    <ButtonGroup>
      {TYPE_SAMPLE_LIST.map((sample) => (
        // @guide-start
        <Button
          key={sample.type}
          onClick={() => alertLayer(sample.message, { type: sample.type })}
        >
          {sample.label}
        </Button>
        // @guide-end
      ))}
    </ButtonGroup>
  );
}
