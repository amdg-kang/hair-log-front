/**
 * 가이드 컴포넌트의 GuideAreaMap 예제를 정의한다.
 */
// @guide-start
import {
  GuideArea,
  GuideAreaLabel,
  GuideAreaMap,
  GuideBar,
} from "@/features/guide/GuideArea";
// @guide-end

/**
 * 영역 두 개인 그림에서 화면 영역을 늘 칠해 둔다.
 */
export function GuideAreaMapExample() {
  return (
    // @guide-start
    <GuideAreaMap markedNo={2}>
      <div className="flex h-48 w-full max-w-120 flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface">
        <GuideArea no={1} className="border-b-2 px-3 py-2.5">
          <GuideAreaLabel no={1} name="Header" />
        </GuideArea>

        {/* markedNo와 번호가 같아 늘 칠해짐 */}
        <GuideArea
          no={2}
          className="m-2.5 flex flex-1 flex-col gap-2 rounded-xl border p-3"
        >
          <GuideAreaLabel no={2} name="화면" />
          <GuideBar className="w-3/5" />
        </GuideArea>
      </div>
    </GuideAreaMap>
    // @guide-end
  );
}
