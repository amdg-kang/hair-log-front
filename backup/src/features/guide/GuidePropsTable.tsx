/**
 * 가이드의 props 표(`GuidePropsTable`)와 그 행(`GuideProp`)을 정의한다.
 *
 * 표 제목은 목차의 2단계 항목(`prop-<컴포넌트>`)이 된다.
 * 행마다 바로가기 대상(`prop-<컴포넌트>-<이름>`)이 붙고, 예제 칸에서 그 prop을 쓰는 예제로 옮겨 간다.
 * 예제 카드는 자기를 가리키는 행으로 가는 prop 버튼을 자동으로 붙인다. 링크는 행의 `example`에만 적는다.
 * `Grid`는 `<tbody>` 바로 아래의 `<tr>`만 행으로 그리므로, 표가 `GuideProp`의 내용을 읽어 `<tr>`을 직접 만든다.
 */
import type { ReactNode } from "react";
import { Badge } from "@/components/common/Badge";
import { Grid } from "@/components/common/Grid";
import { useComponentSection } from "@/features/guide/GuideComponentPage";
import {
  DESCRIPTION_CLASS,
  GUIDE_EXAMPLE_ATTR,
  GUIDE_LINK_LABEL_ATTR,
  GUIDE_TARGET_ATTR,
  GuideDescription,
  GuideTitle,
  HEADING_CLASS,
} from "@/features/guide/GuidePage";
import { GuideNote } from "@/features/guide/GuideTable";
import { GuideExampleCell } from "@/features/guide/GuideExampleCell";
import { pickFirstSlot, pickSlotList } from "@/features/guide/guideSlotUtil";

/** `GuidePropsTable`의 props */
type GuidePropsTableProps = {
  /** 컴포넌트 이름. 표 제목과 바로가기 대상 이름이 됨. `GuideComponentSection` 안에서는 생략 */
  component?: string;

  /** 설명(`GuideDescription`, 첫 번째 자식)과 행들(`GuideProp`) */
  children: ReactNode;
};

/** `GuideProp`의 props */
type GuidePropProps = {
  /** prop 이름 */
  name: string;

  /** 타입 (예: `"line" | "fill"`) */
  type: string;

  /** 기본값. 없으면 `—` */
  defaultValue?: string;

  /** 꼭 넘겨야 하는지 여부 */
  required?: boolean;

  /**
   * 이 prop을 쓰는 예제의 파일 이름 (예: `ButtonSizeExample`). 여럿이면 배열. 표에는 그 예제의 제목이 보임.
   *
   * 모든 prop에 예제가 있어야 하므로 필수
   */
  example: string | string[];

  /** 설명 */
  children: ReactNode;
};

/**
 * 컴포넌트의 props를 이름, 타입, 기본값, 설명, 예제 바로가기로 보여준다. 행은 `GuideProp`으로 넣는다.
 *
 * `GuideComponentSection` 안에서는 `component`를 생략하고, 제목은 `Props`가 된다.
 *
 * @param props 표 속성
 * @param props.component 컴포넌트 이름
 * @param props.children 설명과 행들
 *
 * @example
 * <GuidePropsTable component="Button">
 *   <GuideProp name="size" type='"sm" | "md"' defaultValue='"md"' example="ButtonSizeExample">
 *     버튼 높이
 *   </GuideProp>
 * </GuidePropsTable>
 */
export function GuidePropsTable({
  component: componentProp,
  children,
}: GuidePropsTableProps) {
  const sectionComponent = useComponentSection();
  const component = componentProp ?? sectionComponent;
  const title = componentProp ? componentProp : "Props";
  const { slot: description, restList } = pickFirstSlot(
    children,
    GuideDescription,
  );
  const { slotList: propList, restList: otherList } = pickSlotList(
    restList,
    GuideProp,
  );

  return (
    <div className="flex flex-col gap-2.5">
      <GuideTitle
        target={`prop-${component}`}
        level={2}
        title={title}
        className={HEADING_CLASS}
      />

      {description && (
        <div className={DESCRIPTION_CLASS}>{description.children}</div>
      )}

      {/* 컴포넌트 이름이 없으면 바로가기 대상을 만들 수 없음 */}
      {component === "" && (
        <GuideNote type="error">
          <code>GuidePropsTable</code>에 <code>component</code>를 적거나{" "}
          <code>GuideComponentSection</code> 안에 둡니다.
        </GuideNote>
      )}

      {/* 행이 아닌 것은 표 밖에 그대로 그림. 자리를 잘못 잡은 가이드 컴포넌트가 스스로 알림 */}
      {otherList}

      <Grid title={`${title} props`} showTitle={false} wrap>
        <table className="min-w-180">
          <thead>
            <tr>
              <th scope="col">이름</th>
              <th scope="col">타입</th>
              <th scope="col">기본</th>
              <th scope="col">설명</th>
              <th scope="col">예제</th>
            </tr>
          </thead>
          <tbody>
            {propList.map((prop) => {
              const rowProps = {
                [GUIDE_TARGET_ATTR]: `prop-${component}-${prop.name}`,
                [GUIDE_EXAMPLE_ATTR]: [prop.example].flat().join(" "),
                [GUIDE_LINK_LABEL_ATTR]: prop.name,
              };

              return (
                <tr
                  key={prop.name}
                  {...rowProps}
                  className="scroll-mt-32 lg:scroll-mt-48"
                >
                  <td className="whitespace-nowrap">
                    <span className="flex items-center gap-1.5">
                      <code className="font-semibold text-primary-ink">
                        {prop.name}
                      </code>
                      {prop.required && <Badge color="danger">필수</Badge>}
                    </span>
                  </td>
                  <td className="font-mono text-xs text-violet-ink">
                    {prop.type}
                  </td>
                  <td className="font-mono text-xs whitespace-nowrap">
                    {prop.defaultValue ?? "—"}
                  </td>
                  <td>{prop.children}</td>
                  <td className="whitespace-nowrap">
                    <GuideExampleCell example={prop.example} />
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
 * props 표의 행 하나를 둔다. `GuidePropsTable` 안에 두면 표가 행으로 그린다.
 *
 * 표 밖에 두면 그 자리에 고칠 곳을 알린다.
 *
 * @param props 행 속성
 * @param props.name prop 이름
 * @param props.type 타입
 * @param props.defaultValue 기본값
 * @param props.required 꼭 넘겨야 하는지 여부
 * @param props.example 이 prop을 쓰는 예제의 파일 이름
 * @param props.children 설명
 */
export function GuideProp({ name }: GuidePropProps) {
  return (
    <GuideNote type="error">
      <code>GuideProp</code>은 <code>GuidePropsTable</code> 안에 둡니다. (
      <code>{name}</code>)
    </GuideNote>
  );
}
