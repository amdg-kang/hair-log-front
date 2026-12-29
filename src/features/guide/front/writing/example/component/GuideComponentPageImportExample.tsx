/**
 * 가이드 컴포넌트의 GuideComponentPage importCode 예제를 정의한다.
 */
// @guide-start
import { GuideComponentPage } from "@/features/guide/GuideComponentPage";
import { GuideDescription } from "@/features/guide/GuidePage";
// @guide-end

/**
 * 파일 두 개를 보여주고 import 줄을 직접 적은 틀을 그린다.
 */
export function GuideComponentPageImportExample() {
  return (
    // @guide-start
    <GuideComponentPage
      path={["components/common/Button", "components/common/Badge"]}
      importCode={'import { Button } from "@/components/common/Button";'}
    >
      <GuideDescription>
        경로로 만든 import 줄이 맞지 않을 때만 importCode를 적습니다.
      </GuideDescription>
    </GuideComponentPage>
    // @guide-end
  );
}
