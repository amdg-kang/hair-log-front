/**
 * 공통 컴포넌트·유틸 가이드 맨 위의 요약(`GuideSummary`)을 정의한다.
 *
 * 가져오는 줄(import), 파일 위치, 종류, 안에서 쓰는 것을 보여준다. 화면 틀(`GuideComponentPage`, `GuideUtilPage`)이 그린다.
 */
import { Button } from "@/components/common/Button";
import { GuideCodeHighlight } from "@/features/guide/GuideCode";
import { copyCode } from "@/features/guide/guideCodeUtil";
import type { GuideKindType } from "@/features/guide/guideImportUtil";

/** `GuideSummary`의 props */
type GuideSummaryProps = {
  /** 가져오는 줄 */
  importCode: string;

  /** 파일 위치 목록. `src/` 아래 경로 */
  fileList: string[];

  /** 종류 */
  kind: GuideKindType;

  /** 안에서 쓰는 다른 공통 컴포넌트·라이브러리. 없으면 빈 배열 */
  dependencyList: string[];
};

/** 종류 이름 */
const KIND_LABEL: Record<GuideKindType, string> = {
  tag: "태그로 쓰는 컴포넌트",
  call: "함수로 호출하는 컴포넌트",
  util: "유틸 함수 모음",
};

/**
 * 가져오는 줄과 파일 정보를 그린다.
 *
 * @param props 요약 속성
 * @param props.importCode 가져오는 줄
 * @param props.fileList 파일 위치 목록
 * @param props.kind 종류
 * @param props.dependencyList 안에서 쓰는 다른 공통 컴포넌트·라이브러리
 */
export function GuideSummary({
  importCode,
  fileList,
  kind,
  dependencyList,
}: GuideSummaryProps) {
  /**
   * 복사 버튼을 누르면 가져오는 줄을 복사한다.
   */
  function handleCopy() {
    copyCode(importCode);
  }

  return (
    <div className="flex flex-col gap-3.5 rounded-card border border-border bg-surface p-5 shadow-surface">
      {/* 가져오는 줄. 길어도 자르지 않고 가로로 스크롤 */}
      <div className="flex items-start gap-3 rounded-xl bg-code py-2 pr-2 pl-4">
        <pre className="min-w-0 flex-1 self-center overflow-x-auto font-mono text-sm text-code-text">
          <GuideCodeHighlight code={importCode} />
        </pre>
        <Button size="xs" icon="copy" onClick={handleCopy}>
          복사
        </Button>
      </div>

      <dl className="flex flex-wrap gap-x-8 gap-y-2 px-1 text-sm">
        <div>
          <dt className="text-xs text-text-subtle">파일</dt>
          <dd className="font-semibold text-text">{fileList.join(" · ")}</dd>
        </div>
        <div>
          <dt className="text-xs text-text-subtle">종류</dt>
          <dd className="font-semibold text-text">{KIND_LABEL[kind]}</dd>
        </div>

        {/* 다른 것을 쓰지 않는 컴포넌트는 표시하지 않음 */}
        {dependencyList.length > 0 && (
          <div>
            <dt className="text-xs text-text-subtle">안에서 쓰는 것</dt>
            <dd className="font-semibold text-text">
              {dependencyList.join(" · ")}
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
}
