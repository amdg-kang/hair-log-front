/**
 * 공통 컴포넌트 가이드 화면의 틀(`GuideComponentPage`)과 그 안의 구역(`GuidePropsSection`, `GuideComponentSection`)을 정의한다.
 *
 * 틀은 경로(`path`)로 컴포넌트 파일을 읽어 가져오기 구역(import 줄, 파일, 종류, 안에서 쓰는 것)을 그린다. (`guideImportUtil.ts`)
 * 화면 파일은 그 안에 Props(`GuidePropsSection`) → 예제(`GuideExampleSection`) → 이렇게 쓰세요(`GuideUsageSection`) 순서로 구역을 넣는다.
 * 구역의 제목과 공통 설명은 구역 컴포넌트가 넣으므로 화면 파일에는 그 화면만의 설명(`GuideDescription`)만 쓴다.
 * 컴포넌트가 여러 개인 화면(폼 입력, 조회 조건)은 Props와 예제 대신 컴포넌트마다 구역(`GuideComponentSection`)을 둔다.
 */
import { createContext, use } from "react";
import type { ReactNode } from "react";
import {
  GuideDescription,
  GuidePage,
  GuideSection,
  useGuidePage,
} from "@/features/guide/GuidePage";
import { GuideSummary } from "@/features/guide/GuideSummary";
import { GuideNote } from "@/features/guide/GuideTable";
import { buildImportInfo } from "@/features/guide/guideImportUtil";
import { pickFirstSlot } from "@/features/guide/guideSlotUtil";

/** `GuideComponentPage`의 props */
type GuideComponentPageProps = {
  /**
   * 컴포넌트 파일의 경로. `src/` 아래, 확장자는 뺌 (예: `components/common/Badge`). 파일이 여럿이면 배열.
   *
   * import 줄, 파일 위치, 종류, 안에서 쓰는 것을 이 파일에서 만듦
   */
  path: string | string[];

  /**
   * import 줄. 경로로 만든 줄이 맞지 않을 때만 직접 적음.
   *
   * 예: 날짜 입력은 `calendar/`의 컴포넌트를 `form/Form`에서 가져옴
   */
  importCode?: string;

  /** 가져오기 구역의 설명(`GuideDescription`, 첫 번째 자식)과 구역들 */
  children: ReactNode;
};

/** `GuidePropsSection`의 props */
type GuidePropsSectionProps = {
  /** 이 화면만의 설명(`GuideDescription`, 첫 번째 자식)과 props 표들(`GuidePropsTable`) */
  children: ReactNode;
};

/** `GuideComponentSection`의 props */
type GuideComponentSectionProps = {
  /** 컴포넌트 이름. 구역 제목이 되고, 안의 props 표가 이 이름을 씀 */
  component: string;

  /** 설명(`GuideDescription`, 첫 번째 자식), props 표, 예제 */
  children: ReactNode;
};

/** 컴포넌트별 구역의 컴포넌트 이름. 안의 props 표가 씀. 구역 밖이면 빈 문자열 */
const ComponentSectionContext = createContext("");

/**
 * 컴포넌트별 구역 안이면 그 컴포넌트 이름을 읽는다. props 표가 `component`를 생략했을 때 쓴다.
 *
 * @returns 컴포넌트 이름. 구역 밖이면 빈 문자열
 */
// 구역과 함께 써야 의미가 있는 훅이라 같은 파일에 둠
// oxlint-disable-next-line react/only-export-components
export function useComponentSection() {
  return use(ComponentSectionContext);
}

/**
 * 공통 컴포넌트 가이드 화면의 틀을 그린다. 화면 머리, 목차, 가져오기 구역을 그리고 그 뒤에 구역들을 둔다.
 *
 * @param props 틀 속성
 * @param props.path 컴포넌트 파일의 경로
 * @param props.importCode 경로로 만든 줄이 맞지 않을 때 직접 적는 import 줄
 * @param props.children 가져오기 구역의 설명과 구역들
 *
 * @example
 * <GuideComponentPage path="components/common/Badge">
 *   <GuidePropsSection>...</GuidePropsSection>
 *   <GuideExampleSection>...</GuideExampleSection>
 *   <GuideUsageSection>...</GuideUsageSection>
 * </GuideComponentPage>
 */
export function GuideComponentPage({
  path,
  importCode,
  children,
}: GuideComponentPageProps) {
  const pathList = Array.isArray(path) ? path : [path];
  const importInfo = buildImportInfo(pathList);
  const { slot: description, restList } = pickFirstSlot(
    children,
    GuideDescription,
  );

  return (
    <GuidePage kind={importInfo?.kind} pathList={pathList}>
      <GuideSection title="가져오기">
        {description && <GuideDescription {...description} />}

        {importInfo ? (
          <GuideSummary
            importCode={importCode ?? importInfo.importCode}
            fileList={importInfo.fileList}
            kind={importInfo.kind}
            dependencyList={importInfo.dependencyList}
          />
        ) : (
          <GuideNote type="error">
            컴포넌트 파일이 없습니다. <code>{pathList.join(", ")}</code>의
            경로를 고칩니다. (<code>src/</code> 아래, 확장자는 뺌)
          </GuideNote>
        )}
      </GuideSection>

      {restList}
    </GuidePage>
  );
}

/**
 * Props 구역을 그린다. 함수로 호출하는 컴포넌트는 제목이 옵션이다. 안에 `GuidePropsTable`을 둔다.
 *
 * @param props 구역 속성
 * @param props.children 이 화면만의 설명과 props 표들
 */
export function GuidePropsSection({ children }: GuidePropsSectionProps) {
  const { kind } = useGuidePage();
  const { slot: description, restList } = pickFirstSlot(
    children,
    GuideDescription,
  );

  return (
    <GuideSection title={kind === "call" ? "옵션" : "Props"}>
      <GuideDescription>
        표의 예제를 누르면 그 값을 쓰는 예제로 갑니다.
        {description && <> {description.children}</>}
      </GuideDescription>
      {restList}
    </GuideSection>
  );
}

/**
 * 컴포넌트가 여러 개인 화면(폼 입력, 조회 조건)에서 컴포넌트 하나의 구역을 그린다.
 *
 * 안에 props 표와 그 컴포넌트의 예제를 둔다. 안의 props 표는 `component`를 생략하고, 제목은 `Props`가 된다.
 *
 * @param props 구역 속성
 * @param props.component 컴포넌트 이름
 * @param props.children 설명, props 표, 예제
 *
 * @example
 * <GuideComponentSection component="Input">
 *   <GuideDescription>한 줄 글자를 입력합니다.</GuideDescription>
 *   <GuidePropsTable>...</GuidePropsTable>
 *   <GuideExample file="InputBasicExample" title="글자 입력" />
 * </GuideComponentSection>
 */
export function GuideComponentSection({
  component,
  children,
}: GuideComponentSectionProps) {
  return (
    <ComponentSectionContext value={component}>
      <GuideSection title={component}>{children}</GuideSection>
    </ComponentSectionContext>
  );
}
