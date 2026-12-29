/**
 * 사용자 업무의 타입을 정의한다.
 */

/** 사용자 상태 코드. `ACTIVE` 활성, `DORMANT` 휴면, `BANNED` 정지 */
export type UserStatusCdType = "ACTIVE" | "DORMANT" | "BANNED";

/** 사용자 목록의 한 줄 */
export type UserType = {
  /** 사용자 번호 */
  userNo: number;

  /** 이름 */
  userNm: string;

  /** 부서 이름 */
  deptNm: string;

  /** 이메일 */
  email: string;

  /** 상태 코드 */
  statusCd: UserStatusCdType;

  /** 가입일 (`YYYY-MM-DD`) */
  regDt: string;

  /** 표시 순서 (1부터) */
  sortSeq: number;
};

/** 사용자 상세 화면이 넘겨받는 값. 목록에서 `navigate(url, { state })`로 넘김 */
export type UserDetailStateType = {
  /** 사용자 번호 */
  userNo: number;
};
