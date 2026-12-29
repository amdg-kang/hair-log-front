/**
 * 유틸 가이드 화면의 틀(`GuideUtilPage`)을 정의한다.
 *
 * 틀은 경로(`path`)로 유틸 파일을 읽어 가져오기 구역(import 줄, 파일, 종류)을 그린다. (`guideImportUtil.ts`)
 * 화면 파일은 그 안에 함수(`GuideFunctionSection`) → 예제(`GuideExampleSection`) → 이렇게 쓰세요(`GuideUsageSection`) 순서로 구역을 넣는다.
 * 공통 컴포넌트 화면(`GuideComponentPage`)과 같은 구조다. Props 표 자리에 함수 표가 온다.
 */
import type { ReactNode } from "react";
import {
  GuideDescription,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
import { GuideSummary } from "@/features/guide/GuideSummary";
import { GuideNote } from "@/features/guide/GuideTable";
import { buildImportInfo } from "@/features/guide/guideImportUtil";
import { pickFirstSlot } from "@/features/guide/guideSlotUtil";

/** `GuideUtilPage`의 props */
type GuideUtilPageProps = {
  /** 유틸 파일의 경로. `src/` 아래, 확장자는 뺌 (예: `utils/dateUtil`) */
  path: string;

  /** 가져오기 구역의 설명(`GuideDescription`, 첫 번째 자식)과 구역들 */
  children: ReactNode;
};

/**
 * 유틸 가이드 화면의 틀을 그린다. 화면 머리, 목차, 가져오기 구역을 그리고 그 뒤에 구역들을 둔다.
 *
 * @param props 틀 속성
 * @param props.path 유틸 파일의 경로
 * @param props.children 가져오기 구역의 설명과 구역들
 *
 * @example
 * <GuideUtilPage path="utils/dateUtil">
 *   <GuideFunctionSection>...</GuideFunctionSection>
 *   <GuideExampleSection>...</GuideExampleSection>
 *   <GuideUsageSection>...</GuideUsageSection>
 * </GuideUtilPage>
 */
export function GuideUtilPage({ path, children }: GuideUtilPageProps) {
  const importInfo = buildImportInfo([path]);
  const { slot: description, restList } = pickFirstSlot(
    children,
    GuideDescription,
  );

  return (
    <GuidePage kind="util" pathList={[path]}>
      <GuideSection title="가져오기">
        {description && <GuideDescription {...description} />}

        {importInfo ? (
          <GuideSummary
            importCode={importInfo.importCode}
            fileList={importInfo.fileList}
            kind="util"
            dependencyList={[]}
          />
        ) : (
          <GuideNote type="error">
            유틸 파일이 없습니다. <code>{path}</code>의 경로를 고칩니다. (
            <code>src/</code> 아래, 확장자는 뺌)
          </GuideNote>
        )}
      </GuideSection>

      {restList}
    </GuidePage>
  );
}
