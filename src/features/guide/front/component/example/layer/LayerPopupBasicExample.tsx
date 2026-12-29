/**
 * 알림·확인창·팝업 가이드의 업무 팝업(popupLayer) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Radio } from "@/components/common/form/Form";
import {
  PopupLayerFooter,
  popupLayer,
} from "@/components/common/layerModal/LayerModal";
import type { PopupLayerProps } from "@/components/common/layerModal/LayerModal";
// @guide-end

/** 팝업에서 고르는 사용자 */
type SampleUserType = {
  /** 사용자 번호 */
  userNo: string;

  /** 사용자 이름 */
  userNm: string;
};

/** 팝업에 넘기는 값 */
type SampleUserSelectDataType = {
  /** 처음에 골라 둘 사용자 번호 */
  userNo: string;
};

/** 예제의 사용자 목록 */
const SAMPLE_USER_LIST: SampleUserType[] = [
  { userNo: "1001", userNm: "홍길동" },
  { userNo: "1002", userNm: "김철수" },
  { userNo: "1003", userNm: "이영희" },
];

// @guide-start
/**
 * 사용자 하나를 골라 돌려주는 팝업을 그린다.
 *
 * @param props 팝업 속성
 * @param props.data 넘겨받은 값
 * @param props.data.userNo 처음에 골라 둘 사용자 번호
 * @param props.close 팝업을 닫는 함수. 고른 사용자를 넘김
 */
function SampleUserSelectPopup({
  data,
  close,
}: PopupLayerProps<SampleUserSelectDataType, SampleUserType>) {
  const [selectedUserNo, setSelectedUserNo] = useState(data.userNo);

  /**
   * 선택 버튼을 누르면 고른 사용자를 돌려주고 닫는다.
   */
  function handleSelect() {
    const user = SAMPLE_USER_LIST.find(
      (sampleUser) => sampleUser.userNo === selectedUserNo,
    );

    close(user);
  }

  return (
    <>
      <Radio
        name="selectedUserNo"
        label="사용자"
        value={selectedUserNo}
        onChange={setSelectedUserNo}
        options={SAMPLE_USER_LIST.map((user) => ({
          value: user.userNo,
          label: user.userNm,
        }))}
      />

      <PopupLayerFooter>
        <Button action="cancel" onClick={() => close()}>
          취소
        </Button>
        <Button variant="fill" onClick={handleSelect}>
          선택
        </Button>
      </PopupLayerFooter>
    </>
  );
}
// @guide-end

/**
 * 누르면 사용자 선택 팝업을 열고, 고른 사용자를 보여주는 버튼을 그린다.
 */
export function LayerPopupBasicExample() {
  // @guide-start
  const [user, setUser] = useState<SampleUserType | null>(null);

  /**
   * 사용자 선택 버튼을 누르면 팝업을 열고 고른 사용자를 받는다.
   */
  async function handleSelectUser() {
    const selectedUser = await popupLayer(SampleUserSelectPopup, {
      title: "사용자 선택",
      size: "sm",
      data: { userNo: user?.userNo ?? "1001" },
    });

    // 취소하거나 X로 닫으면 null. 고른 사용자를 그대로 둠
    if (selectedUser === null) return;

    setUser(selectedUser);
  }
  // @guide-end

  return (
    // @guide-start
    <div className="flex items-center gap-3">
      <Button icon="user" onClick={handleSelectUser}>
        사용자 선택
      </Button>
      <span className="text-sm text-text-muted">
        {user ? `${user.userNm} (${user.userNo})` : "고른 사용자 없음"}
      </span>
    </div>
    // @guide-end
  );
}
