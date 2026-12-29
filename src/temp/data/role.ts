/**
 * 로그인 기능이 생기기 전에 쓰는 역할별 목업 권한을 제공한다. 백엔드가 연결되면 지운다.
 */
import type { RoleCdType } from "@/components/layout/roleStore";

/** 역할마다 쓸 수 있는 화면 URL의 앞부분. 이 URL의 메뉴만 보임 */
export const ROLE_URL_LIST: Record<RoleCdType, string[]> = {
  HQ: ["/management/franchise/"],
  OWNER: ["/salon/", "/management/store/"],
  DESIGNER: ["/salon/"],
  CUSTOMER: [],
};

/** 고객 역할로 볼 헤어 기록의 예약 번호. 실제 고객은 링크로 자기 기록에 들어옴 */
export const CUSTOMER_RESERVATION_NO = 1;
