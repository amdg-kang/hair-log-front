/**
 * 가이드 예제 코드를 다루는 함수를 제공한다.
 *
 * 예제는 실제로 돌아가는 `.tsx` 파일 하나다. 화면에 보여줄 부분만 `// @guide-start` ~ `// @guide-end`로 감싸고,
 * JSX 안에서는 같은 글을 JSX 주석으로 쓴다. 화면에는 그 구역만 이어서 보이고, 고친 구역을 원본 파일에 끼워 넣어 실행한다.
 */
import type { ComponentType } from "react";
import * as React from "react";
import * as jsxRuntime from "react/jsx-runtime";
import { toast } from "@/components/common/toast/Toast";

/** 예제 파일에서 보여줄 구역 하나 */
export type GuideCodeRegionType = {
  /** 들여쓰기를 뺀 코드 */
  code: string;

  /** 예제 파일에서 코드가 시작하는 위치(글자 번호) */
  start: number;

  /** 예제 파일에서 코드가 끝나는 위치(글자 번호) */
  end: number;

  /** 예제 파일에서 이 구역의 들여쓰기. 고친 코드를 끼워 넣을 때 다시 붙임 */
  indent: string;
};

/** 코드에서 한 태그가 차지하는 줄의 범위. 0부터 센 줄 번호 */
export type CodeLineRangeType = {
  /** 여는 태그가 시작하는 줄 */
  start: number;

  /** 닫는 태그(또는 스스로 닫는 태그)가 끝나는 줄 */
  end: number;
};

/** 코드 색칠의 종류. `plain`은 색칠하지 않는 부분 */
export type CodeTokenKindType =
  "plain" | "comment" | "string" | "tag" | "keyword" | "attr" | "number";

/** 색칠할 코드 조각 하나 */
export type CodeTokenType = {
  /** 종류 */
  kind: CodeTokenKindType;

  /** 코드 글자 */
  text: string;
};

/** 예제 코드를 실행 가능한 컴포넌트로 바꾸지 못했을 때의 에러 */
export class ExampleCompileError extends Error {
  /** 예제 파일 기준 행 번호. 알 수 없으면 0 */
  line: number;

  /**
   * 에러를 만든다.
   *
   * @param message 에러 문구
   * @param line 예제 파일 기준 행 번호
   */
  constructor(message: string, line: number) {
    super(message);
    this.line = line;
  }
}

/** 보여줄 구역의 표시. 일반 주석과 JSX 주석 두 가지 */
const REGION_MARKER_REGEX =
  /(\/\/ @guide-start|\{\/\* @guide-start \*\/\})([\s\S]*?)(?:\/\/ @guide-end|\{\/\* @guide-end \*\/\})/g;

/** 화면에서 구역과 구역 사이에 두는 빈 줄 수 */
export const REGION_GAP_LINE_CNT = 1;

/** 코드 색칠에 쓰는 정규식. 주석, 문자열, 태그, 예약어, 속성 이름, 숫자 순 */
const CODE_TOKEN_REGEX =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|(<\/?[A-Za-z][\w.]*)|\b(const|let|function|return|import|from|export|default|if|else|true|false|null|undefined|new|type|async|await)\b|([A-Za-z][\w-]*(?==[{"']))|\b(\d+(?:\.\d+)?)\b/g;

/** 정규식 묶음 순서대로의 색칠 종류 */
const TOKEN_KIND_LIST: CodeTokenKindType[] = [
  "comment",
  "string",
  "tag",
  "keyword",
  "attr",
  "number",
];

/**
 * 예제 코드가 `import`로 가져올 수 있는 파일을 불러오는 함수 모음.
 *
 * 키는 파일 경로(`/src/components/common/Button.tsx`), 값은 그 파일을 불러오는 함수.
 * 앱이 이미 불러온 파일이면 같은 모듈을 돌려주므로 store도 앱과 같은 것을 씀.
 * 가이드 컴포넌트(`features/guide/` 바로 아래 파일)는 가이드 컴포넌트 화면의 예제가 씀
 */
const MODULE_LOADER_MAP = import.meta.glob([
  "/src/components/**/*.{ts,tsx}",
  "/src/utils/*.ts",
  "/src/constants/*.ts",
  "/src/temp/data/*.ts",
  "/src/features/guide/*.{ts,tsx}",
]);

/** 파일을 거치지 않고 바로 넘겨주는 모듈 */
const STATIC_MODULE_MAP: Record<string, unknown> = {
  react: React,
  "react/jsx-runtime": jsxRuntime,
};

/**
 * 예제 파일에서 보여줄 구역을 찾는다.
 *
 * @param source 예제 파일 전체
 * @returns 구역 목록. 표시가 없으면 파일 전체를 구역 하나로 돌려줌
 * - `code`: 들여쓰기를 뺀 코드
 * - `start`: 예제 파일에서 코드가 시작하는 위치
 * - `end`: 예제 파일에서 코드가 끝나는 위치
 * - `indent`: 예제 파일에서 이 구역의 들여쓰기
 */
export function buildCodeRegionList(source: string) {
  const regionList: GuideCodeRegionType[] = [];

  for (const match of source.matchAll(REGION_MARKER_REGEX)) {
    const block = match[2];

    // 표시만 있고 안이 비었으면 보여줄 것이 없음
    if (!block.trim()) continue;

    const lineList = block.split("\n").filter((line) => line.trim());
    const indentWidth = Math.min(
      ...lineList.map((line) => line.length - line.trimStart().length),
    );
    const leadingLength = block.length - block.trimStart().length;
    const start = (match.index ?? 0) + match[1].length + leadingLength;
    const body = block.trim();

    // 첫 줄은 trim으로 들여쓰기가 이미 빠졌으므로 둘째 줄부터 들여쓰기를 뺌
    const code = body
      .split("\n")
      .map((line, i) => (i === 0 ? line : line.slice(indentWidth)))
      .join("\n");

    regionList.push({
      code,
      start,
      end: start + body.length,
      indent: lineList[0].slice(0, indentWidth),
    });
  }

  // 표시가 없는 예제는 파일 전체를 보여줌
  if (regionList.length === 0) {
    return [{ code: source, start: 0, end: source.length, indent: "" }];
  }

  return regionList;
}

/**
 * 고친 구역을 원래 들여쓰기로 되돌려 예제 파일에 끼워 넣는다.
 *
 * @param source 예제 파일 전체
 * @param regionList 예제 파일의 구역 목록
 * @param regionList[].code 원래 코드
 * @param regionList[].start 예제 파일에서 코드가 시작하는 위치
 * @param regionList[].end 예제 파일에서 코드가 끝나는 위치
 * @param regionList[].indent 예제 파일에서 이 구역의 들여쓰기
 * @param valueList 구역마다 고친 코드
 * @returns 고친 구역을 끼워 넣은 예제 파일
 */
export function buildEditedSource(
  source: string,
  regionList: GuideCodeRegionType[],
  valueList: string[],
) {
  let edited = source;

  // 뒤에서부터 바꿔야 앞 구역의 위치가 밀리지 않음
  for (let i = regionList.length - 1; i >= 0; i--) {
    const region = regionList[i];

    // 고치지 않은 구역은 그대로 둠
    if (region.code === valueList[i]) continue;

    const indented = valueList[i].replaceAll("\n", `\n${region.indent}`);
    edited =
      edited.slice(0, region.start) + indented + edited.slice(region.end);
  }

  return edited;
}

/**
 * 구역들을 화면에 보여줄 코드 하나로 잇는다.
 *
 * @param valueList 구역마다의 코드
 * @returns 구역 사이에 빈 줄을 둔 코드
 */
export function buildShownCode(valueList: string[]) {
  const gap = "\n".repeat(REGION_GAP_LINE_CNT + 1);

  return valueList.join(gap);
}

/**
 * 코드에서 이름이 같은 JSX 태그가 차지하는 줄의 범위를 찾는다. 예제 카드가 강조할 컴포넌트의 줄을 칠할 때 쓴다.
 *
 * 줄의 맨 앞(들여쓰기 뒤)에서 시작하는 태그만 찾는다. 여는 태그가 `/>`로 끝나면 그 줄까지, 아니면 짝이 맞는 닫는 태그의 줄까지다.
 * 안에 같은 이름의 태그가 또 있으면 바깥 태그의 범위에 포함한다.
 *
 * @param code 화면에 보이는 코드
 * @param name 컴포넌트 이름 (예: `GuideParam`)
 * @returns 줄 범위 목록. 코드에 놓인 순서
 * - `start`: 여는 태그가 시작하는 줄
 * - `end`: 닫는 태그가 끝나는 줄
 */
export function findTagLineRangeList(code: string, name: string) {
  const lineList = code.split("\n");
  const openPattern = new RegExp(`^\\s*<${name}(\\s|>|/|$)`);
  const closeTag = `</${name}>`;
  const rangeList: CodeLineRangeType[] = [];
  let i = 0;

  while (i < lineList.length) {
    // 이 줄에서 태그가 시작하지 않으면 다음 줄
    if (!openPattern.test(lineList[i])) {
      i += 1;
      continue;
    }

    // 여는 태그가 끝나는 줄. 속성이 여러 줄이면 > 가 나올 때까지 내려감
    let tagEnd = i;
    while (tagEnd < lineList.length - 1 && !lineList[tagEnd].includes(">")) {
      tagEnd += 1;
    }

    let end = tagEnd;

    // 스스로 닫는 태그가 아니면 짝이 맞는 닫는 태그를 찾음. 안의 같은 이름 태그는 깊이로 셈
    if (!lineList[tagEnd].trimEnd().endsWith("/>")) {
      let depth = 0;
      for (let j = i; j < lineList.length; j++) {
        const isOpen = openPattern.test(lineList[j]);
        const isSelfClosing = isOpen && lineList[j].trimEnd().endsWith("/>");

        // 여는 태그면 한 단계 들어가고, 닫는 태그면 한 단계 나옴
        if (isOpen && !isSelfClosing) depth += 1;
        if (lineList[j].includes(closeTag)) depth -= 1;

        if (depth === 0) {
          end = j;
          break;
        }
      }
    }

    rangeList.push({ start: i, end });
    i = end + 1;
  }

  return rangeList;
}

/**
 * 예제 파일 기준 행 번호를 화면에 보이는 코드의 행 번호로 바꾼다.
 *
 * @param source 예제 파일 전체
 * @param line 예제 파일 기준 행 번호
 * @returns 화면 기준 행 번호. 보여주는 구역 밖이면 0
 */
export function getShownLine(source: string, line: number) {
  let shownStart = 1;

  for (const region of buildCodeRegionList(source)) {
    const firstLine = source.slice(0, region.start).split("\n").length;
    const lineCnt = region.code.split("\n").length;
    const isInRegion = line >= firstLine && line < firstLine + lineCnt;

    if (isInRegion) return shownStart + line - firstLine;

    shownStart += lineCnt + REGION_GAP_LINE_CNT;
  }

  return 0;
}

/**
 * 코드를 색칠할 조각으로 나눈다.
 *
 * @param code TSX 코드
 * @returns 조각 목록
 * - `kind`: 색칠 종류
 * - `text`: 코드 글자
 */
export function buildCodeTokenList(code: string) {
  const tokenList: CodeTokenType[] = [];
  let lastIndex = 0;

  for (const match of code.matchAll(CODE_TOKEN_REGEX)) {
    const index = match.index ?? 0;

    // 앞 조각과 이번 조각 사이의 색칠하지 않는 부분
    if (index > lastIndex) {
      tokenList.push({ kind: "plain", text: code.slice(lastIndex, index) });
    }

    // 정규식의 묶음 중 맞은 것의 순서가 종류
    const groupIndex = match.slice(1).findIndex((group) => group !== undefined);
    tokenList.push({ kind: TOKEN_KIND_LIST[groupIndex], text: match[0] });
    lastIndex = index + match[0].length;
  }

  // 마지막 조각 뒤에 남은 부분
  if (lastIndex < code.length) {
    tokenList.push({ kind: "plain", text: code.slice(lastIndex) });
  }

  return tokenList;
}

/**
 * 예제 코드가 가져오는 모듈을 모두 불러 둔다.
 *
 * @param code `require()`로 바꾼 예제 코드
 * @returns 모듈 이름 → 불러온 모듈
 * @throws {ExampleCompileError} 가져올 수 없는 파일을 가져올 때
 */
async function buildModuleMap(code: string) {
  const moduleMap: Record<string, unknown> = { ...STATIC_MODULE_MAP };
  // 변환기는 따옴표를 바꿀 수 있으므로 큰따옴표와 작은따옴표를 모두 찾음
  const nameList = [...code.matchAll(/require\(["']([^"']+)["']\)/g)].map(
    (match) => match[1],
  );

  for (const name of nameList) {
    // react처럼 바로 넘겨주는 모듈은 불러올 필요 없음
    if (name in moduleMap) continue;

    const basePath = name.replace(/^@\//, "/src/");
    const loadModule =
      MODULE_LOADER_MAP[`${basePath}.tsx`] ??
      MODULE_LOADER_MAP[`${basePath}.ts`];

    // 가이드에서 실행할 수 없는 파일 (업무 화면, 라이브러리 등)
    if (!loadModule) {
      throw new ExampleCompileError(`가져올 수 없는 파일입니다: ${name}`, 0);
    }

    moduleMap[name] = await loadModule();
  }

  return moduleMap;
}

/**
 * 예제 파일을 실행 가능한 컴포넌트로 바꾼다.
 *
 * 변환기(sucrase)는 처음 실행할 때만 받는다. 변환해도 행 번호가 바뀌지 않아 에러의 행 번호를 그대로 씀
 *
 * @param source 예제 파일 전체
 * @returns 예제 파일이 마지막으로 내보내는 컴포넌트
 * @throws {ExampleCompileError} 문법 오류이거나 가져올 수 없는 파일을 가져올 때
 */
export async function toExampleComponent(source: string) {
  const { transform } = await import("sucrase");
  let code: string;

  try {
    code = transform(source, {
      transforms: ["typescript", "jsx", "imports"],
      jsxRuntime: "automatic",
      production: true,
    }).code;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    // 변환기는 문구 끝에 (행:열)을 붙이거나, 오류가 난 글자 위치(pos)만 알려 줌
    const lineMatch = message.match(/\((\d+):\d+\)$/);
    const pos = (error as { pos?: unknown }).pos;
    let line = 0;

    // 문구에 행이 있으면 그 행, 없으면 글자 위치로 행을 셈
    if (lineMatch) {
      line = Number(lineMatch[1]);
    } else if (typeof pos === "number") {
      line = source.slice(0, pos).split("\n").length;
    }

    throw new ExampleCompileError(message.replace(/\s*\(\d+:\d+\)$/, ""), line);
  }

  const moduleMap = await buildModuleMap(code);
  const exportMap: Record<string, unknown> = {};

  // 변환한 코드는 require()와 exports로 모듈을 주고받음
  const runModule = new Function("require", "exports", code);
  runModule((name: string) => moduleMap[name], exportMap);

  const exportNameList = [
    ...source.matchAll(/export\s+(?:default\s+)?function\s+(\w+)/g),
  ].map((match) => match[1]);
  const componentName = exportNameList.at(-1) ?? "";

  return exportMap[componentName] as ComponentType;
}

/**
 * 코드를 클립보드에 복사하고 토스트로 알린다.
 *
 * @param code 복사할 코드
 */
export async function copyCode(code: string) {
  await navigator.clipboard.writeText(code);
  toast("코드를 복사했습니다.");
}
