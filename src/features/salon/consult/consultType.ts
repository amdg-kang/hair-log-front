/**
 * 고객 상담 업무의 타입을 정의한다.
 */
import type { ReservationType } from "@/features/salon/reservation/reservationType";

/** 모발 상태 코드. `LV1` 건강모, `LV2` 가벼운 손상, `LV3` 중간 손상, `LV4` 높은 손상 */
export type DamageCdType = "LV1" | "LV2" | "LV3" | "LV4";

/** 염색약 배합과 시술 시간 */
export type RecipeType = {
  /** 총 배합량 (g) */
  totalGram?: number | null;

  /** 1제 중 8-NB의 비율 (%). 나머지는 8-MT */
  baseRate?: number | null;

  /** 1제를 1로 봤을 때 2제(산화제)의 양 (예: `1.5`) */
  oxidRatio?: number;

  /** 산화제 농도 (%) */
  oxidRate?: number;

  /** 시술 시간 (분). 염색은 자연 방치 시간 */
  workMin?: number | null;

  /** 열처리 시간 (분). 염색에만 씀 */
  heatMin?: number | null;
};

/** 지난 방문 때의 컬러와 배합 */
export type PrevRecipeType = RecipeType & {
  /** 방문일 (`yyyyMMdd`) */
  visitDt?: string;

  /** 스타일 이름 (예: `애쉬 브라운`) */
  styleNm?: string;
};

/** 예약 한 건의 상담 기록. 예약 정보와 배합, 홈케어 안내를 함께 담음 */
export type ConsultType = ReservationType &
  RecipeType & {
    /** 모발 상태 코드 */
    damageCd?: DamageCdType;

    /** 고객 요청 */
    requestMemo?: string;

    /** 홈케어 안내: 드라이 */
    dryMemo?: string;

    /** 홈케어 안내: 에센스 */
    essenceMemo?: string;

    /** 홈케어 안내: 샴푸 */
    shampooMemo?: string;

    /** 다시 방문하기를 권하는 기간 (일) */
    revisitDay?: number;

    /** 지난 방문 때의 배합. 처음 온 고객은 없음 */
    prevRecipe?: PrevRecipeType;
  };

/**
 * 고객 상담 화면이 넘겨받는 값. 메뉴로 열면 없음.
 *
 * 컬러 레시피, 시술 설정, 홈케어 카드도 같은 값을 받고, 이 화면들은 값이 꼭 있어야 함
 */
export type ConsultDetailStateType = {
  /** 상담할 예약 번호 */
  reservationNo: number;
};
