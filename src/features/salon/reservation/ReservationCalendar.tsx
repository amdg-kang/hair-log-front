/**
 * 예약 캘린더 화면(`/salon/reservation/calendar`)을 정의한다.
 *
 * 한 주에서 날짜를 골라 그 날의 예약을 보고, 오른쪽 카드에서 예약을 등록·수정·취소한다.
 */
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { DatePicker, Form, FormRow } from "@/components/common/form/Form";
import { Icon } from "@/components/common/Icon";
import { WeekCalendar } from "@/components/common/WeekCalendar";
import { Page, PageColumns } from "@/components/layout/Page";
import { getStore } from "@/features/management/store/storeApi";
import type { StoreType } from "@/features/management/store/storeType";
import type { ConsultDetailStateType } from "@/features/salon/consult/consultType";
import { getReservationList } from "@/features/salon/reservation/reservationApi";
import { ReservationForm } from "@/features/salon/reservation/ReservationForm";
import type {
  ReservationCalendarStateType,
  ReservationType,
} from "@/features/salon/reservation/reservationType";
import {
  getEndTm,
  getReservationUrl,
  isClosedDate,
  RESERVATION_SOURCE_NM,
  RESERVATION_STATUS,
} from "@/features/salon/reservation/reservationUtil";
import { useDevice } from "@/hooks/useDevice";
import { DESIGNER } from "@/temp/data/designer";
import {
  addDays,
  formatDateLong,
  formatTime,
  getWeekStart,
  today,
} from "@/utils/dateUtil";

/** 한 주의 마지막 날이 월요일에서 떨어진 날 수 */
const WEEK_END_OFFSET = 6;

/** `ReservationItem`의 props */
type ReservationItemProps = {
  /** 예약 */
  reservation: ReservationType;

  /** 수정을 눌렀을 때 */
  onClickUpdate: () => void;

  /** 상담 시작, 시술 중, 기록 보기를 눌렀을 때 */
  onClickMove: () => void;
};

/**
 * 예약 한 건의 시간, 고객, 시술과 버튼을 그린다.
 */
function ReservationItem({
  reservation,
  onClickUpdate,
  onClickMove,
}: ReservationItemProps) {
  const { isMobile } = useDevice();
  const {
    startTm,
    customerNm,
    serviceNm,
    takeMin,
    reservationDt = "",
    sourceCd = "PHONE",
    statusCd = "CONFIRMED",
  } = reservation;
  const status = RESERVATION_STATUS[statusCd];
  const isFuture = reservationDt > today();

  // 손가락으로 누르기 쉽게 모바일은 버튼을 크게 둠
  const buttonSize = isMobile ? "lg" : "md";

  /**
   * 화면을 옮기는 버튼의 글자를 고른다.
   *
   * @returns 버튼 글자
   */
  function getMoveText() {
    // 끝난 시술은 기록만 볼 수 있음
    if (statusCd === "DONE") return "기록 보기";

    // 시술 중이면 시술 타이머로 감
    if (statusCd === "PROGRESS") return status.label;

    return "상담 시작";
  }

  return (
    <li className="flex flex-wrap items-center gap-x-3 gap-y-2.5 py-4.5 last:pb-0 lg:gap-x-3.5">
      <div className="w-13.5 shrink-0 lg:w-17.5">
        <p className="number-text text-base">{formatTime(startTm)}</p>
        <p className="mt-1 text-xs text-text-muted">
          {formatTime(getEndTm(reservation))}
        </p>
      </div>

      <div className="min-w-0 flex-1 border-l-3 border-accent pl-3.5">
        <p className="truncate text-base font-bold">{customerNm}</p>
        <p className="mt-1 truncate text-xs text-text-muted">
          {serviceNm} · {takeMin}분 · {RESERVATION_SOURCE_NM[sourceCd]}
        </p>
      </div>

      {/* 모바일은 버튼을 다음 줄로 내림 */}
      <div className="flex w-full items-center justify-end gap-1.5 lg:w-auto">
        {/* 상담을 시작하지 않은 예약만 수정할 수 있음 */}
        {statusCd === "CONFIRMED" && (
          <Button
            variant="ghost"
            size={buttonSize}
            aria-label={`${customerNm} 님 예약 수정`}
            onClick={onClickUpdate}
          >
            <span className="text-primary-ink">수정</span>
          </Button>
        )}

        {/* 아직 오지 않은 날의 예약은 상담을 시작할 수 없어 상태만 보여줌 */}
        {isFuture ? (
          <Badge color={status.color}>{status.label}</Badge>
        ) : (
          <Button
            variant={statusCd === "DONE" ? "line" : "soft"}
            size={buttonSize}
            onClick={onClickMove}
          >
            {getMoveText()}
            <Icon name="chevron-right" />
          </Button>
        )}
      </div>
    </li>
  );
}

/** `DaySummary`의 props */
type DaySummaryProps = {
  /** 매장. 영업시간을 봄 */
  store: StoreType;

  /** 보고 있는 날짜 (`yyyyMMdd`) */
  date: string;

  /** 그 날의 예약 목록 */
  reservationList: ReservationType[];

  /** 이동할 날짜를 골랐을 때 */
  onChangeDate: (date: string) => void;
};

/**
 * 하루의 시술 시간, 예약 경로별 건수, 영업시간과 날짜 이동 입력을 그린다.
 */
function DaySummary({
  store,
  date,
  reservationList,
  onChangeDate,
}: DaySummaryProps) {
  const totalMin = reservationList.reduce(
    (sum, { takeMin = 0 }) => sum + takeMin,
    0,
  );
  const hourText = `${Math.floor(totalMin / 60)}시간`;

  // 딱 떨어지는 시간이면 분은 빼고 보여줌
  const totalText =
    totalMin % 60 > 0 ? `${hourText} ${totalMin % 60}분` : hourText;
  const naverCnt = reservationList.filter(
    ({ sourceCd }) => sourceCd === "NAVER",
  ).length;
  const openText = isClosedDate(store, date)
    ? "휴무"
    : `${formatTime(store.openTm)} – ${formatTime(store.closeTm)}`;

  /**
   * 날짜를 고르면 그 날로 옮긴다. 날짜를 지우면 옮길 곳이 없어 그대로 둔다.
   *
   * @param value 고른 날짜. 지웠으면 빈 문자열
   */
  function handleChangeDate(value: string) {
    if (value) onChangeDate(value);
  }

  return (
    <Card title="하루 일정">
      <dl className="flex flex-col gap-4.5">
        <div className="flex justify-between gap-3">
          <dt className="text-text-muted">전체 시술 시간</dt>
          <dd className="font-bold">{totalText}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-text-muted">네이버 예약</dt>
          <dd className="font-bold">{naverCnt}건</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-text-muted">전화 · 현장</dt>
          <dd className="font-bold">{reservationList.length - naverCnt}건</dd>
        </div>
        <div className="flex justify-between gap-3 border-t border-border pt-4.5">
          <dt className="text-text-muted">영업시간</dt>
          <dd className="font-bold">{openText}</dd>
        </div>
      </dl>

      <p className="mt-4.5 mb-4 text-small text-text-muted">
        {DESIGNER.designerNm} 디자이너의 예약 일정이에요.
      </p>

      <Form cols={1}>
        <FormRow>
          <DatePicker
            name="reservationDt"
            label="날짜로 이동"
            full
            size="lg"
            value={date}
            onChange={handleChangeDate}
          />
        </FormRow>
      </Form>
    </Card>
  );
}

/**
 * 예약 캘린더 화면을 그린다.
 */
export default function ReservationCalendar() {
  const state = useLocation().state as ReservationCalendarStateType | null;
  const navigate = useNavigate();
  const { isPC } = useDevice();
  const [selectedDt, setSelectedDt] = useState(
    () => state?.reservationDt ?? today(),
  );
  const [store, setStore] = useState<StoreType>({});
  const [reservationList, setReservationList] = useState<ReservationType[]>([]);

  // 저장한 뒤 목록을 다시 받게 하는 값. 저장할 때마다 1씩 늘림
  const [loadCnt, setLoadCnt] = useState(0);

  // 입력 카드의 처음 값. 없으면 카드를 닫음
  const [form, setForm] = useState<ReservationType>();

  const weekStart = getWeekStart(selectedDt);
  const isClosed = isClosedDate(store, selectedDt);
  const selectedReservationList = reservationList.filter(
    (reservation) => reservation.reservationDt === selectedDt,
  );

  // 모바일은 화면이 좁아 입력하는 동안 달력과 목록을 숨김
  const isListVisible = isPC || !form;

  useEffect(() => {
    /**
     * 매장을 받는다. 오늘의 살롱에서 예약 등록을 눌러 들어왔으면 입력 카드를 연다.
     */
    async function loadStore() {
      const response = await getStore();

      setStore(response.data);

      // 시술 목록이 있어야 처음 값을 채울 수 있어 매장을 받은 뒤에 엶
      if (state?.addYn === "Y") {
        setForm(getInitialForm(response.data, state.reservationDt ?? today()));
      }
    }

    void loadStore();
  }, [state]);

  useEffect(() => {
    let isIgnored = false;

    /**
     * 보고 있는 주의 예약을 받는다.
     */
    async function loadReservationList() {
      const response = await getReservationList({
        startDt: weekStart,
        endDt: addDays(weekStart, WEEK_END_OFFSET),
      });

      // 받는 동안 다른 주로 옮겼으면 버림
      if (!isIgnored) setReservationList(response.data);
    }

    void loadReservationList();

    return () => {
      isIgnored = true;
    };
  }, [weekStart, loadCnt]);

  /**
   * 새 예약의 처음 값을 구한다.
   *
   * @param currentStore 매장. 첫 번째 시술을 골라 둠
   * @param date 예약일. 지난 날이면 오늘로 바꿈
   * @returns 새 예약
   */
  function getInitialForm(
    currentStore: StoreType,
    date: string,
  ): ReservationType {
    const service = currentStore.serviceList?.[0];

    return {
      reservationDt: date < today() ? today() : date,
      serviceCd: service?.serviceCd,
      takeMin: service?.takeMin,
      sourceCd: "PHONE",
    };
  }

  /**
   * 보고 있는 날짜를 바꾸고 입력 카드를 닫는다.
   *
   * @param date 날짜 (`yyyyMMdd`)
   */
  function handleChangeDate(date: string) {
    setSelectedDt(date);
    setForm(undefined);
  }

  /**
   * 입력 카드가 저장을 마치면 그 예약의 날짜로 옮기고 목록을 다시 받는다.
   *
   * @param reservationDt 저장한 예약의 예약일
   */
  function handleSave(reservationDt?: string) {
    handleChangeDate(reservationDt ?? selectedDt);
    setLoadCnt(loadCnt + 1);
  }

  /**
   * 예약의 상태에 맞는 화면으로 간다.
   *
   * @param reservation 누른 예약
   * @param reservation.reservationNo 예약 번호
   * @param reservation.statusCd 상태 코드
   */
  function moveToReservation({ reservationNo, statusCd }: ReservationType) {
    // 저장된 예약에는 번호가 늘 있음. 타입에서만 없을 수 있음
    if (reservationNo === undefined) return;

    const nextState: ConsultDetailStateType = { reservationNo };

    navigate(getReservationUrl(statusCd), { state: nextState });
  }

  /**
   * 날짜 아래에 둘 문구를 고른다.
   *
   * @param date 날짜 (`yyyyMMdd`)
   * @returns 휴무일이면 `휴무`, 그 밖은 예약 건수
   */
  function getDayText(date: string) {
    // 휴무일은 예약을 받지 않음
    if (isClosedDate(store, date)) return "휴무";

    const count = reservationList.filter(
      (reservation) => reservation.reservationDt === date,
    ).length;

    return `${count}건`;
  }

  return (
    <Page
      buttons={
        isListVisible
          ? [
              {
                id: "add",
                label: "예약 등록",
                icon: "plus",
                variant: "fill",
                size: "lg",
                onClick: () => setForm(getInitialForm(store, selectedDt)),
              },
            ]
          : []
      }
    >
      <PageColumns
        side={
          form ? (
            // 다른 예약을 누르면 입력하던 값을 버리고 새로 그림
            <ReservationForm
              key={form.reservationNo ?? form.reservationDt}
              store={store}
              reservation={form}
              onClose={() => setForm(undefined)}
              onSave={handleSave}
            />
          ) : (
            <DaySummary
              store={store}
              date={selectedDt}
              reservationList={selectedReservationList}
              onChangeDate={handleChangeDate}
            />
          )
        }
      >
        {isListVisible && (
          <>
            <Card>
              <WeekCalendar
                nav
                value={selectedDt}
                getDayText={getDayText}
                onChange={handleChangeDate}
              />
            </Card>

            <Card
              title={formatDateLong(selectedDt, false)}
              extra={
                <Badge color="primary">
                  {isClosed ? "휴무일" : `${selectedReservationList.length}건`}
                </Badge>
              }
            >
              <ul className="-mt-2 divide-y divide-border">
                {selectedReservationList.map((reservation) => (
                  <ReservationItem
                    key={reservation.reservationNo}
                    reservation={reservation}
                    onClickUpdate={() => setForm(reservation)}
                    onClickMove={() => moveToReservation(reservation)}
                  />
                ))}
              </ul>

              {/* 예약이 없는 날은 안내만 */}
              {selectedReservationList.length === 0 && (
                <p className="py-10 text-center text-sm text-text-muted">
                  {isClosed ? "매장 휴무일이에요." : "등록된 예약이 없어요."}
                </p>
              )}
            </Card>
          </>
        )}
      </PageColumns>
    </Page>
  );
}
