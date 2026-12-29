/**
 * 가이드의 읽기 전용 코드 상자(`GuideCode`)와 코드 색칠(`GuideCodeHighlight`)을 정의한다.
 */
import { Button } from "@/components/common/Button";
import { buildCodeTokenList, copyCode } from "@/features/guide/guideCodeUtil";
import type { CodeTokenKindType } from "@/features/guide/guideCodeUtil";

/** 코드의 종류. `text`는 색칠하지 않음 (명령, 폴더 구조) */
export type GuideCodeLangType = "tsx" | "text";

/** `GuideCodeHighlight`의 props */
type GuideCodeHighlightProps = {
  /** 색칠할 코드 */
  code: string;

  /** 코드의 종류. 기본 `tsx` */
  lang?: GuideCodeLangType;
};

/** `GuideCode`의 props */
type GuideCodeProps = {
  /** 코드의 종류. 기본 `tsx` */
  lang?: GuideCodeLangType;

  /** 코드 위에 보여줄 파일 이름이나 제목 */
  title?: string;

  /** 보여줄 코드 */
  children: string;
};

/** 색칠 종류별 글자색 */
const TOKEN_CLASS: Record<CodeTokenKindType, string> = {
  plain: "",
  comment: "text-code-muted",
  string: "text-code-string",
  tag: "text-code-tag",
  keyword: "text-code-keyword",
  attr: "text-code-attr",
  number: "text-code-number",
};

/**
 * 코드를 종류별 색으로 칠해 그린다. 감싸는 `<pre>`는 쓰는 곳에서 둔다.
 *
 * @param props 색칠 속성
 * @param props.code 색칠할 코드
 * @param props.lang 코드의 종류
 */
export function GuideCodeHighlight({
  code,
  lang = "tsx",
}: GuideCodeHighlightProps) {
  // 명령이나 폴더 구조는 색칠하면 오히려 읽기 어려움
  if (lang === "text") return <>{code}</>;

  const tokenList = buildCodeTokenList(code);

  return (
    <>
      {tokenList.map((token, i) => (
        <span key={i} className={TOKEN_CLASS[token.kind]}>
          {token.text}
        </span>
      ))}
    </>
  );
}

/**
 * 색칠한 코드와 복사 버튼을 짙은 상자에 그린다.
 *
 * @param props 코드 상자 속성
 * @param props.lang 코드의 종류
 * @param props.title 코드 위에 보여줄 파일 이름이나 제목
 * @param props.children 보여줄 코드
 *
 * @example
 * <GuideCode title="main.tsx">{MAIN_CODE}</GuideCode>
 */
export function GuideCode({
  lang = "tsx",
  title,
  children: code,
}: GuideCodeProps) {
  /**
   * 복사 버튼을 누르면 코드를 클립보드에 복사한다.
   */
  function handleCopy() {
    copyCode(code);
  }

  return (
    <div className="overflow-hidden rounded-xl bg-code">
      <div className="flex items-center gap-2 border-b border-code-line py-1.5 pr-2 pl-4">
        <span className="flex-1 truncate font-mono text-xs text-code-muted">
          {title}
        </span>

        <Button size="xs" icon="copy" onClick={handleCopy}>
          복사
        </Button>
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-sm leading-relaxed text-code-text">
        <GuideCodeHighlight code={code} lang={lang} />
      </pre>
    </div>
  );
}
