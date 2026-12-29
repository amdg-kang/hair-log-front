/**
 * 화면 전체를 잠그고 가운데에 스피너를 보여주는 공통 로딩 표시 컴포넌트를 정의한다.
 *
 * 로딩 표시는 `loadingbar()`로 켜고 끈다. 구현은 `loadingBarStore.ts`에 있고, 화면이 쓰는 함수는 이 파일에서 다시 내보낸다.
 *
 * 화면은 이 파일에서만 가져온다. (`components/common/loadingBar/` 안의 다른 파일을 직접 가져오면 린트 에러)
 *
 * @example
 * import { loadingbar } from "@/components/common/loadingBar/LoadingBar";
 */
import { useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { LoaderCircle } from "lucide-react";
import { useLayerModalStore } from "@/components/common/layerModal/layerModalStore";
import { useLoadingBarStore } from "@/components/common/loadingBar/loadingBarStore";

// 화면이 이 파일에서 가져오게 하려고 다시 내보냄. 이 파일을 고치면 빠른 새로고침 대신 화면 전체가 새로 그려짐
// oxlint-disable-next-line react/only-export-components
export { loadingbar } from "@/components/common/loadingBar/loadingBarStore";

/**
 * 공통 로딩 표시를 그린다. 화면 전체를 잠그고 가운데에 스피너를 보여준다.
 *
 * `main.tsx`에 한 번만 둔다. 켜고 끄는 것은 `loadingbar()`로 한다.
 */
export function LoadingBar() {
  const isBlocking = useLoadingBarStore((state) => state.isBlocking);
  const isVisible = useLoadingBarStore((state) => state.isVisible);
  const message = useLoadingBarStore((state) => state.message);

  // 알림·확인창이 맨 위에 있으면 로딩 표시를 숨김. 사용자가 알림을 읽고 닫을 수 있어야 하기 때문
  const isMessageLayerOnTop = useLayerModalStore((state) => {
    const topLayer = state.layerList.at(-1);

    return topLayer !== undefined && topLayer.kind !== "popup";
  });

  const isOpen = isBlocking && !isMessageLayerOnTop;

  /** 로딩 시작 시 포커스가 있던 요소. 로딩이 끝나면 이 요소로 포커스 복원 */
  const focusElementRef = useRef<HTMLElement | null>(null);

  /**
   * 카드로 포커스가 옮겨지기 직전에, 원래 포커스가 있던 요소를 기억한다.
   *
   * @param event Radix가 포커스를 옮기기 전에 보내는 이벤트
   * @param event.currentTarget 로딩 카드 요소
   */
  function handleOpenAutoFocus(event: Event) {
    const activeElement = document.activeElement;
    const card = event.currentTarget;

    // 개발 모드(StrictMode)에서는 두 번 호출됨. 두 번째에는 포커스가 이미 카드에 있으므로 기억한 요소를 덮어쓰지 않음
    const isOutsideCard =
      activeElement instanceof HTMLElement &&
      card instanceof Node &&
      !card.contains(activeElement);

    if (isOutsideCard) {
      focusElementRef.current = activeElement;
    }
  }

  /**
   * 로딩이 끝나면 기억해 둔 요소로 포커스를 돌려준다.
   *
   * @param event Radix가 포커스를 돌려주기 전에 보내는 이벤트
   * @param event.preventDefault Radix의 기본 포커스 복원을 막는 함수
   */
  function handleCloseAutoFocus(event: Event) {
    // Radix의 기본 동작은 사용하지 않음. 잠긴 동안 덮개를 클릭하면 돌아갈 곳을 잃어버리기 때문
    event.preventDefault();

    // 개발 모드(StrictMode)에서는 열자마자 한 번 호출됨. 아직 잠겨 있으면 포커스를 카드에 그대로 둠
    // 알림·확인창에 가려 숨은 경우도 여기서 끝남. 포커스는 알림·확인창이 관리함
    if (useLoadingBarStore.getState().isBlocking) return;

    const focusElement = focusElementRef.current;
    focusElementRef.current = null;

    // 로딩 중에 화면이 바뀌어 그 요소가 사라진 경우는 돌려줄 곳이 없음
    if (focusElement?.isConnected) {
      focusElement.focus();
    }
  }

  // 스피너를 보여주기 전에는 화면만 잠금. 덮개는 투명하게 두고, 보여줄 때 어둡게 처리
  const overlayClass = isVisible
    ? "animate-fade-in bg-scrim backdrop-blur-xs"
    : "";

  // 카드는 숨기지 않고 투명하게만 처리. 포커스를 카드로 옮겨야 뒤쪽 버튼이 키보드로 눌리지 않음
  const cardClass = isVisible ? "animate-fade-in" : "opacity-0";

  // 문구가 없으면 화면에는 스피너만 보이고, 화면 낭독기에만 안내를 읽어 줌
  const messageClass = message
    ? "mt-4 text-sm font-medium text-text-muted"
    : "sr-only";

  return (
    // Dialog가 포커스를 카드 안에 가둬서, 잠긴 동안 뒤쪽 화면의 키보드 조작 차단
    <Dialog.Root open={isOpen}>
      <Dialog.Portal>
        {/* 화면 전체를 덮어 클릭 차단. 잠긴 동안 덮개와 카드 위에서 처리 중 커서 */}
        <Dialog.Overlay
          className={`fixed inset-0 z-100 cursor-progress ${overlayClass}`}
        />

        <Dialog.Content
          className={`fixed top-1/2 left-1/2 z-100 max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 cursor-progress rounded-2xl bg-surface px-9 py-7 text-center shadow-layer outline-none ${cardClass}`}
          onOpenAutoFocus={handleOpenAutoFocus}
          onCloseAutoFocus={handleCloseAutoFocus}
        >
          <Dialog.Title className="sr-only">처리 중</Dialog.Title>
          <LoaderCircle
            size={32}
            className="mx-auto animate-spin text-primary"
            aria-hidden="true"
          />
          <Dialog.Description role="status" className={messageClass}>
            {message || "처리 중입니다."}
          </Dialog.Description>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
