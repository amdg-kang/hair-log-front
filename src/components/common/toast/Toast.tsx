/**
 * 화면 아래 가운데에 잠깐 떴다 사라지는 공통 토스트 컴포넌트를 정의한다.
 *
 * 토스트는 `toast()`로 띄운다. 구현은 `toastStore.ts`에 있고, 화면이 쓰는 함수와 타입은 이 파일에서 다시 내보낸다.
 *
 * 화면은 이 파일에서만 가져온다. (`components/common/toast/` 안의 다른 파일을 직접 가져오면 린트 에러)
 *
 * @example
 * import { toast } from "@/components/common/toast/Toast";
 */
import { Icon } from "@/components/common/Icon";
import type { LayerTypeType } from "@/components/common/layerModal/layerModalStore";
import { useToastStore } from "@/components/common/toast/toastStore";

// 화면이 이 파일에서 가져오게 하려고 다시 내보냄. 이 파일을 고치면 빠른 새로고침 대신 화면 전체가 새로 그려짐
// oxlint-disable-next-line react/only-export-components
export { toast } from "@/components/common/toast/toastStore";
export type { ToastOptions } from "@/components/common/toast/toastStore";

/** 종류별 기본 아이콘. 알림·확인창과 같은 아이콘 */
const TYPE_ICON: Record<LayerTypeType, string> = {
  I: "info",
  S: "circle-check",
  W: "triangle-exclamation-point",
  D: "circle-exclamation-point",
};

/** 종류별 아이콘 색. 짙은 바탕 위에서 보이도록 밝은 색 사용 */
const TYPE_ICON_CLASS: Record<LayerTypeType, string> = {
  I: "text-toast-info",
  S: "text-toast-success",
  W: "text-toast-warning",
  D: "text-toast-danger",
};

/**
 * 공통 토스트를 그린다.
 *
 * `main.tsx`에 한 번만 둔다. 띄우는 것은 `toast()`로 한다.
 */
export function Toast() {
  const message = useToastStore((state) => state.message);
  const type = useToastStore((state) => state.type);
  const icon = useToastStore((state) => state.icon);
  const isVisible = useToastStore((state) => state.isVisible);

  const iconName = icon ?? TYPE_ICON[type];

  // 숨길 때도 요소는 남겨 둠. 화면 낭독기가 문구 변화를 읽으려면 알림 영역이 미리 있어야 하기 때문
  const visibleClass = isVisible
    ? "translate-y-0 opacity-100"
    : "translate-y-8 opacity-0";

  return (
    // 클릭을 막지 않도록 pointer-events-none. 모바일은 하단 탭바 위에 띄움
    <div
      role="status"
      className={`pointer-events-none fixed bottom-[calc(6rem+var(--spacing-role))] left-1/2 z-110 flex max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-2 rounded-2xl bg-toast px-4 py-3 text-sm font-semibold text-white shadow-layer transition duration-300 ease-out lg:bottom-7 ${visibleClass}`}
    >
      {/* 처음 화면을 열었을 때는 문구가 없으므로 아이콘도 그리지 않음 */}
      {message && (
        <Icon name={iconName} className={`shrink-0 ${TYPE_ICON_CLASS[type]}`} />
      )}

      <span>{message}</span>
    </div>
  );
}
