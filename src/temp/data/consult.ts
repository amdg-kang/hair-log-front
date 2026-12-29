/**
 * 백엔드가 생기기 전에 쓰는 목업 상담 기록을 제공한다. 백엔드가 연결되면 지운다.
 */
import type { ConsultType } from "@/features/salon/consult/consultType";
import { addDays, today } from "@/utils/dateUtil";

/** 상담을 처음 열 때 채워 둘 값 */
export const DEFAULT_CONSULT: ConsultType = {
  styleNm: "애쉬 브라운",
  damageCd: "LV3",
  totalGram: 120,
  baseRate: 70,
  oxidRatio: 1,
  oxidRate: 6,
  workMin: 25,
  heatMin: 5,
  dryMemo: "뿌리부터 말리고 끝은 손으로 안쪽을 향해 가볍게 말아 주세요.",
  essenceMemo: "물기를 닦은 뒤 에센스 한 펌프를 모발 끝에 발라 주세요.",
  shampooMemo: "미지근한 물로 헹구고 모발에 맞는 샴푸로 부드럽게 씻어 주세요.",
  revisitDay: 28,
};

/** 목업 상담 기록 목록. 상담을 저장하면 여기에 더함 */
export const CONSULT_LIST: ConsultType[] = [
  {
    reservationNo: 1,
    requestMemo:
      "붉은 기는 줄이고, 아침에 손으로만 말려도 끝이 안쪽으로 모이면 좋겠어요.",
    prevRecipe: {
      visitDt: addDays(today(), -42),
      styleNm: "애쉬 브라운",
      totalGram: 120,
      baseRate: 70,
      oxidRatio: 1,
      oxidRate: 6,
      workMin: 25,
      heatMin: 5,
    },
  },
];
