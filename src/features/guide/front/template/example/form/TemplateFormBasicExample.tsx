/**
 * 입력 화면 템플릿의 기본 예제(폼 입력 전부 + 아래 고정 버튼)를 정의한다.
 */
// @guide-start
import { useRef, useState } from "react";
import {
  Checkbox,
  DatePicker,
  DateRangePicker,
  Form,
  FormRow,
  Input,
  InputNumber,
  InputPassword,
  InputPhone,
  Radio,
  Select,
  Switch,
  Textarea,
  validateForm,
} from "@/components/common/form/Form";
import type {
  DateRangeValueType,
  FormErrorType,
  FormHandleType,
  OptionType,
} from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";
import { Page } from "@/components/layout/Page";

/** 사용자. 칸은 모두 `?`로 선언해 비어 있을 수 있게 함 */
type UserType = {
  /** 아이디 */
  userId?: string;

  /** 비밀번호 */
  password?: string;

  /** 이름 */
  userNm?: string;

  /** 이메일 */
  email?: string;

  /** 연락처 */
  telNo?: string;

  /** 입사일 */
  joinDt?: string;

  /** 부서 코드 */
  deptCd?: string;

  /** 담당 업무 코드 목록 */
  jobCdList?: string[];

  /** 월 사용 한도 금액 */
  limitAmt?: number | null;

  /** 사용자 구분 코드 */
  userTypeCd?: string;

  /** 사용 여부 */
  useYn?: string | null;

  /** 계정 사용 기간 */
  usePeriod?: DateRangeValueType;

  /** 권한 코드 목록 */
  authCdList?: string[];

  /** 메모 */
  memo?: string;
};

/** 사용자 입력의 처음 값. 기본값이 있는 칸만 적음 */
const INITIAL_USER_FORM: UserType = {
  userTypeCd: "INNER",
  useYn: "Y",
};

/** 부서 선택지 */
const DEPT_OPTION_LIST: OptionType[] = [
  { value: "OPER", label: "운영팀" },
  { value: "SALES", label: "영업팀" },
  { value: "DEV", label: "개발팀" },
];

/** 담당 업무 선택지 */
const JOB_OPTION_LIST: OptionType[] = [
  { value: "ORDER", label: "주문" },
  { value: "DELIVERY", label: "배송" },
  { value: "SETTLE", label: "정산" },
  { value: "CS", label: "고객 응대" },
];

/** 사용자 구분 선택지 */
const USER_TYPE_OPTION_LIST: OptionType[] = [
  { value: "INNER", label: "내부" },
  { value: "OUTER", label: "외부" },
];

/** 사용 여부 선택지. 첫 번째가 켜짐 */
const USE_YN_OPTION_LIST: OptionType[] = [
  { value: "Y", label: "사용" },
  { value: "N", label: "미사용" },
];

/** 권한 선택지 */
const AUTH_OPTION_LIST: OptionType[] = [
  { value: "READ", label: "조회" },
  { value: "REGISTER", label: "등록" },
  { value: "UPDATE", label: "수정" },
  { value: "DELETE", label: "삭제" },
];
// @guide-end

/**
 * 폼 입력을 줄로 배치하고 아래에 취소·저장 버튼을 고정한 사용자 등록 화면을 그린다.
 */
export function TemplateFormBasicExample() {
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
    // 공통 검사. 입력에 준 required, min, max, type을 검사함
    const error = validateForm(formRef);
    setFormError(error);

    // 오류가 하나라도 있으면 저장하지 않음. 첫 번째 오류 칸으로는 입력이 알아서 옮겨 감
    if (Object.values(error).some(Boolean)) return;

    toast("저장했습니다.");
  }

  /**
   * 취소를 누르면 이전 화면으로 돌아간다.
   */
  function handleCancel() {
    toast("이전 화면으로 돌아갑니다.");
  }
  // @guide-end

  return (
    // @guide-start
    <Page
      footerButtons={[
        {
          id: "cancel",
          label: "취소",
          action: "cancel",
          onClick: handleCancel,
        },
        { id: "save", label: "저장", action: "save", onClick: handleSave },
      ]}
    >
      <Form ref={formRef} onChange={handleChangeForm}>
        {/* 글자 입력. 입력마다 1칸 */}
        <FormRow>
          <Input
            name="userId"
            label="아이디"
            required
            max={60}
            value={form.userId}
            error={formError.userId}
          />
          <InputPassword
            name="password"
            label="비밀번호"
            required
            min={24}
            max={60}
            value={form.password}
            error={formError.password}
          />
          <Input
            name="userNm"
            label="이름"
            required
            max={30}
            value={form.userNm}
            error={formError.userNm}
          />
        </FormRow>

        {/* 형식이 정해진 값과 날짜 */}
        <FormRow>
          <Input
            name="email"
            label="이메일"
            type="email"
            max={150}
            value={form.email}
            error={formError.email}
          />
          <InputPhone
            name="telNo"
            label="연락처"
            value={form.telNo}
            error={formError.telNo}
          />
          <DatePicker
            name="joinDt"
            label="입사일"
            required
            value={form.joinDt}
            error={formError.joinDt}
          />
        </FormRow>

        {/* 고르는 값과 숫자 */}
        <FormRow>
          <Select
            name="deptCd"
            label="부서"
            required
            placeholder="선택하세요"
            options={DEPT_OPTION_LIST}
            value={form.deptCd}
            error={formError.deptCd}
          />
          <Select
            name="jobCdList"
            label="담당 업무"
            multiple
            placeholder="선택하세요"
            options={JOB_OPTION_LIST}
            value={form.jobCdList}
            error={formError.jobCdList}
          />
          <InputNumber
            name="limitAmt"
            label="월 사용 한도(원)"
            min={0}
            max={10000000}
            value={form.limitAmt}
            error={formError.limitAmt}
          />
        </FormRow>

        {/* 선택지가 적은 값. 라디오와 스위치도 1칸 */}
        <FormRow>
          <Radio
            name="userTypeCd"
            label="사용자 구분"
            options={USER_TYPE_OPTION_LIST}
            value={form.userTypeCd}
            error={formError.userTypeCd}
          />
          <Switch
            name="useYn"
            label="사용 여부"
            options={USE_YN_OPTION_LIST}
            value={form.useYn}
            error={formError.useYn}
          />
        </FormRow>

        {/* 기간은 기본 2칸. 입력칸은 날짜 두 개가 들어가는 폭 */}
        <FormRow>
          <DateRangePicker
            name="usePeriod"
            label="계정 사용 기간"
            required
            maxDays={365}
            value={form.usePeriod}
            error={formError.usePeriod}
          />
        </FormRow>

        {/* 선택지가 많은 체크박스와 긴 글은 한 줄을 다 씀 */}
        <FormRow>
          <Checkbox
            name="authCdList"
            label="권한"
            required
            multiple
            full
            options={AUTH_OPTION_LIST}
            value={form.authCdList}
            error={formError.authCdList}
          />
        </FormRow>

        <FormRow>
          <Textarea
            name="memo"
            label="메모"
            max={1500}
            full
            value={form.memo}
            error={formError.memo}
          />
        </FormRow>
      </Form>
    </Page>
    // @guide-end
  );
}
