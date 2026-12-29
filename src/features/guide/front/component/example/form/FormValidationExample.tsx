/**
 * 폼 입력 가이드의 공통 검사(Form ref, validateForm, 입력의 required·max·type·error) 예제를 정의한다.
 */
// @guide-start
import { useRef, useState } from "react";
import { Button, ButtonGroup } from "@/components/common/Button";
import {
  Checkbox,
  Form,
  FormRow,
  Input,
  InputPhone,
  Select,
  Switch,
  validateForm,
} from "@/components/common/form/Form";
import type {
  FormErrorType,
  FormHandleType,
  OptionType,
} from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";

/** 사용자. 칸은 모두 `?`로 선언해 비어 있을 수 있게 함 */
type UserType = {
  /** 이름 */
  userNm?: string;

  /** 이메일 */
  email?: string;

  /** 연락처 */
  telNo?: string;

  /** 역할 코드 */
  roleCd?: string;

  /** 권한 코드 목록 */
  authCdList?: string[];

  /** 사용 여부 */
  useYn?: string;
};

/** 사용자 입력의 처음 값. 기본값이 있는 칸만 적음 */
const INITIAL_USER_FORM: UserType = {
  useYn: "Y",
};

/** 역할 선택지 */
const ROLE_OPTION_LIST: OptionType[] = [
  { value: "ADMIN", label: "시스템 관리자" },
  { value: "OPER", label: "운영자" },
  { value: "VIEW", label: "조회 전용" },
];

/** 권한 선택지 */
const AUTH_OPTION_LIST: OptionType[] = [
  { value: "READ", label: "조회" },
  { value: "REGISTER", label: "등록" },
  { value: "UPDATE", label: "수정" },
  { value: "DELETE", label: "삭제" },
];

/** 사용 여부 선택지 */
const USE_YN_OPTION_LIST: OptionType[] = [
  { value: "Y", label: "사용" },
  { value: "N", label: "미사용" },
];
// @guide-end

/**
 * 저장을 누르면 공통 검사로 오류를 보여주는 사용자 입력 폼을 그린다.
 */
export function FormValidationExample() {
  // @guide-start
  const formRef = useRef<FormHandleType>(null);
  const [form, setForm] = useState<UserType>(INITIAL_USER_FORM);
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
   * 저장을 누르면 검사하고, 오류가 없으면 저장한다.
   */
  function handleSave() {
    // 공통 검사. 입력에 준 required, max, type을 검사함
    const error = validateForm(formRef);
    setFormError(error);

    // 오류가 하나라도 있으면 저장하지 않음. 첫 번째 오류 칸으로는 입력이 알아서 옮겨 감
    if (Object.values(error).some(Boolean)) return;

    toast("저장했습니다.");
  }

  /**
   * 초기화를 누르면 처음 값으로 되돌리고 오류를 지운다.
   */
  function handleReset() {
    setForm(INITIAL_USER_FORM);
    setFormError({});
  }
  // @guide-end

  return (
    // @guide-start
    <div className="flex max-w-2xl flex-col gap-3">
      <Form ref={formRef} cols={2} onChange={handleChangeForm}>
        <FormRow>
          <Input
            name="userNm"
            label="이름"
            required
            max={30}
            value={form.userNm}
            error={formError.userNm}
          />
          <Input
            name="email"
            label="이메일"
            type="email"
            required
            max={150}
            value={form.email}
            error={formError.email}
          />
        </FormRow>

        <FormRow>
          <InputPhone
            name="telNo"
            label="연락처"
            required
            value={form.telNo}
            error={formError.telNo}
          />
          <Select
            name="roleCd"
            label="역할"
            required
            placeholder="선택하세요"
            options={ROLE_OPTION_LIST}
            value={form.roleCd}
            error={formError.roleCd}
          />
        </FormRow>

        <FormRow>
          <Checkbox
            name="authCdList"
            label="권한"
            required
            multiple
            options={AUTH_OPTION_LIST}
            value={form.authCdList}
            error={formError.authCdList}
            full
          />
        </FormRow>

        <FormRow>
          <Switch
            name="useYn"
            label="사용 여부"
            options={USE_YN_OPTION_LIST}
            value={form.useYn}
          />
        </FormRow>
      </Form>

      <ButtonGroup align="right">
        <Button action="reset" onClick={handleReset}>
          초기화
        </Button>
        <Button action="save" onClick={handleSave}>
          저장
        </Button>
      </ButtonGroup>
    </div>
    // @guide-end
  );
}
