/**
 * 예약의 시간을 계산하고, 상태에 맞는 표시와 화면을 고르는 함수를 제공한다.
 */
import type { BadgeColorType } from "@/components/common/Badge";
import type { StoreType } from "@/features/management/store/storeType";
import type {
  ReservationSourceCdType,
  ReservationStatusCdType,
  ReservationType,
} from "@/features/salon/reservation/reservationType";

/** 예약 상태 하나를 보여줄 방법 */
type ReservationStatusInfoType = {
  /** 상태 이름 */
  label: string;

  /** 배지 색 */
  color: BadgeColorType;
};

/** `getStartTmList`의 옵션 */
type StartTmListOptions = {
  /** 매장. 영업시간과 휴무일을 봄 */
  store: StoreType;

  /** 그 날의 예약 목록 */
  reservationList: ReservationType[];

  /** 시간을 고를 예약. 예약일과 소요 시간을 보고, 자기 자신과는 겹쳐도 됨 */
  reservation: ReservationType;
};

/** 시작 시각을 고를 수 있는 간격 (분) */
const START_STEP_MIN = 30;

/** 상태 코드별 이름과 배지 색 */
export const RESERVATION_STATUS: Record<
  ReservationStatusCdType,
  ReservationStatusInfoType
> = {
  CONFIRMED: { label: "예약 확정", color: "success" },
  PROGRESS: { label: "시술 중", color: "primary" },
  DONE: { label: "시술 완료", color: "primary" },
  CANCELED: { label: "예약 취소", color: "gray" },
};

/** 예약 경로 코드별 이름 */
export const RESERVATION_SOURCE_NM: Record<ReservationSourceCdType, string> = {
  PHONE: "전화",
  VISIT: "현장",
  NAVER: "네이버",
};

/**
 * 시각을 0시부터 지난 분으로 바꾼다.
 *
 * @param value 시각 (`HHmm`)
 * @returns 분 (예: `1430` → `870`)
 */
function toMinute(value: string) {
  return Number(value.slice(0, 2)) * 60 + Number(value.slice(2, 4));
}

/**
 * 0시부터 지난 분을 시각으로 바꾼다.
 *
 * @param minute 분
 * @returns 시각 (`HHmm`)
 */
function toTimeValue(minute: number) {
  const hourText = String(Math.floor(minute / 60)).padStart(2, "0");
  const minuteText = String(minute % 60).padStart(2, "0");

  return `${hourText}${minuteText}`;
}

/**
 * 예약이 끝나는 시각을 구한다.
 *
 * @param reservation 예약
 * @param reservation.startTm 시작 시각 (`HHmm`)
 * @param reservation.takeMin 소요 시간 (분)
 * @returns 끝나는 시각 (`HHmm`). 시작 시각이 없으면 빈 문자열
 */
export function getEndTm({ startTm, takeMin = 0 }: ReservationType) {
  // 시작 시각을 고르지 않았으면 계산할 수 없음
  if (!startTm) return "";

  return toTimeValue(toMinute(startTm) + takeMin);
}

/**
 * 매장 휴무일인지 확인한다.
 *
 * @param store 매장
 * @param store.closedDtList 휴무일 목록
 * @param date 날짜 (`yyyyMMdd`)
 * @returns 휴무일이면 `true`
 */
export function isClosedDate({ closedDtList }: StoreType, date: string) {
  return closedDtList?.includes(date) ?? false;
}

/**
 * 고를 수 있는 시작 시각을 구한다. 영업시간 안에 끝나고 다른 예약과 겹치지 않는 시각만 나온다.
 *
 * @param options 옵션
 * @param options.store 매장
 * @param options.reservationList 그 날의 예약 목록
 * @param options.reservation 시간을 고를 예약
 * @returns 시작 시각 목록 (`HHmm`). 휴무일이거나 빈 시간이 없으면 빈 배열
 */
export function getStartTmList({
  store,
  reservationList,
  reservation,
}: StartTmListOptions) {
  const { openTm, closeTm } = store;
  const { reservationDt = "", reservationNo, takeMin = 0 } = reservation;

  // 매장을 아직 받지 못했거나 쉬는 날이면 고를 시각이 없음
  if (!openTm || !closeTm || isClosedDate(store, reservationDt)) return [];

  // 수정하는 예약은 지금 자기 시간과 겹쳐도 됨
  const otherList = reservationList.filter(
    (item) => item.startTm && item.reservationNo !== reservationNo,
  );
  const closeMinute = toMinute(closeTm);
  const startTmList: string[] = [];

  for (
    let startMinute = toMinute(openTm);
    startMinute + takeMin <= closeMinute;
    startMinute += START_STEP_MIN
  ) {
    const startTm = toTimeValue(startMinute);
    const endTm = toTimeValue(startMinute + takeMin);
    const isOverlap = otherList.some(
      (item) => startTm < getEndTm(item) && endTm > (item.startTm ?? ""),
    );

    // 다른 예약과 겹치지 않는 시각만 담음
    if (!isOverlap) startTmList.push(startTm);
  }

  return startTmList;
}

/**
 * 예약을 눌렀을 때 갈 화면을 고른다.
 *
 * @param statusCd 상태 코드
 * @returns 화면 URL. 시술 중이면 시술 타이머, 끝났으면 홈케어 카드, 그 밖은 고객 상담
 */
export function getReservationUrl(statusCd?: ReservationStatusCdType) {
  // 상담이 끝나고 시술을 하고 있음
  if (statusCd === "PROGRESS") return "/salon/timer/list";

  // 시술이 끝나 기록만 볼 수 있음
  if (statusCd === "DONE") return "/salon/consult/homecare";

  return "/salon/consult/detail";
}
