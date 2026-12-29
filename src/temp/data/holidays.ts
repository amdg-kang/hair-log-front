/**
 * 백엔드가 생기기 전에 쓰는 공휴일 공통코드 목업을 제공한다. 공통코드 API가 생기면 지운다.
 *
 * 공휴일 당일만 둔다. 연휴의 전날·다음날과 대체공휴일은 달력이 계산한다.
 */
import type { HolidayCodeType } from "@/components/common/calendar/calendarType";

/** 공휴일 공통코드 목록 */
export const HOLIDAY_CODE_LIST: HolidayCodeType[] = [
  { cd: "0101", cdNm: "새해", etc1: "S", etc2: "N", etc3: "N" },
  { cd: "0101", cdNm: "설날", etc1: "L", etc2: "Y", etc3: "Y" },
  { cd: "0301", cdNm: "삼일절", etc1: "S", etc2: "N", etc3: "Y" },
  { cd: "0505", cdNm: "어린이날", etc1: "S", etc2: "N", etc3: "Y" },
  { cd: "0408", cdNm: "석탄일", etc1: "L", etc2: "N", etc3: "Y" },
  { cd: "0606", cdNm: "현충일", etc1: "S", etc2: "N", etc3: "N" },
  { cd: "0815", cdNm: "광복절", etc1: "S", etc2: "N", etc3: "Y" },
  { cd: "0815", cdNm: "추석", etc1: "L", etc2: "Y", etc3: "Y" },
  { cd: "1003", cdNm: "개천절", etc1: "S", etc2: "N", etc3: "Y" },
  { cd: "1009", cdNm: "한글날", etc1: "S", etc2: "N", etc3: "Y" },
  { cd: "1225", cdNm: "성탄절", etc1: "S", etc2: "N", etc3: "Y" },
];
