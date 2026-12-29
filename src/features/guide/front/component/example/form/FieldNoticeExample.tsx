/**
 * 폼 입력 가이드의 안내 문구(Field notice) 예제를 정의한다.
 */
// @guide-start
import { useId, useState } from "react";
import { Button } from "@/components/common/Button";
import { Field, Input } from "@/components/common/form/Form";
// @guide-end

/**
 * 중복 확인을 마치면 입력 아래에 안내 문구를 보여주는 아이디 입력을 그린다.
 */
export function FieldNoticeExample() {
  // @guide-start
  const userIdInputId = useId();
  const [userId, setUserId] = useState("");
  const [checkedUserId, setCheckedUserId] = useState("");

  // 확인한 뒤 아이디를 고치면 다시 확인해야 하므로 안내를 숨김
  const isChecked = checkedUserId !== "" && checkedUserId === userId;

  /**
   * 중복 확인 버튼을 누르면 지금 아이디를 확인한 아이디로 둔다. 화면에서는 여기서 서버에 확인한다.
   */
  function handleClickCheck() {
    setCheckedUserId(userId);
  }
  // @guide-end

  return (
    // @guide-start
    <Field
      id={userIdInputId}
      label="아이디"
      notice={isChecked ? "사용할 수 있는 아이디입니다." : undefined}
      className="max-w-md"
    >
      <div className="flex gap-2">
        <Input
          name="userId"
          id={userIdInputId}
          className="flex-1"
          value={userId}
          onChange={setUserId}
        />
        <Button disabled={userId === ""} onClick={handleClickCheck}>
          중복 확인
        </Button>
      </div>
    </Field>
    // @guide-end
  );
}
