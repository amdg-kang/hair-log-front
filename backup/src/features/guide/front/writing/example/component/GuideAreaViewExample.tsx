/**
 * 가이드 컴포넌트의 그림(GuideAreaView, GuideArea, GuideAreaLabel, GuideBar) 예제를 정의한다.
 */
// @guide-start
import {
  GuideArea,
  GuideAreaLabel,
  GuideAreaView,
  GuideBar,
} from "@/features/guide/GuideArea";
import type { GuideAreaRowType } from "@/features/guide/GuideArea";

/** 영역 표의 행 목록. 번호는 그림의 영역과 같음 */
const AREA_ROW_LIST: GuideAreaRowType[] = [
  { no: 1, cellList: ["상단 막대", "Header.tsx"] },
  { no: 2, dev: true, cellList: ["화면", "UserList.tsx"] },
];
// @guide-end

/**
 * 영역 두 개인 화면 그림과 영역 표를 그린다. 그림이 표보다 먼저 온다.
 */
export function GuideAreaViewExample() {
  return (
    // @guide-start
    <GuideAreaView
      group="sample"
      title="예제 화면의 영역"
      columnList={["영역", "파일"]}
      rowList={AREA_ROW_LIST}
    >
      <div className="flex h-60 w-full max-w-120 flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface">
        {/* 마우스를 올리면 tag를 오른쪽 위에 보여줌 */}
        <GuideArea no={1} tag="Header.tsx" className="border-b-2 px-3 py-2.5">
          <GuideAreaLabel no={1} name="Header" />
        </GuideArea>

        {/* 개발하는 영역은 dev. 강조색 점선과 개발 영역 표시 */}
        <GuideArea
          no={2}
          tag="UserList.tsx"
          tagClassName="right-2 bottom-2"
          dev
          className="m-2.5 flex flex-1 flex-col gap-2 rounded-xl p-3"
        >
          <GuideAreaLabel no={2} name="화면" dev />
          <GuideBar className="w-3/5" />
          <GuideBar />
        </GuideArea>
      </div>
    </GuideAreaView>
    // @guide-end
  );
}
