/**
 * 표의 예제 칸(`GuideExampleCell`)을 정의한다. props 표와 함수 표가 함께 쓴다.
 *
 * 행이 가리키는 예제마다 그 예제의 제목으로 바로가기를 그린다. 화면에 그 예제가 없으면 고칠 곳을 알린다.
 */
import { GuideLink, useGuidePage } from "@/features/guide/GuidePage";
import { getExampleTarget } from "@/features/guide/guideExampleUtil";

/** `GuideExampleCell`의 props */
type GuideExampleCellProps = {
  /** 가리키는 예제의 파일 이름. 여럿이면 배열 */
  example: string | string[];
};

/**
 * 행이 가리키는 예제로 가는 바로가기를 그린다.
 *
 * 제목은 그린 뒤에 목차에서 찾으므로, 처음 그릴 때는 비어 있다가 바로 채워진다.
 *
 * @param props 예제 칸 속성
 * @param props.example 가리키는 예제의 파일 이름
 */
export function GuideExampleCell({ example }: GuideExampleCellProps) {
  const { tocList, targetList } = useGuidePage();

  // 그리기 전에는 화면에 어떤 예제가 있는지 아직 모름
  if (targetList.length === 0) return null;

  return (
    <div className="flex flex-col items-start gap-1">
      {[example].flat().map((file) => {
        const target = getExampleTarget(file);
        const toc = tocList.find((tocItem) => tocItem.target === target);

        // 화면에 없는 예제를 가리킴
        if (!targetList.includes(target)) {
          return (
            <span key={file} className="font-semibold text-danger-ink">
              예제 없음: {file}
            </span>
          );
        }

        return (
          <GuideLink key={file} target={target}>
            {toc?.label ?? file} ↓
          </GuideLink>
        );
      })}
    </div>
  );
}
