/**
 * 홈케어 카드 화면(`/salon/consult/homecare`)을 정의한다.
 *
 * 시술이 끝난 고객에게 전할 관리 방법과 다음 방문일을 정하고, 고객용 카드로 저장한다.
 */
import { useLocation, useNavigate } from "react-router";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { Form, FormRow, Select, Textarea } from "@/components/common/form/Form";
import { Icon } from "@/components/common/Icon";
import { Notice } from "@/components/common/Notice";
import { toast } from "@/components/common/toast/Toast";
import { Page, PageColumns } from "@/components/layout/Page";
import InvalidAccess from "@/features/error/InvalidAccess";
import { ConsultEmpty } from "@/features/salon/consult/ConsultEmpty";
import { ConsultStep } from "@/features/salon/consult/ConsultStep";
import { ConsultStyle } from "@/features/salon/consult/ConsultStyle";
import type { ConsultDetailStateType } from "@/features/salon/consult/consultType";
import {
  downloadHomecareCard,
  getRevisitDt,
  getStyleText,
  HOMECARE_MEMO_LIST,
  REVISIT_DAY_OPTION_LIST,
} from "@/features/salon/consult/consultUtil";
import { useConsultForm } from "@/features/salon/consult/useConsultForm";
import { ROUTES } from "@/router/routes";
import { formatDateLong } from "@/utils/dateUtil";

/**
 * 홈케어 카드 화면을 그린다.
 */
export default function ConsultHomecare() {
  const state = useLocation().state as ConsultDetailStateType | null;
  const navigate = useNavigate();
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

  /**
   * 입력값을 검사하고, 오류가 없으면 다른 화면으로 간다.
   *
   * @param url 화면 URL
   */
  function moveToScreen(url: string) {
    // 오류가 있는 값은 저장되지 않았으므로 옮기면 사라짐
    if (Object.values(validateConsultForm()).some(Boolean)) return;

    navigate(url, { state });
  }

  /**
   * 고객용 카드 저장을 누르면 검사하고, 오류가 없으면 카드를 파일로 내려받는다.
   */
  async function handleDownloadCard() {
    // 오류가 있으면 카드에 잘못된 값이 들어감
    if (Object.values(validateConsultForm()).some(Boolean)) return;

    await downloadHomecareCard(form ?? {});
    toast("고객 전용 관리 카드를 저장했어요.");
  }

  return (
    <Page subtitle={`${form.customerNm} 님 · ${form.serviceNm}`}>
      <ConsultStep consult={form} step="homecare" />

      <Form ref={formRef} cols={1} onChange={handleChangeForm}>
        <PageColumns
          side={
            <Card title="고객에게 전달">
              <p className="mb-4 flex justify-between gap-3">
                받는 분<b>{form.customerNm} 님</b>
              </p>

              <FormRow>
                <Select
                  name="revisitDay"
                  label="재방문 알림"
                  required
                  size="lg"
                  options={REVISIT_DAY_OPTION_LIST}
                  value={String(form.revisitDay ?? "")}
                  error={formError.revisitDay}
                />
              </FormRow>

              <Notice>
                권장 방문일
                <b className="mt-1 block text-base">
                  {formatDateLong(getRevisitDt(form))}
                </b>
              </Notice>

              <p className="my-4 flex items-center gap-2.5 text-small text-text-muted">
                <Icon name="lock" size="lg" className="shrink-0" />
                약제 배합과 내부 상담 메모는 고객 화면에 표시하지 않아요.
              </p>

              <div className="flex flex-col gap-3">
                <Button
                  variant="fill"
                  size="lg"
                  icon="eye"
                  onClick={() => moveToScreen(ROUTES.CUSTOMER_HAIR_LOG)}
                >
                  고객 화면 미리보기
                </Button>
                <Button
                  action="download"
                  size="lg"
                  onClick={handleDownloadCard}
                >
                  고객용 카드 저장
                </Button>
                <Button
                  size="lg"
                  icon="image"
                  onClick={() => moveToScreen("/salon/portfolio/edit")}
                >
                  포트폴리오 만들기
                </Button>
              </div>
            </Card>
          }
        >
          <Card
            title="오늘의 스타일"
            extra={<Badge color="primary">{getStyleText(form)}</Badge>}
          >
            <ConsultStyle />

            <div className="mt-5">
              {HOMECARE_MEMO_LIST.map(({ name, label }) => (
                <FormRow key={name}>
                  <Textarea
                    name={name}
                    label={label}
                    max={750}
                    size="lg"
                    rows={2}
                    value={form[name]}
                    error={formError[name]}
                  />
                </FormRow>
              ))}
            </div>
          </Card>
        </PageColumns>
      </Form>
    </Page>
  );
}
