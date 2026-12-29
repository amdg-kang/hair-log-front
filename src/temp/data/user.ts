/**
 * 백엔드가 생기기 전에 쓰는 목업 사용자 목록을 제공한다. 백엔드가 연결되면 지운다.
 */
import type { DateRangeValueType } from "@/components/common/calendar/calendarType";
import type { PagingType } from "@/components/common/paging/pagingType";
import type { UserType } from "@/features/system/user/userType";
import { addDays, formatDate } from "@/utils/dateUtil";

/** 목업 사용자 목록. `sortSeq` 순 */
export const USER_LIST: UserType[] = [
  {
    userNo: 1,
    userNm: "김지민",
    deptNm: "운영팀",
    email: "jimin.kim@example.com",
    statusCd: "ACTIVE",
    regDt: "2026-01-05",
    sortSeq: 1,
  },
  {
    userNo: 2,
    userNm: "이수현",
    deptNm: "영업팀",
    email: "suhyun.lee@example.com",
    statusCd: "ACTIVE",
    regDt: "2026-01-12",
    sortSeq: 2,
  },
  {
    userNo: 3,
    userNm: "박서준",
    deptNm: "개발팀",
    email: "seojun.park.long-address-for-truncation@example.com",
    statusCd: "DORMANT",
    regDt: "2026-02-03",
    sortSeq: 3,
  },
  {
    userNo: 4,
    userNm: "최유진",
    deptNm: "고객지원팀",
    email: "yujin.choi@example.com",
    statusCd: "ACTIVE",
    regDt: "2026-02-20",
    sortSeq: 4,
  },
  {
    userNo: 5,
    userNm: "정하늘",
    deptNm: "재무팀",
    email: "haneul.jung@example.com",
    statusCd: "BANNED",
    regDt: "2026-03-08",
    sortSeq: 5,
  },
  {
    userNo: 6,
    userNm: "한도윤",
    deptNm: "운영팀",
    email: "doyun.han@example.com",
    statusCd: "ACTIVE",
    regDt: "2026-03-15",
    sortSeq: 6,
  },
  {
    userNo: 7,
    userNm: "윤서아",
    deptNm: "인사팀",
    email: "seoa.yoon@example.com",
    statusCd: "DORMANT",
    regDt: "2026-04-01",
    sortSeq: 7,
  },
];

/** 목업 목록 조회의 조회 조건. 빈 값은 조건 없음 */
type MockUserFilterType = {
  /** 이름. 이 글자가 들어간 사용자 */
  userNm?: string;

  /** 부서 이름 */
  deptNm?: string;

  /** 상태 코드 */
  statusCd?: string;

  /** 이메일. 이 글자가 들어간 사용자 */
  email?: string;

  /** 가입일 기간 (`yyyyMMdd`). 시작일·종료일 중 빈 쪽은 거르지 않음 */
  regDt?: DateRangeValueType;
};

/** 페이징 예시에 쓰는 목업 사용자 수 */
const PAGING_USER_CNT = 123;

/** 페이징 예시에 쓰는 부서 이름 목록 */
const PAGING_DEPT_NM_LIST = ["운영팀", "영업팀", "개발팀", "고객지원팀"];

/** 페이징 예시에 쓰는 목업 사용자의 첫 가입일 (`yyyyMMdd`). 사용자마다 하루씩 늦어짐 */
const PAGING_FIRST_REG_DT = "20260101";

/** 페이징 예시에 쓰는 목업 사용자 목록 */
const PAGING_USER_LIST: UserType[] = Array.from(
  { length: PAGING_USER_CNT },
  (_, i) => ({
    userNo: 101 + i,
    userNm: `사용자 ${i + 1}`,
    deptNm: PAGING_DEPT_NM_LIST[i % PAGING_DEPT_NM_LIST.length],
    email: `user${i + 1}@example.com`,
    statusCd: i % 5 === 0 ? "DORMANT" : "ACTIVE",
    regDt: formatDate(addDays(PAGING_FIRST_REG_DT, i)),
    sortSeq: i + 1,
  }),
);

/**
 * 목록 조회 API처럼 목업 사용자 목록을 한 페이지만큼 잘라 돌려준다.
 *
 * 백엔드처럼 조회 조건으로 거른 뒤, 받은 페이징 값을 그대로 돌려주고 거른 건수를 채운다.
 *
 * @param paging 페이징 정보. 빠진 값은 1페이지, 10행, 10페이지씩
 * @param paging.pageNo 조회할 페이지 번호
 * @param paging.pageSize 한 페이지의 행 수
 * @param paging.pageGroupSize 한 그룹에 보여줄 페이지 번호 수
 * @param paging.total 전체 건수. 쓰지 않음
 * @param filter 조회 조건. 없으면 거르지 않음
 * @param filter.userNm 이름. 이 글자가 들어간 사용자
 * @param filter.deptNm 부서 이름
 * @param filter.statusCd 상태 코드
 * @param filter.email 이메일. 이 글자가 들어간 사용자
 * @param filter.regDt 가입일 기간
 * @param filter.regDt.start 시작일 (`yyyyMMdd`)
 * @param filter.regDt.end 종료일 (`yyyyMMdd`)
 * @returns 목록 조회 응답과 같은 모양
 * - `data`: 그 페이지의 사용자 목록
 * - `paging`: 페이징 정보
 */
export function getMockUserList(
  paging: Partial<PagingType>,
  filter: MockUserFilterType = {},
) {
  const pageNo = paging.pageNo ?? 1;
  const pageSize = paging.pageSize ?? 10;
  const pageGroupSize = paging.pageGroupSize ?? 10;
  const start = (pageNo - 1) * pageSize;
  const {
    userNm = "",
    deptNm = "",
    statusCd = "",
    email = "",
    regDt = { start: "", end: "" },
  } = filter;

  // 빈 조건은 거르지 않음
  const filteredUserList = PAGING_USER_LIST.filter((user) => {
    const isUserNmMatched = userNm === "" || user.userNm.includes(userNm);
    const isDeptNmMatched = deptNm === "" || user.deptNm === deptNm;
    const isStatusCdMatched = statusCd === "" || user.statusCd === statusCd;
    const isEmailMatched = email === "" || user.email.includes(email);

    // 목업의 가입일은 yyyy-MM-dd라 조건(yyyyMMdd)과 견줄 수 있게 숫자만 남김
    const userRegDt = user.regDt.replaceAll("-", "");
    const isRegDtStartMatched = regDt.start === "" || userRegDt >= regDt.start;
    const isRegDtEndMatched = regDt.end === "" || userRegDt <= regDt.end;

    return (
      isUserNmMatched &&
      isDeptNmMatched &&
      isStatusCdMatched &&
      isEmailMatched &&
      isRegDtStartMatched &&
      isRegDtEndMatched
    );
  });

  const responsePaging: PagingType = {
    pageNo,
    pageSize,
    pageGroupSize,
    total: filteredUserList.length,
  };

  return {
    data: filteredUserList.slice(start, start + pageSize),
    paging: responsePaging,
  };
}
