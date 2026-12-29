/**
 * 메뉴와 화면의 타입을 정의한다.
 *
 * 필드 이름은 임시다. DB가 만들어지면 DB 컬럼 이름으로 바꾼다.
 */

/**
 * 메뉴에 연결된 화면 하나.
 *
 * 메뉴에 보이지 않는 화면(상세, 수정 등)도 소속 메뉴의 `screens`에 들어감
 */
export type ScreenType = {
  /** 화면 고유값 */
  id: string;

  /** 화면 제목 */
  title: string;

  /** 화면 설명 */
  description: string;

  /** 대표 화면 여부. `Y`면 메뉴를 눌렀을 때 열리는 화면 */
  primary: "Y" | "N";

  /** 화면 주소 (예: `/system/user/list`) */
  url: string;

  /**
   * 화면 파일. `src` 아래 경로를 확장자까지 씀 (예: `features/system/user/UserList.tsx`).
   *
   * URL과 파일 위치가 다른 예외에만 적음. 없으면 URL에서 파일을 찾음
   */
  component?: string;
};

/** 메뉴 하나. 하위 메뉴(`children`)가 있으면 그룹이고 눌러도 이동하지 않음 */
export type MenuType = {
  /** 메뉴 고유값 */
  id: string;

  /** 메뉴 이름 */
  label: string;

  /** 모바일 하단 탭바에 쓰는 짧은 이름 (예: `예약`). 있는 메뉴만 하단 탭바에 둠 */
  labelMO?: string;

  /** 메뉴 이름 옆 배지로 보여줄 건수 (예: 진행 중인 타이머 수). 없으면 배지를 그리지 않음 */
  count?: number;

  /** 상단 막대에 매장 이름 대신 보여줄 이름. 매장에 속하지 않는 본사 메뉴에만 있음 */
  headerTitle?: string;

  /** 홈(오늘의 살롱)을 맨 앞에 두는 그룹인지 여부. 디자이너 메뉴 그룹에만 `Y`. 이 그룹이 없는 사용자는 홈도 볼 수 없음 */
  homeYn?: "Y" | "N";

  /** Lucide 아이콘 이름 (예: `settings`). 있으면 단계와 상관없이 메뉴 이름 앞에 그림 */
  icon?: string;

  /** 하위 메뉴 */
  children?: MenuType[];

  /** 이 메뉴에 연결된 화면. 하위 메뉴가 없는 메뉴에만 있음 */
  screens?: ScreenType[];
};
