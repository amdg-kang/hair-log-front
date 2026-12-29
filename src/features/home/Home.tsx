/**
 * 오늘의 살롱 화면(`/`)을 정의한다.
 *
 * 다음 예약, 예약 일정, 시술 타이머, 이달 매출을 한곳에 모아 보여준다.
 * 예약이나 날짜를 누르면 그 업무 화면으로 간다.
 */
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import homeHeroImage from "@/assets/home-hero.jpg";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { Icon } from "@/components/common/Icon";
import { ProgressBar } from "@/components/common/ProgressBar";
import { WeekCalendar } from "@/components/common/WeekCalendar";
import type { ConsultDetailStateType } from "@/features/salon/consult/consultType";
import type {
  ReservationCalendarStateType,
  ReservationType,
} from "@/features/salon/reservation/reservationType";
import { getReservationList } from "@/features/salon/reservation/reservationApi";
import {
  getReservationUrl,
  RESERVATION_STATUS,
} from "@/features/salon/reservation/reservationUtil";
import { getSettlement } from "@/features/salon/settlement/settlementApi";
import type { SettlementType } from "@/features/salon/settlement/settlementType";
import { getTargetRate } from "@/features/salon/settlement/settlementUtil";
import { TimerRing } from "@/features/salon/timer/TimerRing";
import { useTimerStore } from "@/features/salon/timer/timerStore";
import {
  getTimerStepText,
  isEndingTimer,
} from "@/features/salon/timer/timerUtil";
import {
  formatDateLong,
  formatSecond,
  formatTime,
  today,
} from "@/utils/dateUtil";
import { formatNumber } from "@/utils/formatUtil";

/** 예약 한 줄, 타이머 한 줄에 공통인 클래스 */
const ROW_CLASS =
  "flex w-full items-center text-left transition-colors hover:bg-primary-soft/50";

/** `MoreButton`의 props */
type MoreButtonProps = {
  /** 화면 낭독기가 읽을 이름. 카드마다 버튼 글자가 같아 구분하는 데 씀 */
  "aria-label": string;

  /** 눌렀을 때 */
  onClick: () => void;
};

/**
 * 카드 제목 줄의 전체 보기 버튼을 그린다.
 */
function MoreButton({ "aria-label": ariaLabel, onClick }: MoreButtonProps) {
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={ariaLabel}
      className="-mr-2.5"
      onClick={onClick}
    >
      <span className="text-primary-ink">전체 보기</span>
      <Icon name="chevron-right" />
    </Button>
  );
}

/** `NextReservation`의 props */
type NextReservationProps = {
  /** 다음 예약. 오늘 남은 예약이 없으면 없음 */
  reservation?: ReservationType;

  /** 상담 시작을 눌렀을 때 */
  onClickConsult: (reservation: ReservationType) => void;

  /** 예약 등록을 눌렀을 때. 남은 예약이 없을 때만 버튼이 나옴 */
  onClickAdd: () => void;
};

/**
 * 다음 예약의 시각, 고객, 시술과 상담 시작 버튼을 그린다. 남은 예약이 없으면 예약 등록 버튼을 그린다.
 */
function NextReservation({
  reservation,
  onClickConsult,
  onClickAdd,
}: NextReservationProps) {
  // 원하는 스타일을 정하지 않은 예약은 시술 이름만 보여줌
  const serviceText = [reservation?.styleNm, reservation?.serviceNm]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="relative max-w-3/5">
      <p className="flex items-center gap-2.5 text-small font-bold text-primary-ink">
        <span className="size-1.75 rounded-full bg-primary" />
        다음 예약
        <span className="tabular-nums">{formatTime(reservation?.startTm)}</span>
      </p>
      <p className="mt-2 text-2xl font-bold tracking-title lg:text-[2rem]">
        {reservation ? `${reservation.customerNm} 님` : "예약 없음"}
      </p>
      <p className="mt-1 text-small text-text-muted lg:text-body">
        {reservation ? serviceText : "새 일정을 추가해 보세요."}
      </p>

      {reservation ? (
        <Button
          variant="fill"
          size="lg"
          icon="arrow-right"
          className="mt-4 lg:mt-6"
          onClick={() => onClickConsult(reservation)}
        >
          상담 시작
        </Button>
      ) : (
        <Button
          variant="fill"
          size="lg"
          icon="plus"
          className="mt-4 lg:mt-6"
          onClick={onClickAdd}
        >
          예약 등록
        </Button>
      )}
    </div>
  );
}

/** `HomeTimer`의 props */
type HomeTimerProps = {
  /** 배치(순서)에 쓸 클래스 */
  className?: string;
};

/**
 * 진행 중인 시술 타이머를 남은 시간이 짧은 순으로 그린다. 1초마다 바뀌므로 화면 전체가 다시 그려지지 않게 따로 둔다.
 */
function HomeTimer({ className }: HomeTimerProps) {
  const navigate = useNavigate();
  const timerList = useTimerStore((state) => state.timerList);
  const isLoaded = useTimerStore((state) => state.isLoaded);
  const sortedTimerList = timerList.toSorted(
    (a, b) => (a.remainSec ?? 0) - (b.remainSec ?? 0),
  );

  /**
   * 시술 타이머로 간다.
   */
  function handleClickTimer() {
    navigate("/salon/timer/list");
  }

  return (
    <Card
      title="시술 타이머"
      count={String(timerList.length)}
      extra={
        <MoreButton
          aria-label="시술 타이머 전체 보기"
          onClick={handleClickTimer}
        />
      }
      className={className}
    >
      <ul className="-mt-4 -mb-2.75 divide-y divide-border lg:-mb-3.5">
        {sortedTimerList.map((timer) => (
          <li key={timer.timerNo}>
            <button
              type="button"
              className={`${ROW_CLASS} min-h-21.25 gap-3 lg:min-h-25.25 lg:gap-4`}
              onClick={handleClickTimer}
            >
              <TimerRing timer={timer} />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline gap-2">
                  <b className="truncate">{timer.customerNm}</b>
                  <span className="shrink-0 text-xs text-text-muted lg:text-small">
                    {timer.seatNo}번
                  </span>
                </span>
                <span className="mt-1 block truncate text-xs text-text-muted lg:text-small">
                  {timer.serviceNm} · {getTimerStepText(timer)}
                </span>
              </span>
              <span
                className={`shrink-0 text-2xl number-text ${isEndingTimer(timer) ? "text-danger-ink" : ""}`}
              >
                {formatSecond(timer.remainSec)}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* 진행 중인 시술이 없으면 안내만 */}
      {isLoaded && timerList.length === 0 && (
        <p className="py-6 text-small text-text-muted">
          진행 중인 시술이 없어요.
        </p>
      )}
    </Card>
  );
}

/**
 * 오늘의 살롱 화면을 그린다.
 */
export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const [reservationList, setReservationList] = useState<ReservationType[]>();
  const [settlement, setSettlement] = useState<SettlementType>({});

  const todayValue = today();
  const nextReservation = reservationList?.find(
    (reservation) => reservation.statusCd === "CONFIRMED",
  );

  const { monthSalesAmt = 0, targetSalesAmt = 0 } = settlement;
  const remainSalesAmt = Math.max(targetSalesAmt - monthSalesAmt, 0);

  useEffect(() => {
    /**
     * 오늘 남은 예약을 받는다. 시술이 끝난 예약은 보여주지 않는다.
     */
    async function loadReservationList() {
      const response = await getReservationList({
        startDt: today(),
        endDt: today(),
      });

      setReservationList(
        response.data.filter((reservation) => reservation.statusCd !== "DONE"),
      );
    }

    /**
     * 이번 달 정산을 받는다.
     */
    async function loadSettlement() {
      const response = await getSettlement();

      setSettlement(response.data);
    }

    void loadReservationList();
    void loadSettlement();

    // 홈은 다른 메뉴로 가도 화면이 남으므로, 돌아올 때마다(주소의 key가 바뀜) 다시 받음
  }, [location.key]);

  /**
   * 예약 캘린더로 간다.
   *
   * @param state 예약 캘린더에 넘길 값
   * @param state.reservationDt 처음 보여줄 날짜
   * @param state.addYn 등록 패널을 열어 둘지 여부
   */
  function moveToReservation(state: ReservationCalendarStateType) {
    navigate("/salon/reservation/calendar", { state });
  }

  /**
   * 예약 등록을 누르면 오늘 예약의 등록 패널을 연다.
   */
  function handleClickAdd() {
    moveToReservation({ reservationDt: todayValue, addYn: "Y" });
  }

  /**
   * 예약을 누르면 고객 상담으로 간다. 시술 중인 예약은 시술 타이머로 간다.
   *
   * @param reservation 누른 예약
   * @param reservation.reservationNo 예약 번호
   * @param reservation.statusCd 상태 코드
   */
  function handleClickReservation({
    reservationNo,
    statusCd,
  }: ReservationType) {
    // 저장된 예약에는 번호가 늘 있음. 타입에서만 없을 수 있음
    if (reservationNo === undefined) return;

    const state: ConsultDetailStateType = { reservationNo };

    navigate(getReservationUrl(statusCd), { state });
  }

  return (
    <div className="flex flex-col gap-4 lg:gap-6">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-title lg:text-3xl">
            오늘의 살롱
          </h1>
          <p className="mt-1 text-small text-text-muted lg:text-sm">
            {formatDateLong(todayValue)}
          </p>
        </div>
        <Button variant="fill" size="lg" icon="plus" onClick={handleClickAdd}>
          예약 등록
        </Button>
      </div>

      {/* PC는 두 열, 모바일은 한 줄. 모바일에서는 열을 풀고(contents) order로 타이머를 예약 일정보다 먼저 보여줌 */}
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-5 lg:items-start lg:gap-5.25">
        <div className="contents lg:col-span-3 lg:flex lg:flex-col lg:gap-5.25">
          <section
            aria-label="다음 예약"
            className="relative flex min-h-50.25 items-center overflow-hidden rounded-card bg-blush p-5 lg:min-h-64.5 lg:px-7.75"
          >
            <img
              src={homeHeroImage}
              alt=""
              // 폭이 좁아 사진이 잘릴 때 얼굴이 글자와 겹치지 않게 위치를 맞춤
              className="absolute inset-y-0 right-0 h-full w-79/100 object-cover object-[67%_35%] lg:w-77/100 lg:object-[100%_38%]"
            />

            {/* 사진의 왼쪽이 바탕색으로 자연스럽게 이어지게 덮음 */}
            <div className="absolute inset-0 bg-linear-to-r from-blush from-28% to-transparent to-72% lg:from-29% lg:to-67%" />

            {/* 예약을 받기 전에는 남은 예약이 있는지 알 수 없어 비워 둠 */}
            {reservationList && (
              <NextReservation
                reservation={nextReservation}
                onClickConsult={handleClickReservation}
                onClickAdd={handleClickAdd}
              />
            )}
          </section>

          <Card
            title="예약 일정"
            count={`${reservationList?.length ?? 0}건`}
            extra={
              <MoreButton
                aria-label="예약 일정 전체 보기"
                onClick={() => moveToReservation({ reservationDt: todayValue })}
              />
            }
            className="order-2 lg:order-none"
          >
            <WeekCalendar
              value={todayValue}
              className="-mt-1"
              onChange={(reservationDt) => moveToReservation({ reservationDt })}
            />

            <ul className="mt-2.5 -mb-2.75 divide-y divide-border border-t border-border lg:-mb-3.5">
              {reservationList?.map((reservation) => {
                const status =
                  RESERVATION_STATUS[reservation.statusCd ?? "CONFIRMED"];
                const isNext = reservation === nextReservation;

                return (
                  <li key={reservation.reservationNo}>
                    <button
                      type="button"
                      className={`${ROW_CLASS} min-h-15.5 gap-2.5 py-2.5 lg:gap-4.5`}
                      onClick={() => handleClickReservation(reservation)}
                    >
                      <span className="w-11 shrink-0 text-base lg:w-13 number-text">
                        {formatTime(reservation.startTm)}
                      </span>
                      <span
                        className={`h-6 w-0.75 shrink-0 rounded-full ${isNext ? "bg-accent" : "bg-sand"}`}
                      />
                      <span className="flex min-w-0 flex-1 flex-col lg:flex-row lg:items-center lg:gap-6">
                        <b className="truncate">{reservation.customerNm}</b>
                        <span className="truncate text-xs text-text-muted lg:text-small">
                          {reservation.serviceNm}
                        </span>
                      </span>
                      <Badge color={status.color}>{status.label}</Badge>
                      <Icon
                        name="chevron-right"
                        className="shrink-0 text-text-muted"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* 오늘 남은 예약이 없으면 안내만 */}
            {reservationList?.length === 0 && (
              <p className="py-6 text-small text-text-muted">
                남은 예약이 없어요.
              </p>
            )}
          </Card>
        </div>

        <div className="contents lg:col-span-2 lg:flex lg:flex-col lg:gap-5.25">
          <HomeTimer className="order-1 lg:order-none" />

          <Card
            variant="fill"
            title={`${Number(todayValue.slice(4, 6))}월 내 매출`}
            className="order-3 lg:order-none"
            onClick={() => navigate("/salon/settlement/detail")}
          >
            <p className="flex items-baseline gap-2">
              <span className="text-2xl lg:text-3xl number-text">
                {formatNumber(monthSalesAmt)}
              </span>
              원<b className="ml-auto">{getTargetRate(settlement)}%</b>
            </p>
            <ProgressBar
              value={monthSalesAmt}
              max={targetSalesAmt}
              color="rose"
              aria-label="이달 매출 목표 달성률"
              className="mt-4"
            />
            <p className="mt-4 flex justify-between gap-3 text-xs lg:text-small">
              <span>목표 {formatNumber(targetSalesAmt / 10000)}만 원</span>
              <span>
                {remainSalesAmt > 0
                  ? `${formatNumber(remainSalesAmt)}원 남음`
                  : "목표 달성"}
              </span>
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
