/**
 * 화면 맨 위의 상단 막대를 정의한다.
 *
 * PC는 매장 이름, 알림, 프로필을, 모바일은 로고, 알림, 프로필을 보여준다. 디자이너 메뉴가 아니면 알림과 프로필 대신 디자이너 화면으로 가는 버튼을 둔다. 디자이너 메뉴가 없는 본사 관리자에게는 모두 두지 않는다.
 * 로컬·개발 환경의 PC에는 태블릿·모바일 화면을 미리 보는 개발용 기기 전환 버튼도 둔다.
 */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation, useNavigate } from "react-router";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { Logo } from "@/components/layout/Logo";
import { APP_ENV, IS_PROD } from "@/constants/env";
import { ROUTES } from "@/router/routes";
import {
  loadTimerList,
  stopTimerList,
  useTimerStore,
} from "@/features/salon/timer/timerStore";
import { isEndingTimer } from "@/features/salon/timer/timerUtil";
import { DESIGNER } from "@/temp/data/designer";
import {
  canUseHome,
  findActiveGroup,
  findMenu,
  isDesignerMenu,
  loadMenuList,
  useMenuStore,
} from "@/components/layout/menuStore";
import {
  restoreRole,
  ROLE_NM,
  useRoleStore,
} from "@/components/layout/roleStore";
import {
  HOME_MENU_TAB_TITLE,
  useMenuTabStore,
} from "@/components/layout/menuTabStore";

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
  async function moveToFrameLocation() {
    const frameWindow = frameRef.current?.contentWindow;

    // 프레임이 아직 열리지 않았으면 옮길 곳이 없음
    if (!frameWindow) return;

    const { pathname, search } = frameWindow.location;

    // react-router는 navigate의 state를 history.state의 usr에 둠
    const state = frameWindow.history.state?.usr ?? null;

    // 프레임에서 역할을 바꿨으면 그 역할의 메뉴를 받아야 화면을 열 수 있음
    restoreRole();
    await loadMenuList();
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
    if (isFrameOpen && !willFrameOpen) void moveToFrameLocation();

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
  const navigate = useNavigate();
  const menuList = useMenuStore((state) => state.menuList);
  const activeTabId = useMenuTabStore((state) => state.activeTabId);
  const activeMenu = findMenu(menuList, activeTabId ?? "");
  const activeGroup = findActiveGroup(menuList, activeTabId);
  const isDesignerGroup = isDesignerMenu(activeGroup);
  const hasHome = canUseHome(menuList);
  const roleNm = useRoleStore((state) => ROLE_NM[state.roleCd]);
  const title = activeMenu?.headerTitle ?? DESIGNER.shopNm;
  const hasEndingTimer = useTimerStore((state) =>
    state.timerList.some(isEndingTimer),
  );

  // 어느 화면에서나 알림을 보여주므로, 타이머를 쓰는 화면 대신 늘 떠 있는 상단 막대에서 받음
  useEffect(() => {
    // 시술을 하지 않는 본사 관리자에게는 알림이 필요 없음
    if (!hasHome) return;

    void loadTimerList();

    // 상단 막대가 없는 고객 화면에 직원용 알림이 뜨지 않게 함
    return stopTimerList;
  }, [hasHome]);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-surface px-4 lg:h-19 lg:px-10">
      <Link
        to={ROUTES.HOME}
        aria-label={HOME_MENU_TAB_TITLE}
        className="lg:hidden"
      >
        <Logo />
      </Link>

      <div className="hidden min-w-0 items-center gap-3.5 lg:flex">
        <b className="truncate text-body font-bold">{title}</b>
        <Badge color="primary">PILOT</Badge>
      </div>

      <div className="ml-auto flex items-center gap-3">
        {/* 개발용 기기 전환. 운영과, 미리보기 프레임 안의 앱에서는 그리지 않음 */}
        {!IS_PROD && !IS_FRAMED && <DeviceSwitch />}

        {/* 개발·운영 서버와 헷갈리지 않게 환경을 표시. 운영에서는 표시하지 않음 */}
        {!IS_PROD && (
          <span className="hidden items-center gap-1.5 rounded-full bg-warning-soft px-2.5 py-1 text-xs font-bold text-warning-ink lg:inline-flex">
            <span className="size-1.5 rounded-full bg-warning" />
            {APP_ENV.toUpperCase()}
          </span>
        )}

        {isDesignerGroup && (
          <>
            <span className="relative">
              <Button
                variant="ghost"
                size="lg"
                icon="bell"
                aria-label="시술 알림"
                onClick={() => navigate("/salon/timer/list")}
              />

              {/* 곧 끝나는 시술이 있을 때만 새 알림 점 */}
              {hasEndingTimer && (
                <span className="pointer-events-none absolute top-2 right-2.5 size-2 rounded-full border border-surface bg-accent" />
              )}
            </span>

            {/* 모바일은 사진만 둠 */}
            <button
              type="button"
              aria-label={`${DESIGNER.designerNm} ${roleNm} 개인 정산`}
              className="flex items-center gap-2.5 lg:border-l lg:border-border lg:pl-4.25"
              onClick={() => navigate("/salon/settlement/detail")}
            >
              <img
                src={DESIGNER.profileImage}
                alt=""
                className="size-8.5 rounded-full lg:size-9.5"
              />
              <span className="hidden text-sm lg:inline">
                {DESIGNER.designerNm} {roleNm}
              </span>
              <Icon name="chevron-down" size="lg" className="hidden lg:block" />
            </button>
          </>
        )}

        {/* 디자이너 메뉴도 쓰는 원장만 돌아갈 곳이 있음 */}
        {!isDesignerGroup && hasHome && (
          <Button
            variant="soft"
            size="lg"
            icon="arrow-left"
            onClick={() => navigate(ROUTES.HOME)}
          >
            디자이너 화면
          </Button>
        )}
      </div>
    </header>
  );
}
