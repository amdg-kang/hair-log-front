/**
 * 화면 맨 위의 상단 막대를 정의한다.
 *
 * PC는 경로 표시, 환경 표시, 알림을 보여주고, 모바일은 로고·화면 제목, 빠른 이동, 알림을 보여준다.
 * 로컬·개발 환경의 PC에는 태블릿·모바일 화면을 미리 보는 개발용 기기 전환 버튼도 둔다.
 */
import { Fragment, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation, useNavigate } from "react-router";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { Logo } from "@/components/layout/Logo";
import { APP_ENV, IS_PROD } from "@/constants/env";
import type { MenuType } from "@/features/system/menu/menuType";
import { ROUTES } from "@/router/routes";
import { openMenuSearch } from "@/components/layout/layoutStore";
import {
  findMenuChain,
  findMenuScreen,
  findPrimaryScreen,
  useMenuStore,
} from "@/components/layout/menuStore";
import {
  HOME_MENU_TAB_ID,
  HOME_MENU_TAB_TITLE,
  useMenuTabStore,
} from "@/components/layout/menuTabStore";

/**
 * 경로 표시에 쓸 이름 목록을 만든다. (예: `권한 › 역할·권한 › 역할별 권한`)
 *
 * 대표 화면이 아닌 화면(상세 등)이면 마지막에 화면 제목을 덧붙인다.
 *
 * @param menuList 메뉴 트리
 * @param activeTabId 지금 탭의 id. 메뉴에 없는 주소면 `null`
 * @param pathname 지금 주소
 * @returns 1단계 메뉴부터 지금 화면까지의 이름. 홈이나 메뉴에 없는 주소면 빈 배열
 */
function buildCrumbList(
  menuList: MenuType[],
  activeTabId: string | null,
  pathname: string,
) {
  // 홈(메인 화면)은 메뉴가 아니므로 경로도 화면 이름도 보여주지 않음
  if (activeTabId === HOME_MENU_TAB_ID) return [];

  // 메뉴에 없는 주소(404). 보여줄 경로가 없음
  if (activeTabId === null) return [];

  const menuChain = findMenuChain(menuList, activeTabId);
  const crumbList = menuChain.map((menu) => menu.label);
  const menu = menuChain.at(-1);
  const screen = menu ? findMenuScreen(menu, pathname) : undefined;
  const isPrimaryScreen = menu ? screen === findPrimaryScreen(menu) : true;

  // 대표 화면은 메뉴 이름이 곧 화면 이름. 그 밖의 화면(상세 등)만 화면 제목을 덧붙임
  if (screen && !isPrimaryScreen) crumbList.push(screen.title);

  return crumbList;
}

/** 개발용 기기 전환에서 고를 수 있는 기기 */
type DeviceType = "pc" | "tablet" | "mobile";

/** 기기 전환 버튼 하나 */
type DeviceItemType = {
  /** 기기 */
  device: DeviceType;

  /** 버튼 설명 */
  label: string;

  /** 버튼 아이콘 */
  icon: string;

  /** 미리보기 프레임의 폭(px). PC는 프레임 없이 그대로 보므로 없음 */
  width?: number;

  /** 미리보기 프레임의 높이(px). 창보다 크면 창에 맞춤 */
  height?: number;
};

/** 기기 전환 버튼 목록 */
const DEVICE_LIST: DeviceItemType[] = [
  { device: "pc", label: "PC", icon: "monitor" },
  {
    device: "tablet",
    label: "태블릿 (820px)",
    icon: "tablet",
    width: 820,
    height: 1180,
  },
  {
    device: "mobile",
    label: "모바일 (390px)",
    icon: "smartphone",
    width: 390,
    height: 844,
  },
];

/** 고른 기기를 저장하는 localStorage 키. 새로고침해도 유지 */
const DEVICE_KEY = "aws.device";

/** 기기 전환 버튼을 펼쳤는지 저장하는 localStorage 키 */
const DEVICE_SWITCH_OPEN_KEY = "aws.deviceSwitchOpen";

/** 미리보기 프레임 안에서 열린 앱인지 여부. 프레임 안에는 기기 전환 버튼을 그리지 않음 */
const IS_FRAMED = window.self !== window.top;

/** 기기 전환 버튼의 공통 클래스 */
const DEVICE_BUTTON_CLASS =
  "grid size-7 place-items-center rounded-full transition-colors";

/**
 * 저장해 둔 값을 기기로 바꾼다.
 *
 * @param value localStorage에 저장한 값
 * @returns 기기. 저장한 값이 없거나 목록에 없는 값이면 `pc`
 */
function toDevice(value: string | null): DeviceType {
  const item = DEVICE_LIST.find((deviceItem) => deviceItem.device === value);

  return item?.device ?? "pc";
}

/**
 * 개발용 기기 전환 버튼을 그린다. 태블릿·모바일을 고르면 지금 화면을 그 폭의 프레임에 띄운다.
 *
 * 첫 아이콘으로 버튼 묶음을 접고 편다. 프레임 안의 앱은 실제 기기처럼 창 폭으로 화면 모드를 정한다.
 */
function DeviceSwitch() {
  const location = useLocation();
  const navigate = useNavigate();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [device, setDevice] = useState(() =>
    toDevice(localStorage.getItem(DEVICE_KEY)),
  );
  const [isOpen, setIsOpen] = useState(
    () => localStorage.getItem(DEVICE_SWITCH_OPEN_KEY) === "Y",
  );
  const [frameSrc, setFrameSrc] = useState(
    () => location.pathname + location.search,
  );
  const frameItem = DEVICE_LIST.find(
    (deviceItem) => deviceItem.device === device && deviceItem.width,
  );

  /**
   * 기기 전환 버튼 묶음을 접거나 편다.
   */
  function toggleDeviceSwitch() {
    const nextOpen = !isOpen;

    setIsOpen(nextOpen);
    localStorage.setItem(DEVICE_SWITCH_OPEN_KEY, nextOpen ? "Y" : "N");
  }

  /**
   * 프레임에서 보던 화면으로 옮긴다. 프레임에서 PC로 돌아올 때 같은 화면을 이어 보기 위해서다.
   */
  function moveToFrameLocation() {
    const frameWindow = frameRef.current?.contentWindow;

    // 프레임이 아직 열리지 않았으면 옮길 곳이 없음
    if (!frameWindow) return;

    const { pathname, search } = frameWindow.location;

    // react-router는 navigate의 state를 history.state의 usr에 둠
    const state = frameWindow.history.state?.usr ?? null;

    navigate(pathname + search, { state });
  }

  /**
   * 기기를 고른다.
   *
   * @param nextDevice 고른 기기
   */
  function selectDevice(nextDevice: DeviceType) {
    const isFrameOpen = device !== "pc";
    const willFrameOpen = nextDevice !== "pc";

    // 프레임에서 PC로 돌아오면 프레임에서 보던 화면을 이어 봄
    if (isFrameOpen && !willFrameOpen) moveToFrameLocation();

    // PC에서 프레임으로 가면 지금 화면을 프레임에 띄움. 태블릿↔모바일은 프레임 크기만 바꿈
    if (!isFrameOpen && willFrameOpen) {
      setFrameSrc(location.pathname + location.search);
    }

    setDevice(nextDevice);
    localStorage.setItem(DEVICE_KEY, nextDevice);
  }

  const buttonGroup = (
    <div
      role="group"
      aria-label="기기 전환 (개발용)"
      className="flex w-fit items-center gap-0.5 rounded-full border border-border bg-surface/60 p-0.5 text-text-subtle"
    >
      <button
        type="button"
        title={isOpen ? "기기 전환 접기" : "기기 전환 펼치기"}
        aria-label={isOpen ? "기기 전환 접기" : "기기 전환 펼치기"}
        aria-expanded={isOpen}
        className={`${DEVICE_BUTTON_CLASS} hover:text-text-muted`}
        onClick={toggleDeviceSwitch}
      >
        <Icon
          name={isOpen ? "chevron-right" : "monitor-smartphone"}
          size="sm"
        />
      </button>

      {/* 펼쳤을 때만 기기 버튼을 그림 */}
      {isOpen &&
        DEVICE_LIST.map((deviceItem) => {
          const isSelected = deviceItem.device === device;

          return (
            <button
              key={deviceItem.device}
              type="button"
              title={deviceItem.label}
              aria-label={deviceItem.label}
              aria-pressed={isSelected}
              className={`${DEVICE_BUTTON_CLASS} ${isSelected ? "bg-surface-strong text-text" : "hover:text-text-muted"}`}
              onClick={() => selectDevice(deviceItem.device)}
            >
              <Icon name={deviceItem.icon} size="sm" />
            </button>
          );
        })}
    </div>
  );

  return (
    <>
      <div className="hidden lg:block">{buttonGroup}</div>

      {/*
        태블릿·모바일을 골랐을 때만 화면 전체를 덮고 프레임을 띄움.
        상단 막대(z-20) 안에 두면 z-index가 막대 안에서만 견주어져 다른 층에 가릴 수 있으므로 body에 그림
      */}
      {frameItem &&
        createPortal(
          <div className="fixed inset-0 z-50 flex flex-col items-center gap-3 overflow-auto bg-surface-strong p-4">
            {/* 프레임이 상단 막대를 덮으므로 전환 버튼을 프레임 위에 다시 둠 */}
            {buttonGroup}

            <iframe
              ref={frameRef}
              src={frameSrc}
              title="기기별 미리보기"
              className="box-content shrink-0 rounded-3xl border-8 border-text bg-bg"
              style={{
                width: frameItem.width,
                height: `min(${frameItem.height}px, calc(100dvh - 7rem))`,
              }}
            />
          </div>,
          document.body,
        )}
    </>
  );
}

/**
 * 상단 막대를 그린다.
 */
export function Header() {
  const location = useLocation();
  const menuList = useMenuStore((state) => state.menuList);
  const activeTabId = useMenuTabStore((state) => state.activeTabId);
  const crumbList = buildCrumbList(menuList, activeTabId, location.pathname);
  const title = crumbList.at(-1) ?? "";

  return (
    <header className="sticky top-0 z-20 -mx-4 flex h-15 items-center gap-2.5 bg-bg px-4 lg:-mx-7 lg:h-17 lg:px-7">
      {/* 모바일: 로고를 누르면 홈. 옆에 지금 화면 제목 */}
      <div className="flex min-w-0 items-center gap-2.5 lg:hidden">
        <Link to={ROUTES.HOME} aria-label={HOME_MENU_TAB_TITLE}>
          <Logo markOnly />
        </Link>
        <b className="truncate text-base">{title}</b>
      </div>

      {/* PC: 1단계 메뉴부터 지금 화면까지의 경로. 마지막(지금 화면)만 진하게 */}
      <nav
        aria-label="현재 위치"
        className="hidden min-w-0 items-center gap-1.5 text-sm text-text-subtle lg:flex"
      >
        {crumbList.map((crumb, i) => {
          const isLast = i === crumbList.length - 1;

          return (
            <Fragment key={`${i}-${crumb}`}>
              {/* 이름 사이에만 구분 화살표 */}
              {i > 0 && <Icon name="chevron-right" size="sm" />}

              <span
                className={`truncate ${isLast ? "font-semibold text-text" : ""}`}
              >
                {crumb}
              </span>
            </Fragment>
          );
        })}
      </nav>

      <div className="ml-auto flex items-center gap-2">
        {/* 개발용 기기 전환. 운영과, 미리보기 프레임 안의 앱에서는 그리지 않음 */}
        {!IS_PROD && !IS_FRAMED && <DeviceSwitch />}

        {/* 개발·운영 서버와 헷갈리지 않게 환경을 표시. 운영에서는 표시하지 않음 */}
        {!IS_PROD && (
          <span className="hidden items-center gap-1.5 rounded-full bg-warning-soft px-2.5 py-1 text-xs font-bold text-warning-ink lg:inline-flex">
            <span className="size-1.5 rounded-full bg-warning" />
            {APP_ENV.toUpperCase()}
          </span>
        )}

        {/* 모바일은 왼쪽 메뉴가 없으므로 빠른 이동 버튼을 상단에 둠 */}
        <Button
          variant="ghost"
          icon="search"
          aria-label="빠른 이동"
          className="lg:hidden"
          onClick={openMenuSearch}
        />

        {/* 알림은 아직 기능이 없음. 새 알림 표시(점)는 모양만 */}
        <span className="relative">
          <Button variant="line" icon="bell" aria-label="알림" />
          <span className="pointer-events-none absolute top-2 right-2 size-2 rounded-full border-2 border-surface bg-danger" />
        </span>
      </div>
    </header>
  );
}
