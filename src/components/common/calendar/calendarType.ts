/**
 * 날짜 입력(`DatePicker`, `DateRangePicker`)과 공휴일 계산이 함께 쓰는 타입을 정의한다.
 *
 * 화면은 이 파일 대신 `@/components/common/form/Form`에서 가져온다.
 */

/** `DateRangePicker`의 값. 날짜는 `yyyyMMdd`, 고르지 않았으면 빈 문자열 */
export type DateRangeValueType = {
  /** 시작일 */
  start: string;

  /** 종료일 */
  end: string;
};

/** 빠른 기간의 단위. `D` 일, `W` 주, `M` 개월, `Y` 년 */
export type DateQuickUnitType = "D" | "W" | "M" | "Y";

/**
 * 빠른 기간 하나. 오늘을 종료일로 하고, 시작일은 오늘에서 그 기간만큼 앞.
 *
 * 칩 이름은 자동으로 만듦 (`0D` 당일, `7D` 7일, `1W` 1주일, `3M` 3개월, `1Y` 1년)
 */
export type DateQuickType = {
  /** 기간의 수. `D`의 0은 당일 */
  count: number;

  /** 기간의 단위 */
  unit: DateQuickUnitType;
};

/**
 * 공휴일 공통코드 하나. 당일만 등록하고, 연휴와 대체공휴일은 계산함
 */
export type HolidayCodeType = {
  /** 날짜 `MMdd`. 음력이면 음력 날짜 */
  cd: string;

  /** 공휴일 이름. 달력 칸에 그대로 보여주므로 4자 이내 */
  cdNm: string;

  /** 양력·음력. `S` 양력, `L` 음력 */
  etc1: string;

  /** 연휴 여부. `Y`면 당일 앞뒤 하루씩 3일 연휴 (설날·추석) */
  etc2: string;

  /**
   * 대체공휴일 여부. `Y`면 겹칠 때 대체공휴일이 생김.
   *
   * 연휴는 일요일·다른 공휴일과 겹칠 때, 그 밖은 토요일·일요일·다른 공휴일과 겹칠 때
   */
  etc3: string;
};

/**
 * 공휴일의 종류.
 *
 * - `holiday`: 공휴일 당일
 * - `long`: 연휴의 전날·다음날
 * - `alt`: 대체공휴일
 */
export type HolidayKindType = "holiday" | "long" | "alt";

/** 달력 칸에 보여줄 공휴일 정보 */
export type HolidayType = {
  /** 종류 */
  kind: HolidayKindType;

  /** 칸에 보여줄 이름. 연휴의 전날·다음날은 빈 문자열 */
  name: string;

  /** 마우스를 올리면 보여줄 설명 (예: `설날 연휴`, `대체공휴일 (개천절)`) */
  title: string;
};
