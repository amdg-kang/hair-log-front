/**
 * 고객이 보는 화면의 틀을 정의한다.
 *
 * 메뉴와 직원용 상단 막대 없이 로고만 두고, 내용은 휴대폰 너비에 맞춰 가운데에 한 열로 쌓는다.
 */
import { useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Badge } from "@/components/common/Badge";
import { closeAllLayer } from "@/components/common/layerModal/layerModalStore";
import { Logo } from "@/components/layout/Logo";

/**
 * 고객 화면의 틀을 그린다.
 */
export function CustomerLayout() {
  const { pathname } = useLocation();

  // 화면을 옮기면 이전 화면에 떠 있던 창을 닫고 맨 위부터 보여줌
  useLayoutEffect(() => {
    closeAllLayer();
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-dvh pb-role">
      <header className="flex h-16 items-center justify-between gap-3 border-b border-border bg-surface px-4 lg:h-19 lg:px-6">
        <Logo />
        <Badge>고객 전용</Badge>
      </header>

      <main className="mx-auto flex w-full max-w-142.5 flex-col gap-4 px-4 pt-6 pb-12 lg:gap-4.5">
        <Outlet />
      </main>
    </div>
  );
}
