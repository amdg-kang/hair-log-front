/**
 * 백엔드가 생기기 전에 쓰는 목업 예약 목록을 제공한다. 백엔드가 연결되면 지운다.
 *
 * 언제 열어도 오늘 예약이 보이도록 예약일을 오늘로 둔다.
 */
import type { ReservationType } from "@/features/salon/reservation/reservationType";
import { today } from "@/utils/dateUtil";

/** 목업 예약 목록. 시작 시각 순 */
export const RESERVATION_LIST: ReservationType[] = [
  {
    reservationNo: 1,
    customerNm: "김지민",
    serviceCd: "FULL_COLOR",
    serviceNm: "전체 염색",
    styleNm: "애쉬 브라운",
    reservationDt: today(),
    startTm: "1400",
    takeMin: 90,
    sourceCd: "NAVER",
    statusCd: "CONFIRMED",
  },
  {
    reservationNo: 2,
    customerNm: "최윤아",
    serviceCd: "LAYERED_CUT",
    serviceNm: "레이어드 컷",
    reservationDt: today(),
    startTm: "1530",
    takeMin: 60,
    sourceCd: "PHONE",
    statusCd: "CONFIRMED",
  },
  {
    reservationNo: 3,
    customerNm: "정다현",
    serviceCd: "VOLUME_MAGIC",
    serviceNm: "볼륨 매직",
    reservationDt: today(),
    startTm: "1630",
    takeMin: 120,
    sourceCd: "NAVER",
    statusCd: "CONFIRMED",
  },
  {
    reservationNo: 4,
    customerNm: "오민지",
    serviceCd: "SCALP_CARE",
    serviceNm: "두피 케어",
    reservationDt: today(),
    startTm: "1830",
    takeMin: 60,
    sourceCd: "NAVER",
    statusCd: "CONFIRMED",
  },
];
