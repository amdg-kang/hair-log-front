/**
 * 가이드 컴포넌트의 GuideAreaView tableFirst 예제를 정의한다.
 */
// @guide-start
import {
  GuideArea,
  GuideAreaLabel,
  GuideAreaView,
} from "@/features/guide/GuideArea";
// @guide-end

/**
 * 표를 그림보다 먼저 그린다.
 */
export function GuideAreaTableFirstExample() {
  return (
    // @guide-start
    <GuideAreaView
      group="sample-first"
      title="예제 화면의 영역"
      columnList={["영역"]}
      rowList={[{ no: 1, cellList: ["화면 머리"] }]}
      tableFirst
    >
      <GuideArea no={1} className="w-full max-w-120 rounded-lg border p-3">
        <GuideAreaLabel no={1} name="PageHeader" />
      </GuideArea>
    </GuideAreaView>
    // @guide-end
  );
}
