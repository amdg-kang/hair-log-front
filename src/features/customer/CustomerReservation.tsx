/**
 * 고객이 다음 방문을 예약하는 화면(`/customer/reservation`)을 정의한다.
 *
 * 권한 시술을 날짜와 시작 시각만 골라 예약한다. 처음에는 추천일을 골라 둔다.
 */
import { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { Notice } from "@/components/common/Notice";
import { WeekCalendar } from "@/components/common/WeekCalendar";
import {
  addNextReservation,
  getReservationTmList,
} from "@/features/customer/customerApi";
import type {
  CustomerHairLogStateType,
  HairLogType,
  StartTmType,
} from "@/features/customer/customerType";
import { useHairLog } from "@/features/customer/useHairLog";
import InvalidAccess from "@/features/error/InvalidAccess";
import { ROUTES } from "@/router/routes";
import { formatDateLong, formatTime, today } from "@/utils/dateUtil";
import { formatNumber } from "@/utils/formatUtil";

/** `ReservationTmCard`의 props */
type ReservationTmCardProps = {
  /** 헤어 기록. 권한 시술, 추천일, 휴무일을 봄 */
  hairLog: HairLogType;

  /** 예약 확정을 눌렀을 때. 고른 예약일과 시작 시각을 받음 */
  onSave: (reservationDt: string, startTm: string) => void;
};

/**
 * 시술 정보와 날짜, 시작 시각을 고르는 카드를 그린다.
 */
function ReservationTmCard({ hairLog, onSave }: ReservationTmCardProps) {
  const {
    storeNm,
    designerNm,
    closedDtList = [],
    revisitDt = today(),
    revisitService = {},
  } = hairLog;
  const { serviceNm, serviceAmt, takeMin } = revisitService;
  const [selectedDt, setSelectedDt] = useState(revisitDt);
  const [selectedTm, setSelectedTm] = useState<string>();
  const [startTmList, setStartTmList] = useState<StartTmType[]>();
  const isClosed = closedDtList.includes(selectedDt);
  const isFull = startTmList?.every(({ useYn }) => useYn === "N") ?? false;

  useEffect(() => {
    let isIgnored = false;

    /**
     * 고른 날의 시작 시각을 받는다.
     */
    async function loadStartTmList() {
      const response = await getReservationTmList({
        reservationDt: selectedDt,
        takeMin,
      });

      // 받는 동안 날짜를 또 바꿨으면 버림
      if (!isIgnored) setStartTmList(response.data);
    }

    void loadStartTmList();

    return () => {
      isIgnored = true;
    };
  }, [selectedDt, takeMin]);

  /**
   * 날짜를 바꾸고, 다른 날에 고른 시각을 지운다.
   *
   * @param date 고른 날짜 (`yyyyMMdd`)
   */
  function handleChangeDate(date: string) {
    setSelectedDt(date);
    setSelectedTm(undefined);
  }

  /**
   * 날짜 아래에 둘 문구를 고른다.
   *
   * @param date 날짜 (`yyyyMMdd`)
   * @returns 휴무일이면 `휴무`, 추천일이면 `추천`, 그 밖은 빈 문자열
   */
  function getDayText(date: string) {
    // 추천일이 쉬는 날이면 쉬는 것을 먼저 알림
    if (closedDtList.includes(date)) return "휴무";

    return date === revisitDt ? "추천" : "";
  }

  return (
    <Card
      title={serviceNm}
      extra={<b className="text-body">{formatNumber(serviceAmt)}원</b>}
    >
      <p className="text-small text-text-muted">
        {storeNm} · {designerNm} 디자이너 · {takeMin}분
      </p>

      <Notice className="mt-4">
        방문 추천일<b className="ml-3">{formatDateLong(revisitDt)}</b>
      </Notice>

      <div className="mt-4.5 border-t border-border pt-4">
        <WeekCalendar
          nav
          value={selectedDt}
          min={today()}
          disabledDtList={closedDtList}
          baseDt={revisitDt}
          baseText="추천일"
          getDayText={getDayText}
          onChange={handleChangeDate}
        />
      </div>

      <h3 className="mt-5 mb-3 font-bold">
        {formatDateLong(selectedDt, false)} · 시작 시간
      </h3>

      {/* 쉬는 날이거나 하루가 다 찼으면 시각 대신 이유를 보여줌 */}
      {isClosed || isFull ? (
        <Notice>
          {isClosed ? "휴무일이에요." : "예약 가능한 시간이 없어요."} 다른
          날짜를 선택해 주세요.
        </Notice>
      ) : (
        <div
          role="group"
          aria-label="시작 시간 선택"
          className="grid grid-cols-3 gap-2 min-[360px]:grid-cols-4"
        >
          {startTmList?.map(({ startTm, useYn }) => (
            <Button
              key={startTm}
              variant={startTm === selectedTm ? "fill" : "line"}
              size="lg"
              aria-pressed={startTm === selectedTm}
              disabled={useYn === "N"}
              className="w-full"
              onClick={() => setSelectedTm(startTm)}
            >
              {formatTime(startTm)}
            </Button>
          ))}
        </div>
      )}

      <Button
        variant="green"
        size="lg"
        className="mt-5 w-full"
        disabled={!selectedTm}
        onClick={() => onSave(selectedDt, selectedTm ?? "")}
      >
        {/* 시각을 고르면 무엇을 확정하는지 버튼에서 바로 보이게 함 */}
        {selectedTm ? `${formatTime(selectedTm)} · 예약 확정` : "예약 확정"}
      </Button>
    </Card>
  );
}

/**
 * 다음 방문 예약 화면을 그린다.
 */
export default function CustomerReservation() {
  const state = useLocation().state as CustomerHairLogStateType | null;
  const navigate = useNavigate();
  const hairLog = useHairLog(state?.reservationNo);

  // 주소를 직접 쳐서 들어오면 넘겨받은 값이 없음
  if (!state?.reservationNo) return <InvalidAccess />;

  // 헤어 기록을 받는 중
  if (!hairLog) return null;

  // 그 사이 예약이 취소됨
  if (hairLog.reservationNo === undefined) return <InvalidAccess />;

  // 이미 예약한 고객이 뒤로 가기 등으로 들어옴. 두 번 예약하지 않게 내역을 보여줌
  if (hairLog.nextReservation) {
    return (
      <Navigate to={ROUTES.CUSTOMER_RESERVATION_DONE} state={state} replace />
    );
  }

  /**
   * 고른 날짜와 시각으로 예약하고 예약 내역으로 간다.
   *
   * @param reservationDt 예약일 (`yyyyMMdd`)
   * @param startTm 시작 시각 (`HHmm`)
   */
  async function handleSave(reservationDt: string, startTm: string) {
    await addNextReservation({
      prevReservationNo: state?.reservationNo,
      reservationDt,
      startTm,
    });

    // 뒤로 가기를 눌러도 예약 화면으로 돌아오지 않게 바꿔 넣음
    navigate(ROUTES.CUSTOMER_RESERVATION_DONE, { state, replace: true });
  }

  return (
    <>
      <div>
        <Button
          variant="ghost"
          icon="arrow-left"
          className="-ml-3"
          onClick={() => navigate(ROUTES.CUSTOMER_HAIR_LOG, { state })}
        >
          헤어 기록
        </Button>
        <h1 className="mt-2 text-2xl font-bold tracking-title">
          다음 방문 예약
        </h1>
      </div>

      <ReservationTmCard hairLog={hairLog} onSave={handleSave} />
    </>
  );
}
