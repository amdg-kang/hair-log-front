/**
 * 가이드 컴포넌트의 GuideAreaNo 예제를 정의한다.
 */
// @guide-start
import {
  GuideArea,
  GuideAreaNo,
  GuideAreaView,
} from "@/features/guide/GuideArea";
// @guide-end

/**
 * 이름 없이 번호만 둔 영역을 그린다. 번호를 누르면 표의 행으로 간다.
 */
export function GuideAreaNoExample() {
  return (
    // @guide-start
    <GuideAreaView
      group="sample-no"
      title="예제 화면의 영역"
      columnList={["영역"]}
      rowList={[{ no: 1, cellList: ["맨 위로 버튼"] }]}
    >
      <GuideArea
        no={1}
        className="flex items-center gap-2 rounded-full border px-3 py-1.5"
      >
        <GuideAreaNo no={1} to="row" />
        <span className="text-xs">맨 위로</span>
      </GuideArea>
    </GuideAreaView>
    // @guide-end
  );
}
