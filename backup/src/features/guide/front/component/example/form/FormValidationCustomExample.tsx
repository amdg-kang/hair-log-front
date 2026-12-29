/**
 * 폼 입력 가이드의 화면 검사 더하기(validateForm 결과에 이 화면만의 검사를 더함) 예제를 정의한다.
 */
// @guide-start
import { useRef, useState } from "react";
import { Button, ButtonGroup } from "@/components/common/Button";
import {
  Form,
  FormRow,
  Input,
  InputPassword,
  validateForm,
} from "@/components/common/form/Form";
import type {
  FormErrorType,
  FormHandleType,
} from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";

/** 가입 정보. 칸은 모두 `?`로 선언해 비어 있을 수 있게 함 */
type JoinType = {
  /** 아이디 */
  userId?: string;

  /** 비밀번호 */
  pwd?: string;

  /** 비밀번호 확인 */
  pwdConfirm?: string;
};
// @guide-end

/**
 * 저장을 누르면 공통 검사에 이 화면만의 검사를 더해 오류를 보여주는 가입 폼을 그린다.
 */
export function FormValidationCustomExample() {
  // @guide-start
  const formRef = useRef<FormHandleType>(null);
  const [form, setForm] = useState<JoinType>({});
  const [formError, setFormError] = useState<FormErrorType>({});

  /**
   * 입력값이 바뀌면 값을 넣고, 고친 칸의 오류를 지운다. 검사는 하지 않는다.
   *
   * @param name 바뀐 입력의 `name`
   * @param value 바뀐 값
   */
  function handleChangeForm(name: string, value: unknown) {
    setForm({ ...form, [name]: value });
    setFormError({ ...formError, [name]: "" });
  }

  /**
   * 가입 정보를 검사한다. 공통 검사 결과에 이 화면만의 검사를 더한다.
   *
   * @returns 검사 결과. 키는 필드 이름, 값은 오류 문구
   */
  function validateJoinForm() {
    // 공통 검사. 입력에 준 required, min, max를 검사함
    const error = validateForm(formRef);

    // 공통 검사를 통과한 아이디만 형식을 검사. 빈 값과 길이는 공통 검사가 이미 봄
    if (!error.userId && !/^[a-z0-9]+$/.test(form.userId ?? "")) {
      error.userId = "영문 소문자와 숫자만 입력해 주세요.";
    }

    // 비밀번호 확인이 비밀번호와 다른 경우. 칸끼리 비교하는 검사는 화면이 함
    if (!error.pwdConfirm && form.pwd !== form.pwdConfirm) {
      error.pwdConfirm = "비밀번호와 같게 입력해 주세요.";
    }

    return error;
  }

  /**
   * 저장을 누르면 검사하고, 오류가 없으면 저장한다.
   */
  function handleSave() {
    const error = validateJoinForm();
    setFormError(error);

    // 오류가 하나라도 있으면 저장하지 않음. 첫 번째 오류 칸으로는 입력이 알아서 옮겨 감
    if (Object.values(error).some(Boolean)) return;

    toast("저장했습니다.");
  }
  // @guide-end

  return (
    // @guide-start
    <div className="flex max-w-2xl flex-col gap-3">
      <Form ref={formRef} cols={2} onChange={handleChangeForm}>
        <FormRow>
          <Input
            name="userId"
            label="아이디"
            required
            min={12}
            max={60}
            placeholder="영문 소문자·숫자 4~20자"
            value={form.userId}
            error={formError.userId}
          />
        </FormRow>

        <FormRow>
          <InputPassword
            name="pwd"
            label="비밀번호"
            required
            min={24}
            max={60}
            autoComplete="new-password"
            value={form.pwd}
            error={formError.pwd}
          />
          <InputPassword
            name="pwdConfirm"
            label="비밀번호 확인"
            required
            autoComplete="new-password"
            value={form.pwdConfirm}
            error={formError.pwdConfirm}
          />
        </FormRow>
      </Form>

      <ButtonGroup align="right">
        <Button action="save" onClick={handleSave}>
          저장
        </Button>
      </ButtonGroup>
    </div>
    // @guide-end
  );
}
