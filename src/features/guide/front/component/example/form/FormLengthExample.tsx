/**
 * 폼 입력 가이드의 글자 수 검사(Input·InputPassword·Textarea의 min·max) 예제를 정의한다.
 */
// @guide-start
import { useRef, useState } from "react";
import { Button, ButtonGroup } from "@/components/common/Button";
import {
  Form,
  FormRow,
  Input,
  InputPassword,
  Textarea,
  validateForm,
} from "@/components/common/form/Form";
import type {
  FormErrorType,
  FormHandleType,
} from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";

/** 게시글. 칸은 모두 `?`로 선언해 비어 있을 수 있게 함 */
type PostType = {
  /** 제목 */
  postTitle?: string;

  /** 글 비밀번호 */
  postPwd?: string;

  /** 내용 */
  postContent?: string;
};

/** 게시글 입력의 처음 값. 한도를 넘거나 모자란 값 */
const INITIAL_POST_FORM: PostType = {
  postTitle: "제목은 열 자까지만 됩니다",
  postPwd: "abc",
  postContent: "짧음",
};
// @guide-end

/**
 * 저장을 누르면 글자 수가 모자라거나 넘는 칸에 오류를 보여주는 게시글 폼을 그린다.
 */
export function FormLengthExample() {
  // @guide-start
  const formRef = useRef<FormHandleType>(null);
  const [form, setForm] = useState<PostType>(INITIAL_POST_FORM);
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
    const error = validateForm(formRef);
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
          {/* max 30byte → 10자 이하 */}
          <Input
            name="postTitle"
            label="제목"
            help="max 30byte → 10자 이하"
            required
            max={30}
            value={form.postTitle}
            error={formError.postTitle}
          />

          {/* min 12byte → 4자 이상, max 30byte → 10자 이하 */}
          <InputPassword
            name="postPwd"
            label="글 비밀번호"
            help="min 12byte → 4자 이상\nmax 30byte → 10자 이하"
            min={12}
            max={30}
            value={form.postPwd}
            error={formError.postPwd}
          />
        </FormRow>

        <FormRow>
          {/* min 30byte → 10자 이상, max 300byte → 100자 이하. max가 있어 글자 수를 보여줌 */}
          <Textarea
            name="postContent"
            label="내용"
            help="min 30byte → 10자 이상\nmax 300byte → 100자 이하"
            rows={3}
            min={30}
            max={300}
            value={form.postContent}
            error={formError.postContent}
            full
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
