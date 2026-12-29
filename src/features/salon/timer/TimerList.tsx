/**
 * 시술 타이머 화면(`/salon/timer/list`)을 정의한다.
 *
 * 좌석마다 진행 중인 시술의 남은 시간을 보고, 멈추거나 시간을 더하거나 완료한다.
 */
import { useNavigate } from "react-router";
import { Badge } from "@/components/common/Badge";
import { Button, ButtonGroup } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { Icon } from "@/components/common/Icon";
import { confirmLayer } from "@/components/common/layerModal/LayerModal";
import { toast } from "@/components/common/toast/Toast";
import { loadMenuList } from "@/components/layout/menuStore";
import { Page } from "@/components/layout/Page";
import type { ConsultDetailStateType } from "@/features/salon/consult/consultType";
import { completeTimer, updateTimer } from "@/features/salon/timer/timerApi";
import { TimerRing } from "@/features/salon/timer/TimerRing";
import {
  loadTimerList,
  useTimerStore,
} from "@/features/salon/timer/timerStore";
import type { TimerType } from "@/features/salon/timer/timerType";
import {
  findEmptySeatNo,
  getTimerStatusText,
  isEndingTimer,
} from "@/features/salon/timer/timerUtil";
import { formatSecond } from "@/utils/dateUtil";

/** 예약 캘린더의 URL. 새 시술은 예약에서 상담을 거쳐 시작함 */
const RESERVATION_URL = "/salon/reservation/calendar";

/** +1분을 눌렀을 때 더할 시간 (초) */
const ADDED_SEC = 60;

/** `TimerItem`의 props */
type TimerItemProps = {
  /** 타이머 */
  timer: TimerType;
};

/**
 * 좌석 하나의 남은 시간과 조작 버튼을 그린다.
 */
function TimerItem({ timer }: TimerItemProps) {
  const navigate = useNavigate();
  const {
    timerNo,
    reservationNo,
    seatNo,
    customerNm,
    serviceNm,
    stepNm,
    nextStepNm,
    heatMin = 0,
    totalSec = 0,
    remainSec = 0,
    pauseYn,
  } = timer;
  const isEnding = isEndingTimer(timer);
  const isPaused = pauseYn === "Y";

  /**
   * 타이머의 값을 바꾸고 목록을 다시 받는다.
   *
   * @param values 바꿀 값
   */
  async function saveTimer(values: TimerType) {
    await updateTimer({ timerNo, ...values });
    await loadTimerList();
  }

  /**
   * 일시 정지나 계속을 누르면 시간을 멈추거나 다시 가게 한다.
   */
  function handleTogglePause() {
    // 시간이 끝난 타이머는 이어 갈 시간이 없음
    if (isPaused && remainSec === 0) {
      toast("시간이 끝났어요. 1분을 추가하거나 시술을 완료해 주세요.", {
        type: "W",
      });
      return;
    }

    void saveTimer({ pauseYn: isPaused ? "N" : "Y" });
  }

  /**
   * +1분을 누르면 남은 시간을 늘린다.
   */
  function handleAddTime() {
    const nextRemainSec = remainSec + ADDED_SEC;

    void saveTimer({
      remainSec: nextRemainSec,

      // 전체 시간보다 많이 남으면 원이 넘치므로 전체 시간도 늘림
      totalSec: Math.max(totalSec, nextRemainSec),

      // 끝난 타이머는 멈춰 있었더라도 바로 다시 감
      pauseYn: remainSec === 0 ? "N" : pauseYn,
    });
  }

  /**
   * 열처리 시작을 누르면 열처리 단계로 넘어가 시간을 새로 센다.
   */
  function handleClickHeat() {
    const heatSec = heatMin * 60;

    void saveTimer({
      stepNm: "열처리",
      nextStepNm: "시술 완료",
      heatMin: 0,
      totalSec: heatSec,
      remainSec: heatSec,
      pauseYn: "N",
    });
  }

  /**
   * 시술 완료를 누르면 확인을 받고 타이머를 끝낸다. 예약이 있으면 홈케어 카드로 간다.
   */
  async function handleComplete() {
    const hasReservation = reservationNo !== undefined;
    const isConfirmed = await confirmLayer(
      hasReservation
        ? "타이머를 종료하고 시술 금액을 매출에 반영할까요?\n이어서 홈케어 카드를 작성해요."
        : "타이머를 종료하고 좌석을 비울까요?\n이 시술의 금액은 매출에 이미 반영돼 있어요.",
      {
        title: `${customerNm} 님 시술 완료`,
        type: "I",
        confirmText: "완료 처리",
      },
    );

    // 취소를 누르거나 창을 닫음
    if (isConfirmed !== true) return;

    await completeTimer(timerNo);

    // 메뉴의 타이머 건수도 함께 바뀜
    await Promise.all([loadTimerList(), loadMenuList()]);

    // 예약 없이 시작한 시술은 상담 기록이 없어 홈케어 카드를 만들 수 없음
    if (!hasReservation) return;

    const state: ConsultDetailStateType = { reservationNo };

    navigate("/salon/consult/homecare", { state });
  }

  return (
    <Card
      title={`${seatNo}번 · ${customerNm} 님`}
      extra={
        <Badge color={isEnding ? "danger" : "primary"}>
          {getTimerStatusText(timer)}
        </Badge>
      }
    >
      <div className="flex items-center gap-4 lg:gap-5">
        <TimerRing timer={timer} size="lg" />
        <div className="min-w-0">
          <p
            className={`text-4xl number-text lg:text-[2.625rem] ${isEnding ? "text-danger-ink" : ""}`}
          >
            {formatSecond(remainSec)}
          </p>
          <p className="mt-1 truncate text-text-muted">
            {serviceNm} · {stepNm}
          </p>
        </div>
      </div>

      <div className="my-4.5 flex min-h-13.5 items-center justify-between gap-3 border-t border-border pt-4 text-small">
        <span>
          다음<b className="ml-3">{nextStepNm}</b>
        </span>

        {/* 열처리가 남은 염색만 다음 단계를 시작할 수 있음 */}
        {heatMin > 0 && (
          <Button variant="soft" onClick={handleClickHeat}>
            열처리 시작
          </Button>
        )}
      </div>

      <ButtonGroup full>
        <Button
          size="lg"
          icon={isPaused ? "play" : "pause"}
          onClick={handleTogglePause}
        >
          {isPaused ? "계속" : "일시 정지"}
        </Button>
        <Button size="lg" onClick={handleAddTime}>
          +1분
        </Button>
        <Button variant="fill" size="lg" onClick={handleComplete}>
          시술 완료
        </Button>
      </ButtonGroup>
    </Card>
  );
}

/**
 * 시술 타이머 화면을 그린다.
 */
export default function TimerList() {
  const navigate = useNavigate();
  const timerList = useTimerStore((state) => state.timerList);
  const isLoaded = useTimerStore((state) => state.isLoaded);
  const emptySeatNo = findEmptySeatNo(timerList);

  return (
    <Page
      subtitle={`${timerList.length}개 좌석 사용 중 · 종료 3분 전 알림`}
      buttons={[
        {
          id: "reservation",
          label: "예약 보기",
          icon: "calendar",
          size: "lg",
          onClick: () => navigate(RESERVATION_URL),
        },
      ]}
    >
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        {timerList.map((timer) => (
          <TimerItem key={timer.timerNo} timer={timer} />
        ))}

        {/* 타이머를 받은 뒤에야 빈 좌석을 알 수 있음 */}
        {isLoaded && emptySeatNo && (
          <button
            type="button"
            className="flex min-h-45 flex-col items-center justify-center gap-4 rounded-card-mo border border-border bg-surface text-primary-ink shadow-surface transition-colors hover:bg-surface-soft lg:rounded-card"
            onClick={() => navigate(RESERVATION_URL)}
          >
            <Icon name="plus" size="lg" />
            {emptySeatNo}번 · 예약에서 시술 추가
          </button>
        )}
      </div>
    </Page>
  );
}
