/**
 * 상담 기록을 받아 입력값으로 두고, 바뀔 때마다 저장하는 훅을 제공한다.
 *
 * 고객 상담, 컬러 레시피, 시술 설정, 홈케어 카드가 같은 상담 기록을 고치므로 함께 쓴다.
 */
import { useEffect, useRef, useState } from "react";
import { validateForm } from "@/components/common/form/Form";
import type {
  FormErrorType,
  FormHandleType,
} from "@/components/common/form/Form";
import { getConsult, saveConsult } from "@/features/salon/consult/consultApi";
import type { ConsultType } from "@/features/salon/consult/consultType";

/** 선택 입력으로 고르는 숫자 필드. 선택지의 값은 문자열이라 숫자로 바꿔 넣음 */
const NUMBER_SELECT_NAME_LIST = ["oxidRatio", "oxidRate", "revisitDay"];

/**
 * 상담 기록을 입력값으로 쓴다.
 *
 * @param reservationNo 예약 번호. 없으면 오늘 아직 상담하지 않은 첫 예약
 * @returns 입력값과 처리 함수
 * - `formRef`: `Form`에 넘길 ref
 * - `form`: 입력값. 받기 전에는 `undefined`, 상담할 예약이 없으면 빈 객체
 * - `formError`: 필드 이름별 오류 문구
 * - `isSaved`: 지금 입력값을 저장했는지 여부. 잘못된 값이 있으면 `false`
 * - `handleChangeForm`: `Form`의 `onChange`에 넘길 함수
 * - `validateConsultForm`: 입력값을 검사해 오류를 보여주고, 그 결과를 돌려주는 함수
 */
export function useConsultForm(reservationNo?: number) {
  const formRef = useRef<FormHandleType>(null);
  const [form, setForm] = useState<ConsultType>();
  const [formError, setFormError] = useState<FormErrorType>({});
  const [isSaved, setIsSaved] = useState(true);

  // 서버와 같은 입력값. 받은 직후와 저장한 뒤에 다시 저장하지 않게 견줌
  const savedFormRef = useRef<ConsultType>(undefined);

  useEffect(() => {
    let isIgnored = false;

    /**
     * 상담 기록을 받는다.
     */
    async function loadConsult() {
      const response = await getConsult(reservationNo);

      // 받는 동안 다른 예약으로 바뀌었으면 버림
      if (isIgnored) return;

      savedFormRef.current = response.data;
      setForm(response.data);
      setFormError({});
    }

    void loadConsult();

    return () => {
      isIgnored = true;
    };
  }, [reservationNo]);

  useEffect(() => {
    /**
     * 입력값에 오류가 없으면 저장한다. 오류는 버튼을 누를 때 보여주므로 여기서는 저장만 건너뛴다.
     *
     * @param consult 저장할 상담 기록
     */
    async function saveForm(consult: ConsultType) {
      const hasError = Object.values(validateForm(formRef)).some(Boolean);

      setIsSaved(!hasError);

      // 길이나 범위를 넘은 값은 저장할 수 없음
      if (hasError) return;

      savedFormRef.current = consult;
      await saveConsult(consult);
    }

    // 아직 받지 못했거나 바뀐 값이 없음
    if (!form || form === savedFormRef.current) return;

    void saveForm(form);
  }, [form]);

  /**
   * 입력값이 바뀌면 값을 넣고, 고친 칸의 오류를 지운다.
   *
   * @param name 바뀐 입력의 `name`
   * @param value 바뀐 값
   */
  function handleChangeForm(name: string, value: unknown) {
    const nextValue = NUMBER_SELECT_NAME_LIST.includes(name)
      ? Number(value)
      : value;

    setForm({ ...form, [name]: nextValue });
    setFormError({ ...formError, [name]: "" });
  }

  /**
   * 입력값을 검사하고 오류를 보여준다.
   *
   * @returns 검사 결과. 키는 필드 이름, 값은 오류 문구
   */
  function validateConsultForm() {
    const error = validateForm(formRef);
    setFormError(error);

    return error;
  }

  return {
    formRef,
    form,
    formError,
    isSaved,
    handleChangeForm,
    validateConsultForm,
  };
}
