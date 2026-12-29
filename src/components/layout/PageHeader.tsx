/**
 * 업무 화면 맨 위에 넣는 머리말을 정의한다.
 *
 * 제목과 설명은 메뉴 데이터에서 그리고, 화면은 제목 아래 문구와 오른쪽에 둘 버튼만 넘긴다.
 * 설명은 제목 아래에 늘 펼쳐 두지 않고, 제목 옆 도움말 아이콘을 누르면 툴팁으로 보여준다. 화면 위쪽을 내용에 쓰기 위해서다.
 */
import { useState } from "react";
import type { ReactNode } from "react";
import { useLocation } from "react-router";
import { Icon } from "@/components/common/Icon";
import { Tooltip } from "@/components/common/Tooltip";
import {
  findMenu,
  findMenuScreen,
  useMenuStore,
} from "@/components/layout/menuStore";
import { useMenuTabStore } from "@/components/layout/menuTabStore";

/** `PageHeader`의 props */
type PageHeaderProps = {
  /** 제목 아래에 둘 문구 (예: `김지민 님 · 전체 염색`) */
  subtitle?: string;

  /** 제목 오른쪽에 둘 버튼. 화면마다 다름 */
  children?: ReactNode;
};

/**
 * 화면 제목, 설명 도움말, 버튼 자리를 그린다. 메뉴에 없는 화면이면 그리지 않는다.
 *
 * @example
 * <PageHeader>
 *   <Button action="add">사용자 등록</Button>
 * </PageHeader>
 */
export function PageHeader({ subtitle, children }: PageHeaderProps) {
  const location = useLocation();

  // 머리말 요소. 설명 툴팁이 벗어나지 않을 내용 영역(Layout의 <main>)을 찾는 데 씀
  const [headerElement, setHeaderElement] = useState<HTMLDivElement | null>(
    null,
  );
  const contentElement = headerElement?.closest("main") ?? null;
  const menuList = useMenuStore((state) => state.menuList);
  const activeTabId = useMenuTabStore((state) => state.activeTabId);
  const menu = activeTabId ? findMenu(menuList, activeTabId) : undefined;
  const screen = menu ? findMenuScreen(menu, location.pathname) : undefined;

  // 메뉴에 없는 화면이거나 숨겨진 탭(다른 메뉴의 화면)이면 그릴 제목이 없음
  if (!screen) return null;

  return (
    // 아래 내용과의 간격은 감싸는 쪽(Page)이 정함
    <div
      ref={setHeaderElement}
      className="flex flex-wrap items-center justify-between gap-3"
    >
      <div className="min-w-0">
        <div className="flex min-w-0 items-center gap-1.5">
          {/* 한글 글꼴은 줄 상자의 위아래 여백이 달라 글자가 상자 가운데보다 아래에 보임. 줄 상자를 글자 높이(대문자 높이 ~ 기준선)로 잘라 옆 아이콘과 가운데를 맞춤 */}
          <h1 className="text-2xl font-bold tracking-title lg:text-3xl [text-box:trim-both_cap_alphabetic]">
            {screen.title}
          </h1>

          {/* 설명이 있는 화면만 도움말 아이콘을 둠. 누르면 설명을 툴팁으로 보여줌 */}
          {screen.description && (
            <Tooltip
              variant="help"
              trigger="click"
              closeButton
              title={screen.title}
              icon="circle-question-mark"
              content={screen.description}
              boundary={contentElement}
            >
              <button
                type="button"
                aria-label={`${screen.title} 화면 설명`}
                className="inline-flex size-7 shrink-0 items-center justify-center rounded-md text-text-subtle hover:bg-primary-soft hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
              >
                <Icon name="circle-question-mark" size="md" />
              </button>
            </Tooltip>
          )}
        </div>

        {/* 문구를 넘긴 화면만 제목 아래에 둠 */}
        {subtitle && <p className="mt-3 text-sm text-text-muted">{subtitle}</p>}
      </div>

      {/* 버튼을 넘긴 화면만 버튼 자리를 둠 */}
      {children && <div className="flex shrink-0 gap-2">{children}</div>}
    </div>
  );
}
