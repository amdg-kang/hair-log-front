/**
 * 고객 상담 화면(`/salon/consult/detail`)을 정의한다.
 *
 * 제안할 스타일을 보여주며 희망 컬러, 모발 상태, 고객 요청을 기록한다. 기록은 입력할 때마다 저장한다.
 */
import { useLocation, useNavigate } from "react-router";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { Form, FormRow, Select, Textarea } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";
import { Notice } from "@/components/common/Notice";
import { toast } from "@/components/common/toast/Toast";
import { Page, PageColumns } from "@/components/layout/Page";
import { saveConsult } from "@/features/salon/consult/consultApi";
import { ConsultEmpty } from "@/features/salon/consult/ConsultEmpty";
import { ConsultStep } from "@/features/salon/consult/ConsultStep";
import { ConsultStyle } from "@/features/salon/consult/ConsultStyle";
import type {
  ConsultDetailStateType,
  PrevRecipeType,
} from "@/features/salon/consult/consultType";
import {
  DAMAGE_NM,
  isColorService,
} from "@/features/salon/consult/consultUtil";
import { useConsultForm } from "@/features/salon/consult/useConsultForm";
import { formatDateLong } from "@/utils/dateUtil";

/** 희망 컬러 선택지 */
const STYLE_OPTION_LIST: OptionType[] = [
  "애쉬 브라운",
  "내추럴 브라운",
  "모카 브라운",
].map((styleNm) => ({ value: styleNm, label: styleNm }));

/** 모발 상태 선택지 */
const DAMAGE_OPTION_LIST: OptionType[] = Object.entries(DAMAGE_NM).map(
  ([value, label]) => ({ value, label }),
);

/** 스타일의 부위별 설명 */
const STYLE_POINT_LIST = [
  { label: "앞머리", text: "이마가 살짝 보이도록 얇게 내려요." },
  { label: "옆선", text: "광대 아래부터 얼굴을 따라 가볍게 층을 내요." },
  { label: "뒷머리", text: "정수리에 볼륨을 주고 목선은 안으로 말아요." },
];

/**
 * 날짜를 연도와 요일 없이 보여준다.
 *
 * @param value 날짜 (`yyyyMMdd`)
 * @returns 표시용 문자열 (예: `11월 11일`)
 */
function formatVisitDate(value?: string) {
  return formatDateLong(value, false).replace(/ \(.\)$/, "");
}

/**
 * 고객 상담 화면을 그린다.
 */
export default function ConsultDetail() {
  const state = useLocation().state as ConsultDetailStateType | null;
  const navigate = useNavigate();
  const {
    formRef,
    form,
    formError,
    isSaved,
    handleChangeForm,
    validateConsultForm,
  } = useConsultForm(state?.reservationNo);

  // 상담 기록을 받는 중
  if (!form) return <Page>{null}</Page>;

  const { reservationNo, serviceCd, statusCd, prevRecipe } = form;

  // 오늘 남은 예약이 없거나 그 사이 예약이 취소됨
  if (reservationNo === undefined) {
    return (
      <Page>
        <ConsultEmpty />
      </Page>
    );
  }

  const isColor = isColorService(serviceCd);
  const consultState: ConsultDetailStateType = { reservationNo };

  /**
   * 다음 단계 버튼의 글자와 갈 화면을 고른다.
   *
   * @returns 다음 단계
   * - `label`: 버튼 글자
   * - `url`: 갈 화면 URL
   */
  function getNextStep() {
    // 이미 시술을 시작함
    if (statusCd === "PROGRESS") {
      return { label: "시술 타이머 보기", url: "/salon/timer/list" };
    }

    // 시술이 끝나 배합이나 설정을 바꿀 일이 없음
    if (statusCd === "DONE") {
      return { label: "홈케어 카드 보기", url: "/salon/consult/homecare" };
    }

    // 배합은 염색에만 있음
    if (isColor) return { label: "배합 설정", url: "/salon/consult/recipe" };

    return { label: "시술 설정", url: "/salon/consult/setting" };
  }

  const nextStep = getNextStep();

  /**
   * 다음 단계를 누르면 검사하고, 오류가 없으면 그 화면으로 간다.
   */
  function handleClickNext() {
    // 오류가 있는 값은 저장되지 않았으므로 옮기면 사라짐
    if (Object.values(validateConsultForm()).some(Boolean)) return;

    navigate(nextStep.url, { state: consultState });
  }

  /**
   * 지난 배합 불러오기를 누르면 지난 방문의 배합으로 바꾸고 컬러 레시피로 간다.
   *
   * @param prev 지난 방문의 배합
   */
  async function handleClickPrevRecipe(prev: PrevRecipeType) {
    const { visitDt, ...recipe } = prev;

    // 고객 요청이 너무 길면 저장할 수 없음
    if (Object.values(validateConsultForm()).some(Boolean)) return;

    await saveConsult({ ...form, ...recipe });
    navigate("/salon/consult/recipe", { state: consultState });
    toast(`${formatVisitDate(visitDt)}의 ${recipe.styleNm} 배합을 불러왔어요.`);
  }

  return (
    <Page
      subtitle={`${form.customerNm} 님 · ${formatDateLong(form.reservationDt)} · ${form.serviceNm}`}
    >
      <ConsultStep consult={form} step="consult" />

      <PageColumns
        side={
          <Card
            title="상담 기록"
            extra={
              <Badge color={isSaved ? "success" : "warning"}>
                {isSaved ? "자동 저장" : "저장 안 됨"}
              </Badge>
            }
          >
            <Form ref={formRef} cols={1} onChange={handleChangeForm}>
              {/* 희망 컬러는 염색에만 있음 */}
              {isColor && (
                <FormRow>
                  <Select
                    name="styleNm"
                    label="희망 컬러"
                    required
                    size="lg"
                    options={STYLE_OPTION_LIST}
                    value={form.styleNm}
                    error={formError.styleNm}
                  />
                </FormRow>
              )}

              <FormRow>
                <Select
                  name="damageCd"
                  label="모발 상태"
                  required
                  size="lg"
                  options={DAMAGE_OPTION_LIST}
                  value={form.damageCd}
                  error={formError.damageCd}
                />
              </FormRow>

              <FormRow>
                <Textarea
                  name="requestMemo"
                  label="고객 요청"
                  max={1500}
                  size="lg"
                  rows={3}
                  placeholder="고객 요청과 스타일 상담 메모"
                  value={form.requestMemo}
                  error={formError.requestMemo}
                />
              </FormRow>
            </Form>

            {/* 전에 염색한 적이 있는 고객만 지난 배합을 보여줌 */}
            {isColor && prevRecipe && (
              <Notice className="mb-4">
                <b className="block text-body">
                  지난 방문 · {formatVisitDate(prevRecipe.visitDt)}
                </b>
                <p className="mt-2">
                  {prevRecipe.styleNm} {prevRecipe.totalGram} g · 밀본 8-NB +
                  8-MT
                </p>

                {/* 시술을 시작한 뒤에는 배합을 바꾸지 않음 */}
                {statusCd === "CONFIRMED" && (
                  <Button
                    size="lg"
                    icon="arrow-left"
                    className="mt-3 w-full"
                    onClick={() => handleClickPrevRecipe(prevRecipe)}
                  >
                    지난 배합 불러오기
                  </Button>
                )}
              </Notice>
            )}

            <Button
              variant="fill"
              size="lg"
              icon="arrow-right"
              className="w-full"
              onClick={handleClickNext}
            >
              {nextStep.label}
            </Button>
          </Card>
        }
      >
        <Card
          title="스타일 미리보기"
          extra={<Badge color="primary">AI 제안 예시</Badge>}
        >
          <ConsultStyle />
          <dl className="mt-5 flex flex-col gap-4.5 border-t border-border pt-5 text-sm">
            {STYLE_POINT_LIST.map(({ label, text }) => (
              <div key={label} className="flex gap-3">
                <dt className="w-13.5 shrink-0 font-bold text-primary-ink">
                  {label}
                </dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-small text-text-muted">
            세 방향 이미지는 가상 모델로 만든 상담용 예시예요.
          </p>
        </Card>
      </PageColumns>
    </Page>
  );
}
