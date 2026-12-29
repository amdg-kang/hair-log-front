/**
 * 목록 조회의 페이징 타입을 정의한다.
 */

/**
 * 페이징 정보. 목록 조회의 요청(`options.paging`)과 응답(`res.paging`)에 같이 쓴다.
 *
 * 백엔드는 요청으로 받은 `pageNo`, `pageSize`, `pageGroupSize`를 그대로 돌려주고 `total`을 채움.
 * 화면은 받은 값을 그대로 `Grid`·`Paging`에 넘기고, 바뀐 값을 그대로 다시 요청에 넘김
 */
export type PagingType = {
  /** 현재 페이지. 1부터 */
  pageNo: number;

  /** 한 페이지의 행 수 */
  pageSize: number;

  /** 한 그룹에 보여줄 페이지 번호 수 (PC) */
  pageGroupSize: number;

  /** 전체 건수. 응답에만 있음 */
  total: number;
};
