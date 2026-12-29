/**
 * 포트폴리오 업무의 타입을 정의한다.
 */

/** 스타일 코드. `ASH_BROWN` 애쉬 브라운, `GLAM_WAVE` 글램 웨이브, `COPPER_BOB` 코퍼 보브 */
export type PortfolioStyleCdType = "ASH_BROWN" | "GLAM_WAVE" | "COPPER_BOB";

/** 형식 코드. `NAVER` 네이버 플레이스, `INSTAGRAM` 인스타그램, `REELS` 릴스 */
export type PortfolioFormatCdType = "NAVER" | "INSTAGRAM" | "REELS";

/** 포트폴리오 이미지 하나 */
export type PortfolioType = {
  /** 스타일 코드 */
  styleCd?: PortfolioStyleCdType;

  /** 이미지에 넣을 시술 이름 */
  serviceNm?: string;

  /** 형식 코드 */
  formatCd?: PortfolioFormatCdType;

  /** 홍보용 이미지 사용 동의를 확인했는지 여부. 확인하지 않았으면 `null` */
  consentYn?: "Y" | null;
};

/** 포트폴리오 화면이 넘겨받는 값. 메뉴로 열면 없음 */
export type PortfolioEditStateType = {
  /** 시술 이름을 가져올 예약 번호 */
  reservationNo: number;
};
