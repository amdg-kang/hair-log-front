/**
 * 가이드의 예제 구역(`GuideExampleSection`), 예제 카드(`GuideExample`)와 그 안의 도움말(`GuideHint`), 동작(`GuideCase`)을 정의한다.
 *
 * 위에는 실행 결과를, 아래에는 접어 둔 예제 코드를 보여준다. 코드를 펼쳐 고친 뒤 실행하면 고친 코드로 다시 그린다.
 * 처음에는 예제 파일의 컴포넌트를 그대로 그리고, 고친 코드만 브라우저에서 변환해 실행한다. (`guideCodeUtil.ts`)
 * 예제 파일은 이름(`file`)으로 화면의 예제 폴더에서 찾는다. (`guideExampleUtil.ts`) 화면 파일은 예제를 import하지 않는다.
 * 제목 옆에는 이 예제를 가리키는 표의 행(prop, 함수)으로 가는 버튼을 자동으로 붙인다.
 *
 * PC·모바일
 * - 예제 파일 하나면 PC·모바일 공통이다. 결과 위에서 기기를 골라 본다. 모바일은 폭 375px 상자에 그린다.
 * - 기기마다 소스가 다르면 파일을 둘로 나누고 이름 끝에 `PC` / `MO`를 붙인다. `file`에는 붙이기 전 이름을 넘긴다. 기기를 고르면 코드도 바뀐다.
 * - 한 기기 전용이면 `device`를 넘긴다. 고르지 않고 표시만 한다.
 * - 유틸 화면의 예제는 기기와 상관없어 표시도 고르기도 하지 않는다.
 * - 모바일 상자는 `MobilePreviewContext`로 감싸, 스크립트로 모드를 나누는 컴포넌트(`useDevice`)도 모바일로 그리게 한다.
 *
 * 강조할 컴포넌트(`focus`)를 주면 예제 코드에서 그 태그가 차지하는 줄의 바탕을 칠하고 이름 꼬리표를 붙인다. 코드를 고치면 줄이 바뀌므로 칠하지 않는다.
 */
import { Component, createElement, useMemo, useState } from "react";
import type { ComponentType, KeyboardEvent, ReactNode } from "react";
import { useLocation } from "react-router";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { Tab, TabGroup } from "@/components/common/Tab";
import { MobilePreviewContext } from "@/hooks/useDevice";
import { GuideCodeHighlight } from "@/features/guide/GuideCode";
import {
  GuidePreviewContext,
  GUIDE_PREVIEW_ATTR,
  GUIDE_TARGET_ATTR,
  GUIDE_TOC_LABEL_ATTR,
  GUIDE_TOC_LEVEL_ATTR,
  GuideDescription,
  GuideLink,
  GuideSection,
  GuideTocNo,
  useGuidePage,
} from "@/features/guide/GuidePage";
import { GuideNote, GuideTable } from "@/features/guide/GuideTable";
import { pickFirstSlot, pickSlotList } from "@/features/guide/guideSlotUtil";
import {
  findExampleFile,
  getExampleFolder,
  getExampleTarget,
} from "@/features/guide/guideExampleUtil";
import type { GuideExampleFileType } from "@/features/guide/guideExampleUtil";
import {
  ExampleCompileError,
  REGION_GAP_LINE_CNT,
  buildCodeRegionList,
  copyCode,
  buildEditedSource,
  findTagLineRangeList,
  toExampleComponent,
  buildShownCode,
  getShownLine,
} from "@/features/guide/guideCodeUtil";

/** 예제를 보여주는 기기 */
export type GuideDeviceType = "pc" | "mobile";

/** `GuideExample`의 props */
type GuideExampleProps = {
  /**
   * 예제 파일 이름. 확장자는 뺌 (예: `ButtonSizeExample`). 화면의 예제 폴더에서 찾음.
   *
   * 기기마다 파일이 다르면 `PC` / `MO`를 붙이기 전 이름 (`ButtonFormFooterExample`)
   */
  file: string;

  /** 제목. 목차와 표의 예제 칸에도 이 이름이 보임 */
  title: string;

  /** 한 기기 전용이면 그 기기. 없으면 PC·모바일 공통 */
  device?: GuideDeviceType;

  /** 예제 코드에서 줄을 칠해 강조할 컴포넌트 이름 (예: `GuideParam`). 상위 컴포넌트 안에 있는 컴포넌트의 예제에 줌 */
  focus?: string;

  /** 제목 아래 설명. 안에 도움말(`GuideHint`)과 동작(`GuideCase`)을 둘 수 있음 */
  children?: ReactNode;
};

/** `GuideExampleSection`의 props */
type GuideExampleSectionProps = {
  /** 이 화면만의 설명(`GuideDescription`, 첫 번째 자식)과 예제들(`GuideExample`) */
  children: ReactNode;
};

/** `GuideHint`의 props */
type GuideHintProps = {
  /** 도움말 (예: `variant 값을 바꿔 보세요`) */
  children: ReactNode;
};

/** `GuideCase`의 props */
type GuideCaseProps = {
  /** 호출 코드 (예: `addMonths("20260331", -1)`) */
  call: string;

  /** 결과 (예: `"20260228"`). 함수를 실제로 불러 확인한 값 */
  result: string;

  /** 왜 그 결과가 나오는지 */
  children: ReactNode;
};

/** `ExampleCard`의 props. 찾은 예제 파일과 children에서 고른 것을 받음 */
type ExampleCardProps = Pick<
  GuideExampleProps,
  "file" | "title" | "device" | "focus"
> & {
  /** 바로가기 대상 이름 */
  target: string;

  /** 예제 파일. 하나면 PC·모바일 공통, 기기마다 다르면 둘 */
  exampleFile:
    GuideExampleFileType | Record<GuideDeviceType, GuideExampleFileType>;

  /** 제목 아래 설명 */
  description: ReactNode[];

  /** 코드 위에 보여줄 한 줄 도움말 */
  hint?: ReactNode;

  /** 동작 표의 행 목록 */
  caseList: GuideCaseProps[];
};

/** 고친 코드로 실행한 결과 */
type ExampleRunType = {
  /** 고친 코드로 만든 컴포넌트 */
  component: ComponentType;

  /** 실행할 때마다 늘리는 번호. 같은 코드를 다시 실행해도 처음부터 다시 그리게 함 */
  runNo: number;

  /** 실행한 코드 */
  valueList: string[];
};

/** `ExampleBoundary`의 props */
type ExampleBoundaryProps = {
  /** 그리는 중에 에러가 났을 때 */
  onError: (error: Error) => void;

  /** 그릴 예제 */
  children: ReactNode;
};

/** `ExampleBoundary`의 상태 */
type ExampleBoundaryState = {
  /** 그리는 중에 에러가 났는지 여부 */
  hasError: boolean;
};

/** 기기 이름 */
const DEVICE_LABEL: Record<GuideDeviceType, string> = {
  pc: "PC",
  mobile: "모바일",
};

/**
 * 고친 예제를 그리는 중에 난 에러를 잡아 화면 전체가 멈추지 않게 한다.
 *
 * 에러를 잡는 것은 클래스 컴포넌트로만 할 수 있음
 */
class ExampleBoundary extends Component<
  ExampleBoundaryProps,
  ExampleBoundaryState
> {
  state: ExampleBoundaryState = { hasError: false };

  /**
   * 에러가 나면 예제 대신 아무것도 그리지 않게 한다.
   *
   * @returns 바뀐 상태
   */
  static getDerivedStateFromError() {
    return { hasError: true };
  }

  /**
   * 에러를 예제 카드에 알린다.
   *
   * @param error 그리는 중에 난 에러
   */
  componentDidCatch(error: Error) {
    this.props.onError(error);
  }

  /**
   * 에러가 없으면 예제를 그린다.
   *
   * @returns 예제. 에러가 났으면 `null`
   */
  render() {
    // 에러가 난 예제는 다시 실행할 때까지 그리지 않음
    if (this.state.hasError) return null;

    return this.props.children;
  }
}

/**
 * 예제 구역을 그린다. 안에 `GuideExample`을 둔다.
 *
 * @param props 구역 속성
 * @param props.children 이 화면만의 설명과 예제들
 *
 * @example
 * <GuideExampleSection>
 *   <GuideDescription>툴팁은 PC 전용입니다.</GuideDescription>
 *   <GuideExample file="TooltipBasicExample" title="기본">...</GuideExample>
 * </GuideExampleSection>
 */
export function GuideExampleSection({ children }: GuideExampleSectionProps) {
  const { kind } = useGuidePage();
  const { slot: description, restList } = pickFirstSlot(
    children,
    GuideDescription,
  );

  // 유틸 화면의 예제는 기기를 고르지 않음
  const deviceText =
    kind === "util" ? "" : "결과 위에서 PC와 모바일을 골라 봅니다. ";

  return (
    <GuideSection title="예제">
      <GuideDescription>
        {deviceText}
        <b>코드 펼치기</b>를 누르면 예제 파일에서 꼭 필요한 부분만 보이고, 고친
        뒤 <b>실행</b>(<code>Ctrl + Enter</code>)을 누르면 위 화면에 반영됩니다.
        고친 내용은 저장되지 않습니다.
        {description && <> {description.children}</>}
      </GuideDescription>
      {restList}
    </GuideSection>
  );
}

/**
 * 실행 결과와 고쳐서 실행할 수 있는 예제 코드를 카드로 그린다. 예제 파일은 이름으로 화면의 예제 폴더에서 찾는다.
 *
 * children의 `GuideHint`는 코드 위 도움말로, `GuideCase`는 동작 표로 그리고 나머지는 제목 아래 설명으로 그린다.
 *
 * @param props 예제 카드 속성
 * @param props.file 예제 파일 이름
 * @param props.title 제목
 * @param props.device 한 기기 전용이면 그 기기
 * @param props.focus 예제 코드에서 줄을 칠해 강조할 컴포넌트 이름
 * @param props.children 설명, 도움말, 동작
 *
 * @example
 * <GuideExample file="ButtonSizeExample" title="크기">
 *   버튼 높이를 고릅니다.
 *   <GuideHint>size 값을 바꿔 보세요</GuideHint>
 * </GuideExample>
 */
export function GuideExample({
  file,
  title,
  device,
  focus,
  children,
}: GuideExampleProps) {
  const folder = getExampleFolder(useLocation().pathname);
  const target = getExampleTarget(file);
  const { slotList: hintList, restList: hintRestList } = pickSlotList(
    children,
    GuideHint,
  );
  const { slotList: caseList, restList: description } = pickSlotList(
    hintRestList,
    GuideCase,
  );
  const cardProps = {
    file,
    target,
    title,
    device,
    focus,
    description,
    hint: hintList[0]?.children,
    caseList,
  };
  const exampleFile = findExampleFile(folder, file);

  // 파일 하나면 PC·모바일 공통
  if (exampleFile) {
    return <ExampleCard {...cardProps} exampleFile={exampleFile} />;
  }

  // 기기마다 파일이 다름
  const pcFile = findExampleFile(folder, `${file}PC`);
  const mobileFile = findExampleFile(folder, `${file}MO`);

  if (pcFile && mobileFile) {
    return (
      <ExampleCard
        {...cardProps}
        exampleFile={{ pc: pcFile, mobile: mobileFile }}
      />
    );
  }

  // 바로가기 대상은 남겨 두어, 이 예제를 가리키는 표의 행이 없는 예제로 알리지 않게 함
  return (
    <div {...{ [GUIDE_TARGET_ATTR]: target }}>
      <GuideNote type="error">
        예제 파일이 없습니다. <code>{`${folder}/${file}.tsx`}</code>를 만듭니다.
      </GuideNote>
    </div>
  );
}

/**
 * 예제 카드의 코드 위에 한 줄 도움말을 둔다. `GuideExample` 안에 둔다.
 *
 * @param props 도움말 속성
 * @param props.children 도움말
 *
 * @example
 * <GuideHint>size 값을 바꿔 보세요</GuideHint>
 */
export function GuideHint({ children }: GuideHintProps) {
  return (
    <GuideNote type="error">
      <code>GuideHint</code>는 <code>GuideExample</code> 안에 둡니다. (
      {children})
    </GuideNote>
  );
}

/**
 * 예제 카드에 입력에 따른 결과를 동작 표의 행으로 둔다. 유틸 함수의 경계에 있는 입력(말일, 빈 값 등)에 쓴다. `GuideExample` 안에 둔다.
 *
 * @param props 동작 속성
 * @param props.call 호출 코드
 * @param props.result 결과
 * @param props.children 왜 그 결과가 나오는지
 *
 * @example
 * <GuideCase call='addMonths("20260331", -1)' result='"20260228"'>말일에 맞춤</GuideCase>
 */
export function GuideCase({ call }: GuideCaseProps) {
  return (
    <GuideNote type="error">
      <code>GuideCase</code>는 <code>GuideExample</code> 안에 둡니다. (
      <code>{call}</code>)
    </GuideNote>
  );
}

/**
 * 찾은 예제 파일로 예제 카드를 그린다.
 *
 * @param props 예제 카드 속성
 * @param props.file 예제 파일 이름
 * @param props.target 바로가기 대상 이름
 * @param props.exampleFile 예제 파일
 * @param props.title 제목
 * @param props.device 한 기기 전용이면 그 기기
 * @param props.focus 예제 코드에서 줄을 칠해 강조할 컴포넌트 이름
 * @param props.description 제목 아래 설명
 * @param props.hint 코드 위에 보여줄 한 줄 도움말
 * @param props.caseList 동작 표의 행 목록
 */
function ExampleCard({
  file,
  target,
  exampleFile,
  title,
  device,
  focus,
  description,
  hint,
  caseList,
}: ExampleCardProps) {
  const { kind, exampleLinkList } = useGuidePage();

  // 유틸 함수의 예제는 기기와 상관없음. 기기 대신 실행 결과라고만 표시하고 PC 모양으로 그림
  const showDevice = kind !== "util";

  /** 이 예제를 가리키는 표의 행. 제목 옆에 그 행으로 가는 버튼을 둠 */
  const linkList = exampleLinkList.filter((link) => link.example === file);
  const [selectedDevice, setSelectedDevice] = useState<GuideDeviceType>(
    device ?? "pc",
  );
  const [isCodeOpen, setIsCodeOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // 고친 코드와 실행 결과는 예제 파일마다 따로 둠 (기기마다 소스가 다를 때)
  const [draftMap, setDraftMap] = useState<Record<string, string[]>>({});
  const [runMap, setRunMap] = useState<Record<string, ExampleRunType>>({});

  const isSplit = !("source" in exampleFile);
  const sourceKey = isSplit ? selectedDevice : "shared";
  const currentFile = isSplit ? exampleFile[selectedDevice] : exampleFile;
  const currentSource = currentFile.source;

  const regionList = useMemo(
    () => buildCodeRegionList(currentSource),
    [currentSource],
  );
  const originalList = regionList.map((region) => region.code);
  const valueList = draftMap[sourceKey] ?? originalList;
  const run = runMap[sourceKey];

  const isEdited = valueList.some((value, i) => value !== originalList[i]);
  const ranList = run?.valueList ?? originalList;
  const isPending = valueList.some((value, i) => value !== ranList[i]);

  // 기기마다 파일이 다르면 고른 기기의 파일 이름
  const deviceSuffix = selectedDevice === "pc" ? "PC" : "MO";
  const fileName = `${file}${isSplit ? deviceSuffix : ""}.tsx`;
  const shownCode = buildShownCode(valueList);

  // 강조할 컴포넌트의 줄. 고친 코드는 줄이 바뀌어 칠하지 않음
  const focusRangeList =
    focus && !isEdited ? findTagLineRangeList(shownCode, focus) : [];

  const targetProps = {
    [GUIDE_TARGET_ATTR]: target,
    [GUIDE_TOC_LEVEL_ATTR]: 2,
    [GUIDE_TOC_LABEL_ATTR]: title,
  };

  /**
   * 코드 칸을 고치면 그 구역의 코드를 바꾼다.
   *
   * @param index 구역 순서
   * @param value 고친 코드
   */
  function handleChangeCode(index: number, value: string) {
    const nextList = [...valueList];
    nextList[index] = value;
    setDraftMap({ ...draftMap, [sourceKey]: nextList });
  }

  /**
   * 고친 코드로 예제를 다시 그린다. 고친 것이 없으면 예제 파일의 컴포넌트로 돌아간다.
   *
   * @param nextList 실행할 구역별 코드
   */
  async function runExample(nextList: string[]) {
    const isOriginal = nextList.every((value, i) => value === originalList[i]);

    // 원래 코드면 변환하지 않고 예제 파일의 컴포넌트를 그림
    if (isOriginal) {
      const nextRunMap = { ...runMap };
      delete nextRunMap[sourceKey];
      setRunMap(nextRunMap);
      setErrorMessage("");
      return;
    }

    const editedSource = buildEditedSource(currentSource, regionList, nextList);
    setIsRunning(true);

    try {
      const component = await toExampleComponent(editedSource);
      setRunMap({
        ...runMap,
        [sourceKey]: {
          component,
          runNo: (run?.runNo ?? 0) + 1,
          valueList: nextList,
        },
      });
      setErrorMessage("");
    } catch (error) {
      // 문법 오류는 화면에 보이는 코드 기준 행 번호로 알림
      if (error instanceof ExampleCompileError) {
        const shownLine = getShownLine(editedSource, error.line);
        const linePrefix = shownLine > 0 ? `${shownLine}행: ` : "";
        setErrorMessage(`${linePrefix}${error.message}`);
      } else {
        setErrorMessage(String(error));
      }
    } finally {
      setIsRunning(false);
    }
  }

  /**
   * 실행 버튼을 누르면 고친 코드로 다시 그린다.
   */
  function handleRun() {
    runExample(valueList);
  }

  /**
   * 원본 복원 버튼을 누르면 고친 코드를 버리고 예제 파일의 코드로 다시 그린다.
   */
  function handleReset() {
    const nextDraftMap = { ...draftMap };
    delete nextDraftMap[sourceKey];
    setDraftMap(nextDraftMap);
    runExample(originalList);
  }

  /**
   * 복사 버튼을 누르면 화면에 보이는 코드를 복사한다.
   */
  function handleCopy() {
    copyCode(shownCode);
  }

  /**
   * 코드 칸에서 Tab은 공백 두 칸을 넣고, Ctrl+Enter는 실행한다.
   *
   * @param event 키 이벤트
   * @param index 구역 순서
   */
  function handleKeyDownCode(
    event: KeyboardEvent<HTMLTextAreaElement>,
    index: number,
  ) {
    // Tab으로 다음 칸에 가지 않고 들여쓰기를 넣음
    if (event.key === "Tab" && !event.shiftKey) {
      event.preventDefault();
      const textarea = event.currentTarget;
      textarea.setRangeText(
        "  ",
        textarea.selectionStart,
        textarea.selectionEnd,
        "end",
      );
      handleChangeCode(index, textarea.value);
    }

    // Ctrl+Enter(맥은 ⌘+Enter)로 바로 실행
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      runExample(valueList);
    }
  }

  /**
   * 고친 예제를 그리다 에러가 나면 알린다.
   *
   * @param error 그리는 중에 난 에러
   */
  function handleRenderError(error: Error) {
    setErrorMessage(`실행 오류: ${error.message}`);
  }

  // 실행 결과. 고쳐서 실행했으면 그 컴포넌트를, 아니면 예제 파일의 컴포넌트를 그림
  let preview: ReactNode;

  // 고쳐서 실행한 코드가 있음
  if (run) {
    const RunComponent = run.component;
    preview = (
      <ExampleBoundary key={run.runNo} onError={handleRenderError}>
        <RunComponent />
      </ExampleBoundary>
    );
  } else {
    // 기기마다 파일이 다르면 고른 기기의 컴포넌트
    preview = createElement(currentFile.component);
  }

  return (
    <div
      {...targetProps}
      className="scroll-mt-32 lg:scroll-mt-48 overflow-hidden rounded-card border border-border bg-surface shadow-surface"
    >
      {/* 제목, 설명, 이 예제를 가리키는 행(prop, 함수)으로 가는 버튼. 모바일은 제목이 좁아지지 않게 버튼을 제목 아래로 내림 */}
      <div className="flex flex-wrap items-start gap-3 px-5 pt-4.5 pb-3.5">
        <div className="min-w-0 flex-1 basis-full lg:basis-0">
          <h3 className="text-base font-bold text-text">
            <GuideTocNo target={target} />
            {title}
          </h3>
          {description.length > 0 && (
            <div className="mt-1 text-sm leading-relaxed text-text-muted">
              {description}
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {linkList.map((link) => (
            <GuideLink key={link.target} target={link.target} variant="chip">
              {link.label}
            </GuideLink>
          ))}
        </div>
      </div>

      {/* 입력에 따른 결과. 동작을 적은 예제만 */}
      {caseList.length > 0 && (
        <div className="mx-3.5 mb-3.5">
          <GuideTable title={`${title} 동작`}>
            <thead>
              <tr>
                <th scope="col">호출</th>
                <th scope="col">결과</th>
                <th scope="col">설명</th>
              </tr>
            </thead>
            <tbody>
              {caseList.map((functionCase) => (
                <tr key={functionCase.call}>
                  <td>
                    <code className="whitespace-nowrap">
                      {functionCase.call}
                    </code>
                  </td>
                  <td>
                    <code className="whitespace-nowrap">
                      {functionCase.result}
                    </code>
                  </td>
                  <td>{functionCase.children}</td>
                </tr>
              ))}
            </tbody>
          </GuideTable>
        </div>
      )}

      {/* 기기 표시와 고르기. 기기와 상관없는 예제는 기기 대신 실행 결과라고만 표시 */}
      <div className="mx-3.5 flex flex-wrap items-center gap-2 rounded-t-2xl border border-b-0 border-border px-3 py-2">
        {showDevice ? (
          <DeviceBadge device={device} split={isSplit} />
        ) : (
          <span className="text-xs font-semibold text-text-subtle">
            실행 결과
          </span>
        )}
        {run && (
          <Badge color="primary" icon="pencil">
            고친 코드로 실행 중
          </Badge>
        )}

        {/* 전용 예제와 기기와 상관없는 예제는 고르지 않음 */}
        {showDevice && !device && (
          <TabGroup
            variant="seg"
            size="xs"
            value={selectedDevice}
            onChange={(value) => setSelectedDevice(value as GuideDeviceType)}
            className="ml-auto"
          >
            <Tab value="pc" label="PC" />
            <Tab value="mobile" label="모바일" />
          </TabGroup>
        )}
      </div>

      {/* 실행 결과. 모바일은 폭 375px 상자에 그림. 상자 안에서는 PC 클래스(lg:)가 적용되지 않음 (global.css). 결과 안의 z-index(Page의 아래 버튼 줄 등)가 바깥 화면의 상단 막대·메뉴 탭·제목 위로 올라오지 않게 쌓임 순서를 상자 안에 가둠(isolate). 팝업은 body에 그려 영향 없음 */}
      <div
        {...{ [GUIDE_PREVIEW_ATTR]: "" }}
        className="isolate mx-3.5 border border-b-0 border-border bg-surface-soft px-3 py-5 lg:px-6 lg:py-7"
      >
        <GuidePreviewContext value={true}>
          {selectedDevice === "mobile" ? (
            <div
              data-device="mobile"
              className="mx-auto w-94 max-w-full rounded-3xl border border-border bg-surface px-4 py-5 shadow-surface"
            >
              <MobilePreviewContext value={true}>
                {preview}
              </MobilePreviewContext>
            </div>
          ) : (
            preview
          )}
        </GuidePreviewContext>
      </div>

      {/* 문법·실행 오류. 결과는 마지막으로 실행한 것을 그대로 둠 */}
      {errorMessage && (
        <p className="mx-3.5 border border-b-0 border-danger-soft bg-danger-soft px-4 py-2.5 font-mono text-xs whitespace-pre-wrap text-danger-ink">
          {errorMessage}
          {"\n"}마지막으로 실행한 결과를 그대로 보여줍니다.
        </p>
      )}

      {/* 예제 코드 */}
      <div className="mx-3.5 mb-3.5 overflow-hidden rounded-b-2xl border border-border-strong bg-surface-strong">
        <div className="flex flex-wrap items-center gap-2 py-2 pr-3 pl-4">
          <span className="flex items-center gap-1.5 text-sm font-semibold text-text">
            <Icon name="code-xml" size="sm" />
            예제 코드
          </span>
          {isSplit && (
            <Badge color="violet">{DEVICE_LABEL[selectedDevice]} 소스</Badge>
          )}
          <span className="font-mono text-xs text-text-muted">{fileName}</span>
          {hint && (
            <span className="flex items-center gap-1 border-l border-border-strong pl-2.5 text-xs text-text-muted">
              <Icon name="lightbulb" size="xs" className="text-warning" />
              {hint}
            </span>
          )}
          <div className="ml-auto flex flex-wrap gap-1.5">
            {/* 실행은 코드를 펼쳤을 때만. 고치고 아직 실행하지 않았으면 채운 버튼으로 강조 */}
            {isCodeOpen && (
              <Button
                variant={isPending ? "fill" : "line"}
                size="xs"
                icon="play"
                loading={isRunning}
                onClick={handleRun}
              >
                실행
              </Button>
            )}

            {/* 고친 코드가 있을 때만 되돌릴 수 있음 */}
            {isEdited && (
              <Button size="xs" icon="rotate-ccw" onClick={handleReset}>
                원본 복원
              </Button>
            )}

            <Button
              size="xs"
              icon={isCodeOpen ? "chevron-up" : "chevron-down"}
              aria-expanded={isCodeOpen}
              onClick={() => setIsCodeOpen(!isCodeOpen)}
            >
              {isCodeOpen ? "코드 접기" : "코드 펼치기"}
            </Button>
            <Button size="xs" icon="copy" onClick={handleCopy}>
              복사
            </Button>
          </div>
        </div>

        {/* 색칠한 코드 위에 구역마다 투명한 입력칸을 겹쳐 고칠 수 있게 함 */}
        {isCodeOpen && (
          <div className="overflow-x-auto bg-code font-mono text-sm leading-relaxed">
            <div className="relative w-max min-w-full">
              {/* 강조할 컴포넌트의 줄 바탕. 글자 뒤에 깔리도록 코드보다 먼저 그림 */}
              {focusRangeList.map((range) => (
                <div
                  key={range.start}
                  aria-hidden="true"
                  style={{
                    top: `calc(${range.start}lh + 0.875rem)`,
                    height: `${range.end - range.start + 1}lh`,
                  }}
                  className="pointer-events-none absolute inset-x-0 border-l-4 border-warning bg-white/10"
                >
                  <span className="absolute top-0 right-2 rounded-b bg-warning px-1.5 font-sans text-xs leading-5 font-semibold text-code">
                    {focus}
                  </span>
                </div>
              ))}

              <pre
                className="relative px-4.5 py-3.5 text-code-text"
                aria-hidden="true"
              >
                <GuideCodeHighlight code={shownCode} />
                {"\n"}
              </pre>
              <div className="absolute inset-0 px-3 py-3.5">
                {valueList.map((value, i) => (
                  // 폼 입력이 아니라 코드 편집 칸이라 공통 Textarea 대신 직접 씀
                  <textarea
                    key={i}
                    value={value}
                    spellCheck={false}
                    wrap="off"
                    aria-label={`예제 코드 편집 ${i + 1} / ${valueList.length}`}
                    style={{
                      height: `${value.split("\n").length}lh`,
                      marginBottom: `${REGION_GAP_LINE_CNT}lh`,
                    }}
                    className="block w-full resize-none overflow-hidden rounded bg-transparent px-1.5 text-transparent caret-white outline-none selection:bg-code-tag/30 hover:bg-white/5 focus:bg-white/5"
                    onChange={(event) =>
                      handleChangeCode(i, event.currentTarget.value)
                    }
                    onKeyDown={(event) => handleKeyDownCode(event, i)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** `DeviceBadge`의 props */
type DeviceBadgeProps = {
  /** 한 기기 전용이면 그 기기 */
  device?: GuideDeviceType;

  /** 기기마다 소스가 다른지 여부 */
  split: boolean;
};

/**
 * 예제가 어느 기기용인지 배지로 보여준다.
 *
 * @param props 배지 속성
 * @param props.device 한 기기 전용이면 그 기기
 * @param props.split 기기마다 소스가 다른지 여부
 */
function DeviceBadge({ device, split }: DeviceBadgeProps) {
  // 한 기기 전용
  if (device === "pc") {
    return (
      <Badge color="success" dot>
        PC
      </Badge>
    );
  }

  if (device === "mobile") {
    return (
      <Badge color="warning" dot>
        모바일
      </Badge>
    );
  }

  // 기기마다 소스가 다름
  if (split) {
    return (
      <Badge color="violet" dot>
        PC/모바일 소스 다름
      </Badge>
    );
  }

  return (
    <Badge color="primary" dot>
      PC/모바일
    </Badge>
  );
}
