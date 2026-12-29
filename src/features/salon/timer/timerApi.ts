/**
 * 시술 타이머 API 함수를 제공한다.
 */
import type { ApiResponseType } from "@/api/axios";
import type { ServiceType } from "@/features/management/store/storeType";
import type { TimerType } from "@/features/salon/timer/timerType";
import { getElapsedTimerList } from "@/features/salon/timer/timerUtil";
import { RESERVATION_LIST } from "@/temp/data/reservation";
import { SETTLEMENT } from "@/temp/data/settlement";
import { STORE } from "@/temp/data/store";
import { TIMER_LIST } from "@/temp/data/timer";
import { toTempResponse } from "@/temp/tempUtil";

/** 목업 타이머의 남은 시간을 마지막으로 줄인 시각(ms) */
let lastTempTickMs = Date.now();

/**
 * 진행 중인 시술 타이머 목록을 조회한다.
 *
 * @returns 공통 응답. `data`는 타이머 목록. 나중에 시작한 것이 앞
 */
export async function getTimerList(): Promise<ApiResponseType<TimerType[]>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  tickTempTimerList();

  return toTempResponse(TIMER_LIST);
}

/**
 * 시술 타이머를 추가한다. 예약은 시술 중으로 바뀐다.
 *
 * @param timer 추가할 타이머. 번호는 서버가 정함
 * @returns 공통 응답. `data`는 추가한 타이머
 */
export async function addTimer(
  timer: TimerType,
): Promise<ApiResponseType<TimerType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  tickTempTimerList();

  const timerNoList = TIMER_LIST.map((item) => Number(item.timerNo));
  const addedTimer: TimerType = {
    ...timer,
    timerNo: Math.max(0, ...timerNoList) + 1,
    pauseYn: "N",
  };
  const reservation = findTempReservation(timer.reservationNo);

  TIMER_LIST.unshift(addedTimer);

  // 예약 없이 시작한 시술은 바꿀 예약이 없음
  if (reservation) reservation.statusCd = "PROGRESS";

  return toTempResponse(addedTimer);
}

/**
 * 시술 타이머를 수정한다. 일시 정지, 시간 추가, 다음 단계 시작에 쓴다.
 *
 * @param timer 타이머 번호와 바꿀 값
 * @returns 공통 응답. `data`는 수정한 타이머
 */
export async function updateTimer(
  timer: TimerType,
): Promise<ApiResponseType<TimerType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  tickTempTimerList();

  const index = TIMER_LIST.findIndex((item) => item.timerNo === timer.timerNo);
  const updatedTimer = { ...TIMER_LIST[index], ...timer };

  // 목록에 있는 타이머만 바꿈
  if (index >= 0) TIMER_LIST[index] = updatedTimer;

  return toTempResponse(updatedTimer);
}

/**
 * 시술을 완료한다. 타이머를 없애고, 예약이 있으면 시술 완료로 바꿔 시술 금액을 매출에 더한다.
 *
 * @param timerNo 완료할 타이머 번호
 * @returns 공통 응답. `data`는 완료한 타이머
 */
export async function completeTimer(
  timerNo?: number,
): Promise<ApiResponseType<TimerType>> {
  // TODO: 백엔드가 생기면 axios 호출로 바꾸고 목업 파일을 지움
  tickTempTimerList();

  const index = TIMER_LIST.findIndex((item) => item.timerNo === timerNo);

  // 이미 완료한 타이머. 매출을 두 번 더하지 않음
  if (index < 0) return toTempResponse({});

  const [completedTimer] = TIMER_LIST.splice(index, 1);
  const reservation = findTempReservation(completedTimer.reservationNo);

  // 예약 없이 시작한 시술은 매출에 이미 들어 있음
  if (reservation) {
    const service = STORE.serviceList?.find(
      (item) => item.serviceCd === reservation.serviceCd,
    );

    reservation.statusCd = "DONE";
    addTempSales(service);
  }

  return toTempResponse(completedTimer);
}

/**
 * 마지막으로 부른 뒤 지난 시간만큼 목업 타이머의 남은 시간을 줄인다. 서버처럼 화면과 상관없이 시간이 가게 한다.
 */
function tickTempTimerList() {
  const elapsedSec = Math.floor((Date.now() - lastTempTickMs) / 1000);

  // 1초가 안 되는 나머지는 다음 계산에 넘김
  lastTempTickMs += elapsedSec * 1000;
  TIMER_LIST.splice(
    0,
    TIMER_LIST.length,
    ...getElapsedTimerList(TIMER_LIST, elapsedSec),
  );
}

/**
 * 완료한 시술의 금액을 목업 정산에 더한다. 같은 시술은 한 줄로 합친다.
 *
 * @param service 완료한 시술. 매장에서 없앤 시술이면 없음
 */
function addTempSales(service?: ServiceType) {
  // 금액을 알 수 없는 시술은 더할 것이 없음
  if (!service) return;

  const { serviceCd, serviceNm, serviceAmt = 0 } = service;
  const serviceSalesList = SETTLEMENT.serviceSalesList ?? [];
  const serviceSales = serviceSalesList.find(
    (item) => item.serviceCd === serviceCd,
  );

  SETTLEMENT.monthSalesAmt = (SETTLEMENT.monthSalesAmt ?? 0) + serviceAmt;
  SETTLEMENT.serviceSalesList = [
    ...serviceSalesList.filter((item) => item !== serviceSales),
    {
      serviceCd,
      serviceNm,
      salesAmt: (serviceSales?.salesAmt ?? 0) + serviceAmt,
    },
  ];
}

/**
 * 목업 예약을 번호로 찾는다.
 *
 * @param reservationNo 예약 번호
 * @returns 예약. 없으면 `undefined`
 */
function findTempReservation(reservationNo?: number) {
  return RESERVATION_LIST.find((item) => item.reservationNo === reservationNo);
}
