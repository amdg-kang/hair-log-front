/**
 * 가이드 화면의 예제 파일을 이름으로 찾는 함수를 제공한다.
 *
 * 예제 파일은 화면 URL의 마지막 구간과 같은 이름의 `example/` 하위 폴더에 둔다.
 * (`/guide/front/component/badge` → `features/guide/front/component/example/badge/`)
 * 화면 파일은 예제를 import하지 않고, 예제 카드(`GuideExample`)가 파일 이름으로 찾아 그린다.
 */
import type { ComponentType } from "react";

/** 예제 파일 하나 */
export type GuideExampleFileType = {
  /** 처음 그릴 예제 컴포넌트. 예제 파일이 내보내는 컴포넌트 */
  component: ComponentType;

  /** 예제 파일의 내용 */
  source: string;
};

/** 예제 파일이 내보내는 것. 키는 내보낸 이름 */
type ExampleModuleType = Record<string, ComponentType>;

/**
 * 가이드의 모든 예제 파일이 내보내는 컴포넌트. 키는 파일 경로(`/src/features/guide/.../BadgeDotExample.tsx`).
 *
 * 화면이 파일 이름만으로 바로 그릴 수 있도록 미리 불러 둠
 */
const EXAMPLE_MODULE_MAP = import.meta.glob<ExampleModuleType>(
  "/src/features/guide/**/example/**/*.tsx",
  { eager: true },
);

/** 가이드의 모든 예제 파일의 내용. 키는 `EXAMPLE_MODULE_MAP`과 같음 */
const EXAMPLE_SOURCE_MAP = import.meta.glob<string>(
  "/src/features/guide/**/example/**/*.tsx",
  { eager: true, query: "?raw", import: "default" },
);

/**
 * 예제 카드의 바로가기 대상 이름을 만든다. 예제 카드와 props 표의 예제 칸이 함께 쓴다.
 *
 * @param name 예제 파일 이름
 * @returns 바로가기 대상 이름 (예: `ex-ButtonSizeExample`)
 */
export function getExampleTarget(name: string) {
  return `ex-${name}`;
}

/**
 * 가이드 화면 URL에서 그 화면의 예제 폴더를 만든다.
 *
 * @param url 가이드 화면 URL (예: `/guide/front/component/badge`)
 * @returns 예제 폴더의 경로 (예: `/src/features/guide/front/component/example/badge`)
 */
export function getExampleFolder(url: string) {
  const segmentList = url.split("/").filter((segment) => segment !== "");
  const screenFolder = segmentList.slice(0, -1).join("/");

  return `/src/features/${screenFolder}/example/${segmentList.at(-1) ?? ""}`;
}

/**
 * 예제 폴더에서 이름으로 예제 파일을 찾는다.
 *
 * @param folder 예제 폴더의 경로 (`getExampleFolder`의 결과)
 * @param name 예제 파일 이름. 확장자는 뺌 (예: `BadgeDotExample`)
 * @returns 예제 파일. 파일이 없거나 컴포넌트를 내보내지 않으면 `undefined`
 * - `component`: 처음 그릴 예제 컴포넌트. 예제 파일은 컴포넌트를 하나만 내보내므로 이름과 상관없이 그것을 씀
 * - `source`: 예제 파일의 내용
 */
export function findExampleFile(
  folder: string,
  name: string,
): GuideExampleFileType | undefined {
  const filePath = `${folder}/${name}.tsx`;
  const module = EXAMPLE_MODULE_MAP[filePath];
  const component = module
    ? Object.values(module).find((value) => typeof value === "function")
    : undefined;
  const source = EXAMPLE_SOURCE_MAP[filePath];

  // 파일이 없거나 컴포넌트를 내보내지 않음
  if (!component || source === undefined) return undefined;

  return { component, source };
}
