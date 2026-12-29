/**
 * 상담부터 홈케어까지의 진행 단계를 정의한다. 상담, 배합·설정, 홈케어 화면의 맨 위에 둔다.
 */
import { Fragment } from "react";
import { useNavigate } from "react-router";
import { Card } from "@/components/common/Card";
import { Icon } from "@/components/common/Icon";
import type {
  ConsultDetailStateType,
  ConsultType,
} from "@/features/salon/consult/consultType";
import { isColorService } from "@/features/salon/consult/consultUtil";

/** 진행 단계. `consult` 상담, `recipe` 배합·설정, `timer` 시술, `homecare` 홈케어 */
export type ConsultStepType = "consult" | "recipe" | "timer" | "homecare";

/** 단계 하나 */
type StepItemType = {
  /** 단계 */
  step: ConsultStepType;

  /** 단계 이름 */
  label: string;

  /** 단계의 화면 URL */
  url: string;
};

/** `ConsultStep`의 props */
type ConsultStepProps = {
  /** 상담 기록. 고객과 시술을 보여줌 */
  consult: ConsultType;

  /** 지금 단계 */
  step: ConsultStepType;
};

/**
 * 고객, 시술과 진행 단계를 그린다. 지난 단계를 누르면 그 화면으로 간다.
 */
export function ConsultStep({ consult, step }: ConsultStepProps) {
  const navigate = useNavigate();
  const { reservationNo, customerNm, serviceCd, serviceNm } = consult;
  const isColor = isColorService(serviceCd);
  const stepList: StepItemType[] = [
    { step: "consult", label: "상담", url: "/salon/consult/detail" },
    {
      step: "recipe",
      label: isColor ? "배합" : "설정",
      url: isColor ? "/salon/consult/recipe" : "/salon/consult/setting",
    },
    { step: "timer", label: "시술", url: "/salon/timer/list" },
    { step: "homecare", label: "홈케어", url: "/salon/consult/homecare" },
  ];
  const currentIndex = stepList.findIndex((item) => item.step === step);

  /**
   * 지난 단계의 화면으로 간다.
   *
   * @param url 화면 URL
   */
  function moveToStep(url: string) {
    // 조회한 상담 기록에는 번호가 늘 있음. 타입에서만 없을 수 있음
    if (reservationNo === undefined) return;

    const state: ConsultDetailStateType = { reservationNo };

    navigate(url, { state });
  }

  return (
    <Card>
      <div className="-m-1.5 flex items-center justify-between gap-1 lg:-m-2 lg:gap-3">
        {/* 모바일은 폭이 좁아 단계만 둠. 고객과 시술은 제목 아래에 있음 */}
        <p className="mr-12 hidden min-w-0 items-baseline gap-2.5 lg:flex">
          <b className="truncate">{customerNm} 님</b>
          <span className="shrink-0 text-small text-text-muted">
            {serviceNm}
          </span>
        </p>

        {stepList.map((item, i) => {
          const isCurrent = i === currentIndex;

          // 시술이 끝나면 앞 단계로 돌아갈 수 없음
          const canMove = i < currentIndex && step !== "homecare";

          return (
            <Fragment key={item.step}>
              {/* 첫 단계 앞에는 화살표를 두지 않음 */}
              {i > 0 && (
                <Icon
                  name="chevron-right"
                  size="sm"
                  className="shrink-0 text-text-subtle"
                />
              )}

              <button
                type="button"
                disabled={!canMove}
                aria-current={isCurrent ? "step" : undefined}
                className={`flex min-h-9 shrink-0 items-center gap-1.5 text-xs lg:gap-2 lg:text-sm ${isCurrent ? "font-bold text-primary-ink" : "text-text-muted enabled:hover:text-primary-ink"}`}
                onClick={() => moveToStep(item.url)}
              >
                <span
                  className={`grid size-5.5 place-items-center rounded-full text-xs font-bold lg:size-6.5 ${isCurrent ? "bg-primary text-white" : "bg-primary-soft text-primary-ink"}`}
                >
                  {/* 지난 단계는 번호 대신 완료 표시 */}
                  {i < currentIndex ? (
                    <Icon name="check" size="xs" strokeWidth={3} />
                  ) : (
                    i + 1
                  )}
                </span>
                {item.label}
              </button>
            </Fragment>
          );
        })}
      </div>
    </Card>
  );
}
