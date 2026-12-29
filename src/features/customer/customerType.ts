/**
 * 고객 화면의 타입을 정의한다. 고객에게 보여도 되는 값만 담는다.
 */
import type { ServiceType } from "@/features/management/store/storeType";
import type { ConsultType } from "@/features/salon/consult/consultType";
import type { ReservationType } from "@/features/salon/reservation/reservationType";

/** 다음 방문 예약 */
export type NextReservationType = Pick<
  ReservationType,
  "reservationNo" | "serviceNm" | "reservationDt" | "startTm" | "takeMin"
> & {
  /** 시술 금액 (원) */
  serviceAmt?: number;
};

/** 고객 한 명의 시술 한 번에 대한 헤어 기록 */
export type HairLogType = Pick<
  ConsultType,
  | "reservationNo"
  | "customerNm"
  | "reservationDt"
  | "styleNm"
  | "dryMemo"
  | "essenceMemo"
  | "shampooMemo"
  | "revisitDay"
> & {
  /** 담당 디자이너 이름 */
  designerNm?: string;

  /** 매장 이름 */
  storeNm?: string;

  /** 매장 휴무일 목록 (`yyyyMMdd`) */
  closedDtList?: string[];

  /** 다시 방문하기를 권하는 날 (`yyyyMMdd`) */
  revisitDt?: string;

  /** 다음 방문에 권하는 시술 */
  revisitService?: ServiceType;

  /** 이미 잡은 다음 방문 예약. 없으면 아직 예약하지 않음 */
  nextReservation?: NextReservationType;
};

/** 예약할 수 있는지 표시한 시작 시각 */
export type StartTmType = {
  /** 시작 시각 (`HHmm`) */
  startTm?: string;

  /** 예약할 수 있는지 여부. 다른 예약과 겹치거나 이미 지난 시각이면 `N` */
  useYn?: "Y" | "N";
};

/** 예약할 수 있는 시각의 조회조건 */
export type StartTmFilterType = {
  /** 예약일 (`yyyyMMdd`) */
  reservationDt: string;

  /** 소요 시간 (분) */
  takeMin?: number;
};

/** 헤어 기록 화면이 넘겨받는 값. 다음 방문 예약, 예약 내역 화면도 같은 값을 받음 */
export type CustomerHairLogStateType = {
  /** 헤어 기록의 예약 번호 */
  reservationNo: number;
};
