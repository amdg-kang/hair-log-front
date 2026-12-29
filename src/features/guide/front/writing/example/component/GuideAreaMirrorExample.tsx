/**
 * 가이드 컴포넌트의 GuideArea mirror·GuideAreaNo 예제를 정의한다.
 */
// @guide-start
import {
  GuideArea,
  GuideAreaNo,
  GuideAreaView,
} from "@/features/guide/GuideArea";
// @guide-end

/**
 * 한 영역을 목차 항목과 본문 제목 두 곳에 그린다. 마우스를 올리면 두 곳이 함께 표시된다.
 */
export function GuideAreaMirrorExample() {
  return (
    // @guide-start
    <GuideAreaView
      group="sample-mirror"
      title="목차 항목과 본문의 제목"
      columnList={["목차 항목"]}
      rowList={[{ no: 1, dev: true, cellList: ["1 가져오기"] }]}
    >
      <div className="flex w-full max-w-120 gap-3 rounded-2xl border border-border-strong bg-surface p-3">
        <GuideArea no={1} className="flex-1 rounded-md border px-2 py-1">
          {/* 영역 이름 없이 번호만 둘 때. dev면 강조색 번호 */}
          <GuideAreaNo no={1} to="row" dev />

          <b className="ml-2 text-sm">1 가져오기</b>
        </GuideArea>

        {/* 같은 번호의 두 번째 자리. 바로가기 대상을 붙이지 않음 */}
        <GuideArea no={1} mirror className="rounded-md border px-2 py-1">
          <GuideAreaNo no={1} to="row" dev />
          <span className="ml-2 text-xs">목차</span>
        </GuideArea>
      </div>
    </GuideAreaView>
    // @guide-end
  );
}
