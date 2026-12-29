/**
 * 가이드 컴포넌트의 GuideBar 예제를 정의한다.
 */
// @guide-start
import { GuideBar } from "@/features/guide/GuideArea";
// @guide-end

/**
 * 너비가 다른 회색 막대로 흉내 낸 내용을 그린다.
 */
export function GuideBarExample() {
  return (
    // @guide-start
    <div className="flex w-full max-w-80 flex-col gap-2 rounded-xl border border-border bg-surface p-3">
      <GuideBar className="w-2/5" />
      <GuideBar />
      <GuideBar className="w-4/5" />
    </div>
    // @guide-end
  );
}
