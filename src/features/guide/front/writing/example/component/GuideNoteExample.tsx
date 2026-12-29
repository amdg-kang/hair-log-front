/**
 * 가이드 컴포넌트의 GuideNote 예제를 정의한다.
 */
// @guide-start
import { GuideNote } from "@/features/guide/GuideTable";
// @guide-end

/**
 * 안내 상자를 종류마다 그린다.
 */
export function GuideNoteExample() {
  return (
    // @guide-start
    <div className="flex flex-col gap-2">
      <GuideNote type="info">
        안내입니다. type을 주지 않아도 같습니다.
      </GuideNote>
      <GuideNote type="warn">주의할 내용입니다.</GuideNote>
      <GuideNote type="error">
        가이드를 잘못 만든 곳을 알릴 때만 씁니다.
      </GuideNote>
    </div>
    // @guide-end
  );
}
