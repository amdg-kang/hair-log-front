/**
 * 공통 컴포넌트·유틸 파일의 경로로 가이드 화면의 가져오기 정보(import 줄, 파일 위치, 종류, 안에서 쓰는 것)를 만드는 함수를 제공한다.
 *
 * 화면 파일은 경로(`path`)만 적고, 나머지는 그 파일의 소스를 읽어 만든다.
 * - import 줄: 그 파일이 내보내는 값과 다시 내보내는 타입(`export type { … }`). 진입 파일이 다시 내보내면 진입 파일에서 가져온다.
 * - `main.tsx`가 한 번만 놓는 컴포넌트(`Toast` 등)는 화면에서 가져오지 않으므로 뺀다. 이런 컴포넌트가 있으면 함수로 호출하는 컴포넌트다.
 */

/** 가이드 대상의 종류. `tag`는 태그로 쓰는 컴포넌트, `call`은 함수로 호출하는 컴포넌트, `util`은 유틸 함수 모음 */
export type GuideKindType = "tag" | "call" | "util";

/** 가져오기 정보 */
export type GuideImportType = {
  /** import 줄 */
  importCode: string;

  /** 파일 위치 목록. `src/` 아래 경로 (예: `components/common/Button.tsx`) */
  fileList: string[];

  /** 종류 */
  kind: GuideKindType;

  /** 안에서 쓰는 다른 공통 컴포넌트·라이브러리 */
  dependencyList: string[];
};

/** 내보내는 이름 하나 */
type ExportNameType = {
  /** 이름 */
  name: string;

  /** 타입인지 여부 */
  isType: boolean;
};

/** 한 줄에 쓸 import의 최대 길이. 넘으면 이름마다 줄을 바꿈 (Prettier와 같은 80) */
const IMPORT_LINE_MAX = 80;

/** 안에서 쓰는 것에 넣지 않는 라이브러리. 모든 컴포넌트나 store가 씀 */
const BASE_PACKAGE_LIST = ["react", "react-dom", "react-router", "zustand"];

/** 공통 컴포넌트·유틸·`main.tsx`의 소스. 키는 파일 경로(`/src/components/common/Button.tsx`) */
const SOURCE_MAP = import.meta.glob<string>(
  ["/src/components/**/*.{ts,tsx}", "/src/utils/*.ts", "/src/main.tsx"],
  { eager: true, query: "?raw", import: "default" },
);

/** 유틸 파일이 내보내는 것. 키는 파일 경로(`/src/utils/dateUtil.ts`) */
const UTIL_MODULE_MAP = import.meta.glob<Record<string, unknown>>(
  "/src/utils/*.ts",
  { eager: true },
);

/**
 * `{ a, b as c }` 안의 이름을 목록으로 만든다.
 *
 * @param text 중괄호 안의 글
 * @returns 이름 목록. `as`가 있으면 바꾼 이름
 */
function splitNameList(text: string) {
  return text
    .split(",")
    .map(
      (part) =>
        part
          .trim()
          .split(/\s+as\s+/)
          .pop() ?? "",
    )
    .map((name) => name.replace(/^type\s+/, ""))
    .filter((name) => name !== "");
}

/**
 * 경로로 소스 파일을 찾는다. 확장자는 `.tsx`, `.ts` 순서로 찾는다.
 *
 * @param path `src/` 아래 경로. 확장자는 뺌 (예: `components/common/Button`)
 * @returns 찾은 파일. 없으면 `undefined`
 * - `file`: `src/` 아래 경로 (확장자 포함)
 * - `source`: 소스
 */
function findSourceFile(path: string) {
  for (const extension of [".tsx", ".ts"]) {
    const source = SOURCE_MAP[`/src/${path}${extension}`];

    // 이 확장자의 파일이 있음
    if (source !== undefined) return { file: `${path}${extension}`, source };
  }

  return undefined;
}

/**
 * 소스가 내보내는 값과, 다시 내보내는 타입을 찾는다. 파일 안에서 선언한 타입은 컴포넌트 props에 쓰는 것이라 뺀다.
 *
 * @param source 소스
 * @returns 내보내는 이름 목록. 소스에 놓인 순서
 */
function findExportNameList(source: string) {
  const exportList: (ExportNameType & { index: number })[] = [];
  const declarationRegex =
    /^export\s+(?:async\s+)?(?:function|const|let|class)\s+(\w+)/gm;
  const valueBraceRegex = /^export\s+\{([^}]*)\}/gm;
  const typeBraceRegex = /^export\s+type\s+\{([^}]*)\}/gm;

  for (const match of source.matchAll(declarationRegex)) {
    exportList.push({ name: match[1], isType: false, index: match.index });
  }

  for (const match of source.matchAll(valueBraceRegex)) {
    for (const name of splitNameList(match[1])) {
      exportList.push({ name, isType: false, index: match.index });
    }
  }

  for (const match of source.matchAll(typeBraceRegex)) {
    for (const name of splitNameList(match[1])) {
      exportList.push({ name, isType: true, index: match.index });
    }
  }

  return exportList
    .sort((a, b) => a.index - b.index)
    .map(({ name, isType }) => ({ name, isType }));
}

/**
 * `main.tsx`가 가져가는 이름을 찾는다. 앱에 한 번만 놓는 컴포넌트(`Toast`, `LayerModal` 등)다.
 *
 * @returns 이름 목록
 */
function findMainImportNameList() {
  const source = SOURCE_MAP["/src/main.tsx"] ?? "";
  const nameList: string[] = [];

  for (const match of source.matchAll(/^import\s+\{([^}]*)\}\s+from/gm)) {
    nameList.push(...splitNameList(match[1]));
  }

  return nameList;
}

/**
 * 소스가 값을 다시 내보내는 공통 컴포넌트 파일을 찾는다. (`export { Input } from "@/components/common/form/Input"`)
 *
 * @param source 소스
 * @returns 경로 목록 (확장자 뺌)
 */
function findReExportPathList(source: string) {
  const pathList: string[] = [];
  const reExportRegex =
    /^export\s+\{[^}]*\}\s+from\s+"@\/(components\/common\/[^"]+)"/gm;

  for (const match of source.matchAll(reExportRegex)) {
    pathList.push(match[1]);
  }

  return pathList;
}

/**
 * 이름을 다시 내보내는 진입 파일을 찾는다. 폴더로 된 공통 컴포넌트는 진입 파일에서 가져와야 하기 때문이다.
 *
 * @param name 이름
 * @param path 이름을 선언한 파일의 경로 (확장자 뺌)
 * @returns 진입 파일의 경로 (확장자 뺌). 없으면 선언한 파일의 경로
 */
function findImportPath(name: string, path: string) {
  const reExportRegex = new RegExp(
    `^export\\s+(?:type\\s+)?\\{[^}]*\\b${name}\\b[^}]*\\}\\s+from\\s+"@/${path}"`,
    "m",
  );

  for (const [filePath, source] of Object.entries(SOURCE_MAP)) {
    // 다시 내보내는 파일이 진입 파일
    if (reExportRegex.test(source)) {
      return filePath.replace(/^\/src\//, "").replace(/\.tsx?$/, "");
    }
  }

  return path;
}

/**
 * 가져올 이름으로 import 한 줄을 만든다. 길면 이름마다 줄을 바꾼다.
 *
 * @param nameList 이름 목록
 * @param importPath 가져올 경로 (확장자 뺌)
 * @param isType 타입만 가져오는지 여부
 * @returns import 한 줄
 */
function buildImportLine(
  nameList: string[],
  importPath: string,
  isType: boolean,
) {
  const keyword = isType ? "import type" : "import";
  const line = `${keyword} { ${nameList.join(", ")} } from "@/${importPath}";`;

  // 한 줄에 들어가면 그대로
  if (line.length <= IMPORT_LINE_MAX) return line;

  return `${keyword} {\n${nameList.map((name) => `  ${name},`).join("\n")}\n} from "@/${importPath}";`;
}

/**
 * 소스가 가져오는 다른 공통 컴포넌트와 라이브러리를 찾는다.
 *
 * 폴더로 된 공통 컴포넌트(`form/`, `calendar/` 등)는 그 폴더의 파일을 빼고 찾는다. 그 컴포넌트를 이루는 부품이라 따로 쓰는 것이 아니기 때문이다.
 *
 * @param source 소스
 * @param pathList 소스 파일과, 그 파일을 다시 내보내는 진입 파일의 경로 목록 (확장자 뺌). 이 파일들의 폴더를 뺌
 * @param ownPathList 화면이 함께 보여주는 파일의 경로 목록. 서로 가져오는 것은 뺌
 * @returns 이름 목록 (컴포넌트 이름, 라이브러리는 패키지 이름. `@scope/…`는 scope)
 */
function findDependencyList(
  source: string,
  pathList: string[],
  ownPathList: string[],
) {
  const dependencyList: string[] = [];
  const importRegex =
    /^import\s+(?!type\b)(?:(\w+)\s*,?\s*)?(?:\{([^}]*)\})?\s*from\s+"([^"]+)"/gm;

  // 폴더로 된 컴포넌트의 폴더. components/common 바로 아래 파일은 폴더가 없음
  const folderList = pathList
    .map((path) => path.slice(0, path.lastIndexOf("/")))
    .filter((folder) => folder !== "components/common");

  for (const match of source.matchAll(importRegex)) {
    const [, defaultName, braceText, from] = match;

    // 공통 컴포넌트는 가져오는 이름. 함께 보여주는 파일과 그 폴더의 부품은 뺌
    if (from.startsWith("@/components/common/")) {
      if (ownPathList.includes(from.slice(2))) continue;
      if (folderList.some((folder) => from.startsWith(`@/${folder}/`))) {
        continue;
      }

      // 컴포넌트만 넣음. Context 같은 값은 뺌
      const nameList = [
        ...(defaultName ? [defaultName] : []),
        ...splitNameList(braceText ?? ""),
      ].filter((name) => /^[A-Z]/.test(name) && !name.endsWith("Context"));
      dependencyList.push(...nameList);
      continue;
    }

    // 프로젝트 안의 다른 파일은 넣지 않음
    if (from.startsWith("@/") || from.startsWith(".")) continue;

    // 패키지 이름의 첫 구간. @scope/name은 scope (@dnd-kit/react → @dnd-kit)
    const packageName = from.split("/")[0];

    // 모든 컴포넌트가 쓰는 라이브러리는 뺌
    if (BASE_PACKAGE_LIST.includes(packageName)) continue;

    dependencyList.push(packageName);
  }

  return dependencyList;
}

/**
 * 공통 컴포넌트·유틸의 경로로 가져오기 정보를 만든다.
 *
 * @param pathList `src/` 아래 경로 목록. 확장자는 뺌 (예: `["components/common/Grid", "components/common/paging/Paging"]`)
 * @returns 가져오기 정보. 파일을 찾지 못하면 `undefined`
 * - `importCode`: import 줄
 * - `fileList`: 파일 위치 목록
 * - `kind`: 종류
 * - `dependencyList`: 안에서 쓰는 다른 공통 컴포넌트·라이브러리
 */
export function buildImportInfo(
  pathList: string[],
): GuideImportType | undefined {
  const mainNameList = findMainImportNameList();
  const fileList: string[] = [];
  const dependencyList: string[] = [];

  // 가져올 경로마다 값과 타입 이름. 경로가 처음 나온 순서
  const valueMap = new Map<string, string[]>();
  const typeMap = new Map<string, string[]>();
  let hasMainComponent = false;

  for (const path of pathList) {
    const sourceFile = findSourceFile(path);

    // 없는 파일이면 화면이 고칠 곳을 알림
    if (!sourceFile) return undefined;

    fileList.push(sourceFile.file);
    const importPathList: string[] = [];

    for (const exportName of findExportNameList(sourceFile.source)) {
      // main.tsx에 한 번만 놓는 컴포넌트는 화면에서 가져오지 않음
      if (mainNameList.includes(exportName.name)) {
        hasMainComponent = true;
        continue;
      }

      const importPath = findImportPath(exportName.name, path);
      const nameMap = exportName.isType ? typeMap : valueMap;
      nameMap.set(importPath, [
        ...(nameMap.get(importPath) ?? []),
        exportName.name,
      ]);
      importPathList.push(importPath);
    }

    // 이 파일과 가져오는 진입 파일의 폴더는 그 컴포넌트의 부품이라 뺌 (calendar/DatePicker → form/Form)
    const ownFolderPathList = [path, ...new Set(importPathList)];
    dependencyList.push(
      ...findDependencyList(sourceFile.source, ownFolderPathList, pathList),
    );

    // 진입 파일(form/Form 등)은 다시 내보내는 파일들이 쓰는 것을 모음. 진입 파일 자신은 거의 가져오지 않기 때문
    for (const reExportPath of findReExportPathList(sourceFile.source)) {
      const reExportFile = findSourceFile(reExportPath);

      // 컴포넌트가 아닌 파일(유틸 등)은 건너뜀
      if (!reExportFile) continue;

      dependencyList.push(
        ...findDependencyList(
          reExportFile.source,
          [reExportPath, ...ownFolderPathList],
          pathList,
        ),
      );
    }
  }

  const lineList = [
    ...[...valueMap].map(([importPath, nameList]) =>
      buildImportLine(nameList, importPath, false),
    ),
    ...[...typeMap].map(([importPath, nameList]) =>
      buildImportLine(nameList, importPath, true),
    ),
  ];

  let kind: GuideKindType = "tag";

  if (pathList[0].startsWith("utils/")) {
    kind = "util";
  } else if (hasMainComponent) {
    kind = "call";
  }

  // 화면이 보여주는 컴포넌트 자신은 안에서 쓰는 것에서 뺌 (진입 파일의 컴포넌트끼리 서로 쓰는 경우)
  const ownNameList = [...valueMap.values()].flat();

  return {
    importCode: lineList.join("\n"),
    fileList,
    kind,
    dependencyList: [...new Set(dependencyList)].filter(
      (name) => !ownNameList.includes(name),
    ),
  };
}

/**
 * 유틸 파일이 내보내는 것을 가져온다. 가이드에 빠뜨린 함수를 찾을 때 쓴다.
 *
 * @param path `src/` 아래 경로. 확장자는 뺌 (예: `utils/dateUtil`)
 * @returns 유틸 파일이 내보내는 것. 없으면 `undefined`
 */
export function findUtilModule(path: string) {
  return UTIL_MODULE_MAP[`/src/${path}.ts`];
}
