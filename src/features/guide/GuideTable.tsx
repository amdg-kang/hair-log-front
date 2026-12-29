/**
 * 가이드 문서의 표(`GuideTable`)와 안내 상자(`GuideNote`)를 정의한다.
 */
import type { ReactNode } from "react";
import { Grid } from "@/components/common/Grid";
import { Icon } from "@/components/common/Icon";

/** `GuideTable`의 props */
type GuideTableProps = {
  /** 표 이름. 화면에는 보이지 않고 화면 낭독기가 읽는 표 이름(`aria-label`)으로 씀 */
  title: string;

  /**
   * `<thead>`와 `<tbody>`. 행(`<tr>`)은 그 바로 아래에 직접 둔다. `Grid`가 바로 아래의 `<tr>`만 행으로 그리기 때문이다.
   *
   * 행의 첫 칸을 `<th scope="row">`로 쓰면 항목 이름으로 굵게 보여줌
   */
  children: ReactNode;
};

/** `GuideNote`의 props */
type GuideNoteProps = {
  /** 종류. `info`는 안내, `warn`은 주의, `error`는 가이드를 잘못 만든 곳(없는 예제 파일 등). 기본 `info` */
  type?: "info" | "warn" | "error";

  /** 내용 */
  children: ReactNode;
};

/** 안내 상자 종류별 색 클래스 */
const NOTE_TYPE_CLASS: Record<NonNullable<GuideNoteProps["type"]>, string> = {
  info: "bg-primary-soft text-primary-ink",
  warn: "bg-warning-soft text-warning-ink",
  error: "bg-danger-soft text-danger-ink",
};

/** 안내 상자 종류별 아이콘 */
const NOTE_TYPE_ICON: Record<NonNullable<GuideNoteProps["type"]>, string> = {
  info: "info",
  warn: "triangle-exclamation-point",
  error: "circle-x",
};

/**
 * 표를 그린다. 제목 줄 없이 `Grid`로 그리고, 긴 글자는 자르지 않고 줄을 바꾼다. 업무 화면과 같은 표 모양과 모바일 카드를 쓴다.
 *
 * @param props 표 속성
 * @param props.title 표 이름 (`aria-label`)
 * @param props.children `<thead>`와 `<tbody>`
 *
 * @example
 * <GuideTable title="환경별 주소">
 *   <thead>
 *     <tr><th scope="col">환경</th><th scope="col">주소</th></tr>
 *   </thead>
 *   <tbody>
 *     <tr><th scope="row">로컬</th><td>https://local.hair-log.kr</td></tr>
 *   </tbody>
 * </GuideTable>
 */
export function GuideTable({ title, children }: GuideTableProps) {
  return (
    // 행의 첫 칸(<th scope="row">)은 항목 이름이라 굵게, 한 줄로
    <div className="[&_tbody_th]:text-left [&_tbody_th]:font-semibold [&_tbody_th]:whitespace-nowrap [&_tbody_th]:text-text">
      <Grid title={title} showTitle={false} wrap>
        <table>{children}</table>
      </Grid>
    </div>
  );
}

/**
 * 안내나 주의 문구를 색이 있는 상자로 그린다.
 *
 * @param props 안내 상자 속성
 * @param props.type 종류
 * @param props.children 내용
 *
 * @example
 * <GuideNote type="warn"><code>.env.local</code>은 로컬 환경 파일이 아닙니다.</GuideNote>
 */
export function GuideNote({ type = "info", children }: GuideNoteProps) {
  return (
    <div
      className={`flex gap-2.5 rounded-xl px-4 py-3 text-sm leading-relaxed ${NOTE_TYPE_CLASS[type]}`}
    >
      <Icon name={NOTE_TYPE_ICON[type]} size="md" className="mt-0.5 shrink-0" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
