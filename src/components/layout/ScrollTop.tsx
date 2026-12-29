/**
 * 모바일 화면에서 스크롤하는 동안 하단 탭바 위에 나타나는 맨 위로 버튼을 정의한다.
 *
 * 스크롤을 멈추고 잠시 지나면 사라진다.
 */
import { useEffect, useState } from "react";
import { Icon } from "@/components/common/Icon";

/** 버튼이 나타나는 스크롤 위치(px). 이보다 위에서는 맨 위로 갈 이유가 없어 숨김 */
const SHOW_SCROLL_Y = 200;

/** 스크롤을 멈춘 뒤 버튼이 사라지기까지의 시간(ms) */
const HIDE_DELAY_MS = 2000;

/**
 * 맨 위로 버튼을 그린다. PC에서는 그리지 않는다.
 */
export function ScrollTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let hideTimer: number | undefined;

    /**
     * 스크롤할 때마다 버튼을 보이고, 멈춘 뒤 일정 시간이 지나면 숨긴다.
     */
    function handleScroll() {
      window.clearTimeout(hideTimer);

      // 맨 위 근처에서는 맨 위로 갈 이유가 없어 바로 숨김
      if (window.scrollY <= SHOW_SCROLL_Y) {
        setIsVisible(false);
        return;
      }

      setIsVisible(true);
      hideTimer = window.setTimeout(() => setIsVisible(false), HIDE_DELAY_MS);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.clearTimeout(hideTimer);
    };
  }, []);

  /**
   * 버튼을 누르면 화면 맨 위로 부드럽게 올린다.
   */
  function handleClick() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 숨길 때도 요소는 남겨 둠. 나타나고 사라지는 효과(아래에서 떠오르며 커짐 / 가라앉으며 작아짐)를 보여주기 위해서이고, 숨긴 동안은 누르거나 포커스되지 않게 함
  const visibleClass = isVisible
    ? "translate-y-0 scale-100 opacity-100"
    : "pointer-events-none translate-y-10 scale-50 opacity-0";

  return (
    <button
      type="button"
      aria-label="맨 위로"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`fixed right-4 bottom-[calc(6rem+var(--spacing-role))] z-30 grid size-11 place-items-center rounded-full border border-border bg-surface/95 text-text-muted shadow-layer backdrop-blur-md transition duration-400 ease-out lg:hidden ${visibleClass}`}
      onClick={handleClick}
    >
      <Icon name="arrow-up" size="lg" />
    </button>
  );
}
