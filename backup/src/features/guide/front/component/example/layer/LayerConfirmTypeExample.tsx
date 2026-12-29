/**
 * 알림·확인창·팝업 가이드의 확인창 종류(type) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
import { confirmLayer } from "@/components/common/layerModal/LayerModal";
import type { LayerTypeType } from "@/components/common/layerModal/LayerModal";
// @guide-end

/** 예제에서 여는 종류와 문구 */
const TYPE_SAMPLE_LIST: {
  type: LayerTypeType;
  label: string;
  message: string;
}[] = [
  { type: "I", label: "I 정보", message: "새 요금제로 바꿀까요?" },
  { type: "S", label: "S 성공", message: "저장했습니다. 목록으로 갈까요?" },
  { type: "W", label: "W 주의", message: "저장하지 않고 나갈까요?" },
  { type: "D", label: "D 위험", message: "메뉴를 삭제할까요?" },
];

/**
 * 종류마다 확인창을 여는 버튼을 그린다.
 */
export function LayerConfirmTypeExample() {
  return (
    <ButtonGroup>
      {TYPE_SAMPLE_LIST.map((sample) => (
        // @guide-start
        <Button
          key={sample.type}
          onClick={() => confirmLayer(sample.message, { type: sample.type })}
        >
          {sample.label}
        </Button>
        // @guide-end
      ))}
    </ButtonGroup>
  );
}
