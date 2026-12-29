/**
 * 가이드 컴포넌트의 GuideAreaLabel 예제를 정의한다.
 */
// @guide-start
import {
  GuideArea,
  GuideAreaLabel,
  GuideAreaView,
} from "@/features/guide/GuideArea";
// @guide-end

/**
 * 영역 안 왼쪽 위에 번호와 이름을 그린다. 개발 영역은 표시를 붙인다.
 */
export function GuideAreaLabelExample() {
  return (
    // @guide-start
    <GuideAreaView
      group="sample-label"
      title="예제 화면의 영역"
      columnList={["영역"]}
      rowList={[
        { no: 1, cellList: ["상단 막대"] },
        { no: 2, dev: true, cellList: ["화면"] },
      ]}
    >
      <div className="flex w-full max-w-120 flex-col gap-2 rounded-2xl border border-border-strong bg-surface p-3">
        <GuideArea no={1} className="rounded-md border px-3 py-2">
          <GuideAreaLabel no={1} name="Header" />
        </GuideArea>

        <GuideArea no={2} dev className="rounded-md p-3">
          <GuideAreaLabel no={2} name="화면" dev />
        </GuideArea>
      </div>
    </GuideAreaView>
    // @guide-end
  );
}
