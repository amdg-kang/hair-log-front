/**
 * 유틸 가이드의 함수 구역(`GuideFunctionSection`), 함수 표(`GuideFunctionTable`)와 그 행(`GuideFunction`),
 * 행 안의 파라미터(`GuideParam`), 반환값(`GuideReturn`), 함께 보기(`GuideSee`)를 정의한다.
 *
 * 공통 컴포넌트 화면의 props 표와 같은 구조다. 함수 표는 props 표 자리에 오고, 예제는 예제 구역(`GuideExampleSection`)에 둔다.
 * 행마다 바로가기 대상(`fn-<함수>`)이 붙고, 예제 칸에서 그 함수를 쓰는 예제로 옮겨 간다.
 * 예제 카드는 자기를 가리키는 행으로 가는 함수 버튼을 자동으로 붙인다.
 * 유틸 파일이 내보내는 함수와 표의 행을 비교해, 빠뜨린 함수나 없는 함수를 표 위에 알린다.
 */
import type { ReactNode } from "react";
import { Grid } from "@/components/common/Grid";
import { GuideExampleCell } from "@/features/guide/GuideExampleCell";
import {
  DESCRIPTION_CLASS,
  GUIDE_EXAMPLE_ATTR,
  GUIDE_LINK_LABEL_ATTR,
  GUIDE_TARGET_ATTR,
  GuideDescription,
  GuideLink,
  GuideSection,
  GuideTitle,
  HEADING_CLASS,
  useGuidePage,
} from "@/features/guide/GuidePage";
import { GuideNote } from "@/features/guide/GuideTable";
import { findUtilModule } from "@/features/guide/guideImportUtil";
import { pickFirstSlot, pickSlotList } from "@/features/guide/guideSlotUtil";

/** `GuideFunctionSection`의 props */
type GuideFunctionSectionProps = {
  /** 이 화면만의 설명(`GuideDescription`, 첫 번째 자식)과 함수 표(`GuideFunctionTable`) */
  children: ReactNode;
};

/** `GuideFunctionTable`의 props */
type GuideFunctionTableProps = {
  /** 설명(`GuideDescription`, 첫 번째 자식)과 행들(`GuideFunction`) */
  children: ReactNode;
};

/** `GuideFunction`의 props */
type GuideFunctionProps = {
  /** 함수 이름 */
  name: string;

  /**
   * 이 함수를 쓰는 예제의 파일 이름 (예: `AddMonthsExample`). 여럿이면 배열.
   *
   * 모든 함수에 예제가 있어야 하므로 필수
   */
  example: string | string[];

  /** 설명과 파라미터(`GuideParam`), 반환값(`GuideReturn`), 함께 보기(`GuideSee`) */
  children: ReactNode;
};

/** `GuideParam`의 props */
type GuideParamProps = {
  /** 파라미터 이름 */
  name: string;

  /** 타입 (예: `string`) */
  type: string;

  /** 기본값. 있으면 생략할 수 있는 파라미터로 보여줌 */
  defaultValue?: string;

  /** 설명 */
  children: ReactNode;
};

/** `GuideReturn`의 props */
type GuideReturnProps = {
  /** 타입 (예: `string`) */
  type: string;

  /** 설명 */
  children: ReactNode;
};

/** `GuideSee`의 props */
type GuideSeeProps = {
  /** 함께 볼 같은 화면의 함수 이름 */
  children: string;
};

/**
 * 함수 행의 바로가기 대상 이름을 만든다.
 *
 * @param name 함수 이름
 * @returns 바로가기 대상 이름 (예: `fn-addMonths`)
 */
function getFunctionTarget(name: string) {
  return `fn-${name}`;
}

/**
 * 파라미터 칸에 쓸 파라미터 이름을 만든다.
 *
 * @param param 파라미터
 * @param param.name 파라미터 이름
 * @param param.defaultValue 기본값
 * @returns 파라미터 이름. 생략할 수 있으면 뒤에 `?`를 붙임 (예: `format?`)
 */
function buildParamName(param: Pick<GuideParamProps, "name" | "defaultValue">) {
  // 기본값이 있으면 생략할 수 있음
  const mark = param.defaultValue === undefined ? "" : "?";
  return `${param.name}${mark}`;
}

/**
 * 함수 구역을 그린다. 안에 `GuideFunctionTable`을 둔다.
 *
 * @param props 구역 속성
 * @param props.children 이 화면만의 설명과 함수 표
 *
 * @example
 * <GuideFunctionSection>
 *   <GuideDescription>날짜 값은 모두 yyyyMMdd 문자열입니다.</GuideDescription>
 *   <GuideFunctionTable>...</GuideFunctionTable>
 * </GuideFunctionSection>
 */
export function GuideFunctionSection({ children }: GuideFunctionSectionProps) {
  const { slot: description, restList } = pickFirstSlot(
    children,
    GuideDescription,
  );

  return (
    <GuideSection title="함수">
      <GuideDescription>
        {description && <>{description.children} </>}표의 예제를 누르면 그
        함수를 쓰는 예제로 갑니다.
      </GuideDescription>
      {restList}
    </GuideSection>
  );
}

/**
 * 유틸 파일의 함수를 이름, 파라미터, 반환 타입, 설명, 예제 바로가기로 보여준다. 행은 `GuideFunction`으로 넣는다.
 *
 * 표 제목은 유틸 파일 이름이다. 유틸 파일이 내보내는 함수와 행이 다르면 표 위에 알린다.
 *
 * @param props 표 속성
 * @param props.children 설명과 행들
 *
 * @example
 * <GuideFunctionTable>
 *   <GuideFunction name="addMonths" example="AddMonthsExample">
 *     달을 더합니다.
 *     <GuideParam name="value" type="string">날짜</GuideParam>
 *     <GuideReturn type="string">더한 날짜</GuideReturn>
 *   </GuideFunction>
 * </GuideFunctionTable>
 */
export function GuideFunctionTable({ children }: GuideFunctionTableProps) {
  const { pathList, targetList } = useGuidePage();
  const path = pathList[0] ?? "";
  const utilName = path.split("/").pop() ?? "";
  const util = findUtilModule(path) ?? {};
  const { slot: description, restList } = pickFirstSlot(
    children,
    GuideDescription,
  );
  const { slotList: functionList, restList: otherList } = pickSlotList(
    restList,
    GuideFunction,
  );

  // 유틸 파일과 행을 견줘 빠뜨린 함수와 없는 함수를 찾음
  const writtenNameList = functionList.map((detail) => detail.name);
  const utilNameList = Object.keys(util).filter(
    (key) => typeof util[key] === "function",
  );
  const missingNameList = utilNameList.filter(
    (utilName) => !writtenNameList.includes(utilName),
  );
  const unknownNameList = writtenNameList.filter(
    (writtenName) => !utilNameList.includes(writtenName),
  );

  return (
    <div className="flex flex-col gap-2.5">
      <GuideTitle
        target={`fn-${utilName}`}
        level={2}
        title={utilName}
        className={HEADING_CLASS}
      />

      {description && (
        <div className={DESCRIPTION_CLASS}>{description.children}</div>
      )}

      {missingNameList.length > 0 && (
        <GuideNote type="error">
          표에 없는 함수가 있습니다. <code>{missingNameList.join(", ")}</code>의{" "}
          <code>GuideFunction</code>을 넣습니다.
        </GuideNote>
      )}
      {unknownNameList.length > 0 && (
        <GuideNote type="error">
          <code>{utilName}</code>에 없는 함수가 있습니다.{" "}
          <code>{unknownNameList.join(", ")}</code>의 이름을 고치거나 지웁니다.
        </GuideNote>
      )}

      {/* 행이 아닌 것은 표 밖에 그대로 그림. 자리를 잘못 잡은 가이드 컴포넌트가 스스로 알림 */}
      {otherList}

      <Grid title={`${utilName} 함수`} showTitle={false} wrap>
        <table className="min-w-180">
          <thead>
            <tr>
              <th scope="col">함수</th>
              <th scope="col">파라미터</th>
              <th scope="col">반환</th>
              <th scope="col">설명</th>
              <th scope="col">예제</th>
            </tr>
          </thead>
          <tbody>
            {functionList.map((detail) => {
              const { slotList: paramList, restList: paramRestList } =
                pickSlotList(detail.children, GuideParam);
              const { slotList: returnList, restList: returnRestList } =
                pickSlotList(paramRestList, GuideReturn);
              const { slotList: seeList, restList: descriptionList } =
                pickSlotList(returnRestList, GuideSee);
              const returns = returnList[0];
              const rowProps = {
                [GUIDE_TARGET_ATTR]: getFunctionTarget(detail.name),
                [GUIDE_EXAMPLE_ATTR]: [detail.example].flat().join(" "),
                [GUIDE_LINK_LABEL_ATTR]: detail.name,
              };

              return (
                <tr
                  key={detail.name}
                  {...rowProps}
                  className="scroll-mt-32 lg:scroll-mt-48"
                >
                  <td className="whitespace-nowrap">
                    <code className="font-semibold text-primary-ink">
                      {detail.name}()
                    </code>
                  </td>
                  <td className="font-mono text-xs whitespace-nowrap">
                    {/* 파라미터가 없는 함수(today 등)는 없음으로 보여줌 */}
                    {paramList.length === 0 ? (
                      <span className="font-sans text-sm text-text-muted">
                        없음
                      </span>
                    ) : (
                      paramList.map((param) => (
                        <div key={param.name}>
                          <span className="font-semibold text-primary-ink">
                            {buildParamName(param)}
                          </span>
                          :{" "}
                          <span className="text-violet-ink">{param.type}</span>
                        </div>
                      ))
                    )}
                  </td>
                  <td className="font-mono text-xs whitespace-nowrap text-violet-ink">
                    {returns?.type ?? "void"}
                  </td>
                  <td>
                    <div className="flex flex-col gap-1.5">
                      <div>{descriptionList}</div>

                      {/* 파라미터와 반환값의 설명. 설명을 적은 것만 */}
                      {(paramList.length > 0 || returns) && (
                        <ul className="flex flex-col gap-0.5 text-xs text-text-muted">
                          {paramList.map((param) => (
                            <li key={param.name}>
                              <code>{param.name}</code>
                              {param.defaultValue !== undefined &&
                                ` (기본 ${param.defaultValue})`}
                              : {param.children}
                            </li>
                          ))}
                          {returns && <li>반환: {returns.children}</li>}
                        </ul>
                      )}

                      {/* 함께 볼 함수가 없으면 표시하지 않음 */}
                      {seeList.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 text-xs">
                          함께 보기
                          {seeList.map((see) => (
                            <SeeLink
                              key={see.children}
                              name={see.children}
                              targetList={targetList}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="whitespace-nowrap">
                    <GuideExampleCell example={detail.example} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Grid>
    </div>
  );
}

/**
 * 함수 표의 행 하나를 둔다. `GuideFunctionTable` 안에 두면 표가 행으로 그린다.
 *
 * 표 밖에 두면 그 자리에 고칠 곳을 알린다.
 *
 * @param props 행 속성
 * @param props.name 함수 이름
 * @param props.example 이 함수를 쓰는 예제의 파일 이름
 * @param props.children 설명, 파라미터, 반환값, 함께 보기
 */
export function GuideFunction({ name }: GuideFunctionProps) {
  return (
    <GuideNote type="error">
      <code>GuideFunction</code>은 <code>GuideFunctionTable</code> 안에 둡니다.
      (<code>{name}</code>)
    </GuideNote>
  );
}

/**
 * 함수의 파라미터 하나를 둔다. `GuideFunction` 안에 둔다.
 *
 * @param props 파라미터 속성
 * @param props.name 파라미터 이름
 * @param props.type 타입
 * @param props.defaultValue 기본값
 * @param props.children 설명
 */
export function GuideParam({ name }: GuideParamProps) {
  return (
    <GuideNote type="error">
      <code>GuideParam</code>은 <code>GuideFunction</code> 안에 둡니다. (
      <code>{name}</code>)
    </GuideNote>
  );
}

/**
 * 함수의 반환값을 둔다. `GuideFunction` 안에 둔다. 돌려주는 값이 없는 함수는 생략한다.
 *
 * @param props 반환값 속성
 * @param props.type 타입
 * @param props.children 설명
 */
export function GuideReturn({ type }: GuideReturnProps) {
  return (
    <GuideNote type="error">
      <code>GuideReturn</code>은 <code>GuideFunction</code> 안에 둡니다. (
      <code>{type}</code>)
    </GuideNote>
  );
}

/**
 * 함께 볼 같은 화면의 함수를 둔다. `GuideFunction` 안에 둔다.
 *
 * @param props 함께 보기 속성
 * @param props.children 함수 이름
 */
export function GuideSee({ children }: GuideSeeProps) {
  return (
    <GuideNote type="error">
      <code>GuideSee</code>는 <code>GuideFunction</code> 안에 둡니다. (
      <code>{children}</code>)
    </GuideNote>
  );
}

/** `SeeLink`의 props */
type SeeLinkProps = {
  /** 함께 볼 함수 이름 */
  name: string;

  /** 화면에 있는 바로가기 대상 이름 목록 */
  targetList: string[];
};

/**
 * 함께 볼 함수의 행으로 가는 버튼을 그린다. 화면에 없는 함수면 고칠 곳을 알린다.
 *
 * @param props 버튼 속성
 * @param props.name 함께 볼 함수 이름
 * @param props.targetList 화면에 있는 바로가기 대상 이름 목록
 */
function SeeLink({ name, targetList }: SeeLinkProps) {
  const target = getFunctionTarget(name);

  // 그린 뒤에 화면의 바로가기 대상과 비교함
  if (targetList.length > 0 && !targetList.includes(target)) {
    return (
      <span className="font-semibold text-danger-ink">없는 함수: {name}</span>
    );
  }

  return (
    <GuideLink target={target} variant="chip">
      {name}()
    </GuideLink>
  );
}
