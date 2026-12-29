/**
 * 컬러 레시피와 시술 설정이 함께 쓰는 입력 폼을 정의한다.
 *
 * 왼쪽에는 화면마다 다른 내용을, 오른쪽에는 시술 시간과 타이머 시작 버튼을 둔다.
 */
import type { ReactNode, Ref } from "react";
import { useNavigate } from "react-router";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { Form, FormRow, InputNumber } from "@/components/common/form/Form";
import type {
  FormErrorType,
  FormHandleType,
} from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";
import { loadMenuList } from "@/components/layout/menuStore";
import { PageColumns } from "@/components/layout/Page";
import type {
  ConsultDetailStateType,
  ConsultType,
} from "@/features/salon/consult/consultType";
import {
  DAMAGE_NM,
  getTotalMin,
  isColorService,
} from "@/features/salon/consult/consultUtil";
import { addTimer } from "@/features/salon/timer/timerApi";
import {
  loadTimerList,
  useTimerStore,
} from "@/features/salon/timer/timerStore";
import { findEmptySeatNo } from "@/features/salon/timer/timerUtil";

/** `ConsultTimerForm`의 props */
type ConsultTimerFormProps = {
  /** 공통 검사에 쓸 ref */
  formRef: Ref<FormHandleType>;

  /** 상담 기록의 입력값 */
  consult: ConsultType;

  /** 필드 이름별 오류 문구 */
  formError: FormErrorType;

  /** 입력값이 바뀔 때. 바뀐 입력의 `name`과 바뀐 값을 받음 */
  onChange: (name: string, value: unknown) => void;

  /** 타이머를 시작하기 전에 입력값을 검사함. 검사 결과를 돌려줌 */
  onValidate: () => FormErrorType;

  /** 왼쪽에 둘 카드 */
  children: ReactNode;
};

/**
 * 시술 시간을 입력받고 타이머를 시작하는 폼을 그린다.
 */
export function ConsultTimerForm({
  formRef,
  consult,
  formError,
  onChange,
  onValidate,
  children,
}: ConsultTimerFormProps) {
  const navigate = useNavigate();

  // 1초마다 바뀌는 목록 대신 빈 좌석만 읽어 폼이 매초 다시 그려지지 않게 함
  const emptySeatNo = useTimerStore((state) =>
    findEmptySeatNo(state.timerList),
  );
  const isLoaded = useTimerStore((state) => state.isLoaded);
  const { reservationNo, serviceCd, damageCd = "LV3", statusCd } = consult;
  const isColor = isColorService(serviceCd);
  const isConfirmed = statusCd === "CONFIRMED";
  const canAddTimer = isConfirmed && isLoaded && emptySeatNo !== undefined;
  const isFull = isConfirmed && isLoaded && emptySeatNo === undefined;

  /**
   * 같은 예약의 다른 상담 화면으로 간다.
   *
   * @param url 화면 URL
   */
  function moveToConsult(url: string) {
    // 조회한 상담 기록에는 번호가 늘 있음. 타입에서만 없을 수 있음
    if (reservationNo === undefined) return;

    const state: ConsultDetailStateType = { reservationNo };

    navigate(url, { state });
  }

  /**
   * 타이머 시작을 누르면 빈 좌석에 타이머를 추가하고 시술 타이머로 간다.
   */
  async function handleAddTimer() {
    // Enter로도 불리므로, 시작할 수 없는 예약이거나 빈 좌석이 없으면 여기서도 막음
    if (!canAddTimer) return;

    // 오류가 하나라도 있으면 시작하지 않음
    if (Object.values(onValidate()).some(Boolean)) return;

    // 열처리는 염색에만 있음
    const heatMin = isColor ? (consult.heatMin ?? 0) : 0;
    const totalSec = (consult.workMin ?? 0) * 60;

    await addTimer({
      reservationNo,
      seatNo: emptySeatNo,
      customerNm: consult.customerNm,
      serviceNm: consult.serviceNm,
      stepNm: isColor ? "자연 방치" : "시술",
      nextStepNm: heatMin > 0 ? `열처리 ${heatMin}분` : "시술 완료",
      heatMin,
      totalSec,
      remainSec: totalSec,
    });

    // 메뉴의 타이머 건수도 함께 바뀜
    await Promise.all([loadTimerList(), loadMenuList()]);
    navigate("/salon/timer/list");
    toast(`${emptySeatNo}번 타이머를 시작했어요.`);
  }

  return (
    <Form
      ref={formRef}
      cols={2}
      colsMO={2}
      onChange={onChange}
      onSubmit={handleAddTimer}
    >
      <PageColumns
        side={
          <Card title="시술 시간">
            <p className="mb-4 flex justify-between gap-3">
              모발 상태<b>{DAMAGE_NM[damageCd]}</b>
            </p>

            <FormRow>
              <InputNumber
                name="workMin"
                label={isColor ? "자연 방치 (분)" : "시술 시간 (분)"}
                required
                size="lg"
                scale={0}
                min={1}
                max={180}
                value={consult.workMin}
                error={formError.workMin}
              />

              {/* 열처리는 염색에만 있음 */}
              {isColor && (
                <InputNumber
                  name="heatMin"
                  label="열처리 (분)"
                  required
                  size="lg"
                  scale={0}
                  min={0}
                  max={60}
                  value={consult.heatMin}
                  error={formError.heatMin}
                />
              )}
            </FormRow>

            <p className="flex justify-between gap-3 border-t border-border pt-4">
              총 설정 시간
              <b className="text-primary-ink">{getTotalMin(consult)}분</b>
            </p>
            <p className="mt-4 text-small text-text-muted">
              종료 3분 전과 종료 시 화면에 알려 드려요.
            </p>

            {/* 빈 좌석이 없으면 타이머에서 좌석을 비워야 시작할 수 있음 */}
            {isFull && (
              <p className="mt-4 text-small text-danger-ink">
                사용 가능한 좌석이 없어요. 타이머에서 좌석을 정리해 주세요.
              </p>
            )}

            <div className="mt-4 flex flex-col gap-3">
              {/* 새로 시작할 수 있는 예약만 시작 버튼 */}
              {canAddTimer && (
                <Button
                  variant="fill"
                  size="lg"
                  icon="play"
                  onClick={handleAddTimer}
                >
                  {emptySeatNo}번 타이머 시작
                </Button>
              )}

              {/* 시술 중이거나 빈 좌석이 없으면 타이머를 먼저 봐야 함 */}
              {(statusCd === "PROGRESS" || isFull) && (
                <Button
                  variant="fill"
                  size="lg"
                  icon="timer"
                  onClick={() => navigate("/salon/timer/list")}
                >
                  시술 타이머 보기
                </Button>
              )}

              {/* 끝난 시술은 홈케어 카드만 이어서 볼 수 있음 */}
              {statusCd === "DONE" && (
                <Button
                  variant="fill"
                  size="lg"
                  icon="arrow-right"
                  onClick={() => moveToConsult("/salon/consult/homecare")}
                >
                  홈케어 카드 보기
                </Button>
              )}

              <Button
                size="lg"
                icon="arrow-left"
                onClick={() => moveToConsult("/salon/consult/detail")}
              >
                상담 기록으로
              </Button>
            </div>
          </Card>
        }
      >
        {children}
      </PageColumns>
    </Form>
  );
}
