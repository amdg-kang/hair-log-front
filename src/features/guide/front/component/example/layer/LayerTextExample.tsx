/**
 * 알림·확인창·팝업 가이드의 아이콘·버튼 글자(icon, confirmText, cancelText) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
import {
  alertLayer,
  confirmLayer,
} from "@/components/common/layerModal/LayerModal";
import { toast } from "@/components/common/toast/Toast";
// @guide-end

/**
 * 아이콘과 버튼 글자를 바꾼 알림창과 확인창을 여는 버튼을 그린다.
 */
export function LayerTextExample() {
  // @guide-start
  /**
   * 메일 발송 버튼을 누르면 메일을 보냈다고 알린다.
   */
  async function handleSend() {
    await alertLayer("임시 비밀번호를 가입한 메일로 보냈습니다.", {
      title: "발송 완료",
      type: "S",
      icon: "mail-check",
      confirmText: "닫기",
    });
  }

  /**
   * 글쓰기 버튼을 누르면 임시 저장한 글을 불러올지 묻는다.
   */
  async function handleClickWrite() {
    const isConfirmed = await confirmLayer(
      "작성하던 글이 임시 저장되어 있습니다.",
      {
        title: "임시 저장한 글을 불러올까요?",
        confirmText: "불러오기",
        cancelText: "새로 쓰기",
      },
    );

    // 새로 쓰기를 누르거나 X로 닫으면 빈 글로 시작함
    if (!isConfirmed) {
      toast("새 글을 씁니다.");
      return;
    }

    toast("임시 저장한 글을 불러왔습니다.");
  }
  // @guide-end

  return (
    // @guide-start
    <ButtonGroup>
      <Button icon="mail" onClick={handleSend}>
        메일 발송
      </Button>
      <Button icon="pencil" onClick={handleClickWrite}>
        글쓰기
      </Button>
    </ButtonGroup>
    // @guide-end
  );
}
