/**
 * 컬러 레시피 화면(`/salon/consult/recipe`)을 정의한다.
 *
 * 염색약의 총량과 비율로 약제별 양을 계산하고, 시술 시간을 정해 타이머를 시작한다.
 */
import { useLocation } from "react-router";
import { Badge } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";
import { FormRow, InputNumber, Select } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";
import { Notice } from "@/components/common/Notice";
import { Page } from "@/components/layout/Page";
import InvalidAccess from "@/features/error/InvalidAccess";
import { ConsultEmpty } from "@/features/salon/consult/ConsultEmpty";
import { ConsultStep } from "@/features/salon/consult/ConsultStep";
import { ConsultTimerForm } from "@/features/salon/consult/ConsultTimerForm";
import type {
  ConsultDetailStateType,
  RecipeType,
} from "@/features/salon/consult/consultType";
import {
  getMixList,
  MAX_TOTAL_GRAM,
  MIN_TOTAL_GRAM,
} from "@/features/salon/consult/consultUtil";
import { useConsultForm } from "@/features/salon/consult/useConsultForm";

/** 1제와 2제 비율 선택지. 값은 1제를 1로 봤을 때 2제의 양 */
const OXID_RATIO_OPTION_LIST: OptionType[] = ["1", "1.5", "2"].map((value) => ({
  value,
  label: `1 : ${value}`,
}));

/** 산화제 농도 선택지 (%) */
const OXID_RATE_OPTION_LIST: OptionType[] = ["3", "6", "9"].map((value) => ({
  value,
  label: `${value}%`,
}));

/** `RecipeMix`의 props */
type RecipeMixProps = {
  /** 배합 */
  recipe: RecipeType;
};

/**
 * 약제별 양을 비율 막대와 목록으로 그린다.
 */
function RecipeMix({ recipe }: RecipeMixProps) {
  const mixList = getMixList(recipe);

  // 입력하는 중이라 아직 계산할 수 없음
  if (mixList.length === 0) {
    return (
      <Notice>
        총 배합량은 {MIN_TOTAL_GRAM}~{MAX_TOTAL_GRAM} g, 1제 비율은 0~100%
        범위에서 입력해 주세요.
      </Notice>
    );
  }

  const [baseMix, ashMix, oxidMix] = mixList;

  // 소수를 더하면 끝자리가 어긋날 수 있어 0.1 단위로 맞춤
  const firstGram = Math.round((baseMix.gram + ashMix.gram) * 10) / 10;

  return (
    <>
      <div
        aria-hidden="true"
        className="flex h-3.25 gap-0.75 overflow-hidden rounded-full"
      >
        {mixList.map(({ mixNm, gram, colorClass }) => (
          <span key={mixNm} className={colorClass} style={{ flexGrow: gram }} />
        ))}
      </div>

      <ul className="divide-y divide-border">
        {mixList.map(({ mixNm, description, gram, colorClass }) => (
          <li key={mixNm} className="flex items-center gap-3 py-4">
            <span className={`size-9.25 shrink-0 rounded-full ${colorClass}`} />
            <div className="min-w-0 flex-1">
              <b>{mixNm}</b>
              <p className="mt-0.5 text-small text-text-muted">{description}</p>
            </div>
            <span className="shrink-0 text-xl number-text">{gram} g</span>
          </li>
        ))}
      </ul>

      <Notice>
        <p className="flex justify-between gap-3 text-body">
          <span>
            1제 {firstGram} g + 2제 {oxidMix.gram} g
          </span>
          <b className="shrink-0">총 {recipe.totalGram} g</b>
        </p>
      </Notice>
    </>
  );
}

/**
 * 컬러 레시피 화면을 그린다.
 */
export default function ConsultRecipe() {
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
        <Card
          title={form.styleNm}
          extra={<Badge color="primary">배합 계산기</Badge>}
        >
          <FormRow>
            <InputNumber
              name="totalGram"
              label="총 배합량 (g)"
              required
              size="lg"
              scale={0}
              min={MIN_TOTAL_GRAM}
              max={MAX_TOTAL_GRAM}
              value={form.totalGram}
              error={formError.totalGram}
            />
            <InputNumber
              name="baseRate"
              label="1제 중 8-NB (%)"
              required
              size="lg"
              scale={0}
              min={0}
              max={100}
              value={form.baseRate}
              error={formError.baseRate}
            />
          </FormRow>

          <FormRow>
            <Select
              name="oxidRatio"
              label="1제와 2제 비율"
              required
              size="lg"
              options={OXID_RATIO_OPTION_LIST}
              value={String(form.oxidRatio ?? "")}
              error={formError.oxidRatio}
            />
            <Select
              name="oxidRate"
              label="산화제 농도"
              required
              size="lg"
              options={OXID_RATE_OPTION_LIST}
              value={String(form.oxidRate ?? "")}
              error={formError.oxidRate}
            />
          </FormRow>

          <RecipeMix recipe={form} />

          <p className="mt-4 text-small text-text-muted">
            제품별 수치는 0.1 g 단위로 표시해요.
          </p>
        </Card>
      </ConsultTimerForm>
    </Page>
  );
}
