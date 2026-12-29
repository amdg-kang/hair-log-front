/**
 * 메뉴 데이터로 라우트(URL과 화면의 연결)를 자동으로 만드는 컴포넌트를 정의한다.
 *
 * 메뉴의 화면(`screens`)마다 라우트를 하나 만든다. 화면 파일은 `component`가 있으면 그 파일을,
 * 없으면 URL에서 찾은 파일을 쓴다. (`/system/user/list` → `features/system/user/UserList.tsx`)
 */
import { lazy, Suspense, useEffect } from "react";
import type { ComponentType, LazyExoticComponent } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import type { Location } from "react-router";
import { Layout } from "@/components/layout/Layout";
import { IS_PROD } from "@/constants/env";
import ComponentNotFound from "@/features/error/ComponentNotFound";
import NotFound from "@/features/error/NotFound";
import Home from "@/features/home/Home";
import type { CustomerHairLogStateType } from "@/features/customer/customerType";
import type { MenuType, ScreenType } from "@/features/system/menu/menuType";
import { ROUTES } from "@/router/routes";
import {
  canUseHome,
  findFirstScreen,
  loadMenuList,
  useMenuStore,
} from "@/components/layout/menuStore";
import { useRoleStore } from "@/components/layout/roleStore";
import { CUSTOMER_RESERVATION_NO } from "@/temp/data/role";

/** 화면 파일을 불러온 결과. 화면 파일은 화면 컴포넌트를 `export default`함 */
type ScreenModuleType = {
  /** 화면 컴포넌트 */
  default: ComponentType;
};

/**
 * 업무 폴더 아래의 모든 `.tsx` 파일을 불러오는 함수 모음.
 *
 * 키는 파일 경로(`/src/features/system/user/UserList.tsx`), 값은 그 파일을 불러오는 함수.
 * 홈과 에러 화면은 위에서, 고객 화면은 `App`에서 직접 가져오므로 뺌
 */
const SCREEN_FILE_MAP = import.meta.glob<ScreenModuleType>([
  "/src/features/**/*.tsx",
  "!/src/features/home/**",
  "!/src/features/error/**",
  "!/src/features/customer/**",
]);

/**
 * 화면 파일마다 화면에 들어갈 때 불러오는 컴포넌트.
 *
 * 키는 `SCREEN_FILE_MAP`과 같음. `lazy()`를 그릴 때마다 새로 만들면 화면이 처음부터 다시 그려지므로
 * 앱이 시작할 때 한 번만 만들어 둠
 */
const LAZY_SCREEN_MAP: Record<string, LazyExoticComponent<ComponentType>> = {};

for (const [filePath, loadScreen] of Object.entries(SCREEN_FILE_MAP)) {
  LAZY_SCREEN_MAP[filePath] = lazy(loadScreen);
}

/**
 * 메뉴 트리를 펼쳐 모든 화면을 한 줄로 모은다.
 *
 * @param menuList 메뉴 트리
 * @param menuList[].children 하위 메뉴
 * @param menuList[].screens 메뉴에 연결된 화면
 * @returns 화면 목록
 */
function buildScreenList(menuList: MenuType[]) {
  const screenList: ScreenType[] = [];

  for (const menu of menuList) {
    // 하위 메뉴가 있으면 그룹. 하위 메뉴의 화면을 모음
    if (menu.children) screenList.push(...buildScreenList(menu.children));

    // 하위 메뉴가 없는 메뉴에만 화면이 있음
    if (menu.screens) screenList.push(...menu.screens);
  }

  return screenList;
}

/**
 * 라우트를 만들 화면 목록을 만든다. URL이 같은 화면은 하나만 남긴다.
 *
 * 같은 URL은 모두 `component`가 없거나 모두 같은 `component`라는 규칙이 있어,
 * 어느 것을 남겨도 같은 파일이 열린다.
 *
 * @param menuList 메뉴 트리
 * @returns URL이 겹치지 않는 화면 목록
 */
function buildRouteScreenList(menuList: MenuType[]) {
  const screenMap = new Map<string, ScreenType>();

  for (const screen of buildScreenList(menuList)) {
    // 이미 라우트를 만든 URL은 건너뜀
    if (screenMap.has(screen.url)) continue;

    screenMap.set(screen.url, screen);
  }

  return [...screenMap.values()];
}

/**
 * URL 구간을 PascalCase로 바꾼다. (`code-group` → `CodeGroup`)
 *
 * @param segment URL 구간
 * @returns PascalCase 문자열
 */
function formatPascalCase(segment: string) {
  const wordList = segment.split("-");
  const capitalizedList = wordList.map(
    (word) => word.charAt(0).toUpperCase() + word.slice(1),
  );

  return capitalizedList.join("");
}

/**
 * URL에서 화면 파일 경로를 만든다.
 *
 * 마지막 구간을 뺀 나머지는 폴더가 되고, 파일명은 끝에서 두 번째 구간(업무)과 마지막 구간(화면)을 붙인다.
 * (`/system/code-group/detail` → `features/system/code-group/CodeGroupDetail.tsx`)
 *
 * @param url 화면 주소
 * @returns `src` 아래 파일 경로
 */
function getScreenFilePath(url: string) {
  const segmentList = url.split("/").filter((segment) => segment !== "");
  const folderPath = segmentList.slice(0, -1).join("/");
  const taskName = formatPascalCase(segmentList.at(-2) ?? "");
  const screenName = formatPascalCase(segmentList.at(-1) ?? "");

  return `features/${folderPath}/${taskName}${screenName}.tsx`;
}

/**
 * 화면에 연결할 파일 경로를 찾는다. `component`가 있으면 URL에서 찾지 않고 그 값을 쓴다.
 *
 * @param screen 화면
 * @param screen.url 화면 주소
 * @param screen.component 화면 파일. `src` 아래 경로
 * @returns `src` 아래 파일 경로
 */
function findScreenFilePath(screen: ScreenType) {
  return screen.component ?? getScreenFilePath(screen.url);
}

/**
 * 화면 파일을 불러오는 컴포넌트를 찾는다.
 *
 * @param filePath `src` 아래 파일 경로
 * @returns 화면 컴포넌트. 파일이 없으면 `undefined`
 */
function findLazyScreen(filePath: string) {
  return LAZY_SCREEN_MAP[`/src/${filePath}`];
}

/**
 * 화면 파일이 없는 화면을 콘솔에 알린다.
 *
 * @param screenList 라우트를 만들 화면 목록
 * @param screenList[].url 화면 주소
 * @param screenList[].component 화면 파일. `src` 아래 경로
 */
function warnMissingScreenFile(screenList: ScreenType[]) {
  for (const screen of screenList) {
    const filePath = findScreenFilePath(screen);

    // 파일이 있는 화면은 알릴 것이 없음
    if (findLazyScreen(filePath)) continue;

    console.warn(
      `[AutoRouter] 화면 파일이 없습니다. ${screen.url} → src/${filePath}`,
    );
  }
}

/** `ScreenRoute`의 props */
type ScreenRouteProps = {
  /** 그릴 화면 */
  screen: ScreenType;
};

/**
 * 화면 하나를 그린다. 화면 파일이 없으면 화면 파일 없음 화면을 그린다.
 */
function ScreenRoute({ screen }: ScreenRouteProps) {
  const filePath = findScreenFilePath(screen);
  const Screen = findLazyScreen(filePath);

  // 메뉴에는 있는데 파일이 없는 경우. 파일을 만들거나 component를 고쳐야 함
  if (!Screen)
    return <ComponentNotFound url={screen.url} filePath={filePath} />;

  return (
    // 화면 파일을 불러오는 동안은 빈 화면
    <Suspense fallback={null}>
      {/* 린트는 그릴 때 만든 컴포넌트로 보지만, Screen은 LAZY_SCREEN_MAP에 한 번만 만들어 둔 것을 꺼낸 것이라 해당 없음 */}
      {/* oxlint-disable-next-line react/static-components */}
      <Screen />
    </Suspense>
  );
}

/**
 * 메뉴 데이터로 라우트를 만들어 URL에 맞는 화면을 그린다.
 *
 * 홈과 404는 메뉴에 속하지 않으므로 직접 연결한다.
 * 화면은 화면 틀(`Layout`) 안에서 탭마다 그 탭의 주소로 그린다.
 */
export function AutoRouter() {
  const { pathname, key } = useLocation();
  const roleCd = useRoleStore((state) => state.roleCd);
  const menuList = useMenuStore((state) => state.menuList);
  const isLoaded = useMenuStore((state) => state.isLoaded);

  useEffect(() => {
    // 앱이 시작할 때 메뉴를 받음. 실패 알림은 공통 에러 처리가 띄움
    void loadMenuList();
  }, []);

  useEffect(() => {
    // 운영에서는 내부 파일 경로를 콘솔에 남기지 않음
    if (IS_PROD) return;

    // 메뉴가 오기 전. 알릴 화면이 없음
    if (!isLoaded) return;

    // 화면을 열지 않아도 빠진 파일을 한 번에 알 수 있게 메뉴가 오면 바로 알림
    warnMissingScreenFile(buildRouteScreenList(menuList));
  }, [menuList, isLoaded]);

  // Navigate는 처음 그릴 때만 이동하므로, 같은 주소로 다시 와도 이동하도록 이동마다 바뀌는 key를 줌
  // 고객은 직원 화면을 볼 수 없으므로 어느 주소로 오든 자기 헤어 기록으로 보냄
  if (roleCd === "CUSTOMER") {
    const state: CustomerHairLogStateType = {
      reservationNo: CUSTOMER_RESERVATION_NO,
    };

    return (
      <Navigate key={key} to={ROUTES.CUSTOMER_HAIR_LOG} state={state} replace />
    );
  }

  // 메뉴가 오기 전에 라우트를 만들면 업무 화면 주소가 모두 404로 잠깐 보이므로, 오기 전에는 그리지 않음
  if (!isLoaded) return null;

  const hasHome = canUseHome(menuList);
  const firstScreen = findFirstScreen(menuList);

  // 홈이 없는 본사 관리자는 홈 대신 맨 앞 메뉴의 화면을 봄
  if (!hasHome && firstScreen && pathname === ROUTES.HOME) {
    return <Navigate key={key} to={firstScreen.url} replace />;
  }

  // 조회에 실패했으면 메뉴가 비어 있음. 업무 화면 없이 홈과 404만 연결
  const screenList = buildRouteScreenList(menuList);

  /**
   * 주소에 맞는 화면을 그린다. 화면 틀이 탭마다 그 탭의 주소로 부른다.
   *
   * @param location 그릴 화면의 주소
   * @returns 주소에 맞는 화면
   */
  function renderScreen(location: Location) {
    return (
      <Routes location={location}>
        {/* 화면 틀은 홈 탭을 늘 숨겨 두고 그리므로, 홈이 없는 사용자에게는 빈 화면을 연결함 */}
        <Route path={ROUTES.HOME} element={hasHome ? <Home /> : null} />

        {screenList.map((screen) => (
          <Route
            key={screen.url}
            path={screen.url}
            element={<ScreenRoute screen={screen} />}
          />
        ))}

        {/* 위에서 맞는 경로가 없을 때의 404 화면. 항상 마지막에 배치 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    );
  }

  return <Layout renderScreen={renderScreen} />;
}
