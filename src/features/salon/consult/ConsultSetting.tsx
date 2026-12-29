/**
 * 시술 설정 화면(`/salon/consult/setting`)을 정의한다.
 *
 * 염색이 아닌 시술의 스타일과 고객 요청을 확인하고, 시술 시간을 정해 타이머를 시작한다.
 */
import { useLocation } from "react-router";
import { Card } from "@/components/common/Card";
import { Page } from "@/components/layout/Page";
import InvalidAccess from "@/features/error/InvalidAccess";
import { ConsultEmpty } from "@/features/salon/consult/ConsultEmpty";
import { ConsultStep } from "@/features/salon/consult/ConsultStep";
import { ConsultStyle } from "@/features/salon/consult/ConsultStyle";
import { ConsultTimerForm } from "@/features/salon/consult/ConsultTimerForm";
import type { ConsultDetailStateType } from "@/features/salon/consult/consultType";
import { useConsultForm } from "@/features/salon/consult/useConsultForm";

/**
 * 시술 설정 화면을 그린다.
 */
export default function ConsultSetting() {
  const state = useLocation().state as ConsultDetailStateType | null;
  const { formRef, form, formError, handleChangeForm, validateConsultForm } =
    useConsultForm(state?.reservationNo);

  // 주소를 직접 쳐서 들어오면 넘겨받은 값이 없음
  if (!state?.reservationNo) return <InvalidAccess />;

  // 상담 기록을 받는 중
  if (!form) return <Page>{null}</Page>;

  // 그 사이 예약이 취소됨
  if (form.reservationNo === undefined) {
    return (
      <Page>
        <ConsultEmpty />
      </Page>
    );
  }

  return (
    <Page subtitle={`${form.customerNm} 님 · ${form.serviceNm}`}>
      <ConsultStep consult={form} step="recipe" />

      <ConsultTimerForm
        formRef={formRef}
        consult={form}
        formError={formError}
        onChange={handleChangeForm}
        onValidate={validateConsultForm}
      >
        <Card title={form.serviceNm}>
          <ConsultStyle />

          {/* 직접 줄을 바꿔 적은 요청은 그대로 보여줌 */}
          <p className="mt-5 whitespace-pre-line">
            {form.requestMemo || "기록한 요청이 없어요."}
          </p>
        </Card>
      </ConsultTimerForm>
    </Page>
  );
}
