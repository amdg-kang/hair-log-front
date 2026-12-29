/**
 * 가이드 컴포넌트의 GuideCode 예제를 정의한다.
 */
// @guide-start
import { GuideCode } from "@/features/guide/GuideCode";
// @guide-end

/**
 * 색칠하는 코드와 색칠하지 않는 명령을 코드 상자로 그린다.
 */
export function GuideCodeExample() {
  return (
    // @guide-start
    <div className="flex flex-col gap-2">
      <GuideCode lang="tsx" title="UserList.tsx">
        {'<Button action="add">등록</Button>'}
      </GuideCode>

      {/* 명령과 폴더 구조는 색칠하지 않음 */}
      <GuideCode lang="text" title="PowerShell">
        npm run dev
      </GuideCode>
    </div>
    // @guide-end
  );
}
