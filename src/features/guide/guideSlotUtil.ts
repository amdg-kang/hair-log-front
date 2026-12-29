/**
 * 가이드 컴포넌트가 children에서 자기 자리에 넣을 가이드 컴포넌트(`GuideDescription`, `GuideProp` 등)을 골라내는 함수를 제공한다.
 *
 * 가이드 화면은 내용을 children으로 쓰고, 가이드 컴포넌트는 children을 읽어 정해진 자리에 그린다.
 * (예: 구역의 첫 `GuideDescription`은 제목 아래에, `GuideProp`은 표의 행으로)
 */
import { Children, Fragment, isValidElement } from "react";
import type { ElementType, ReactElement, ReactNode } from "react";

/**
 * children을 한 줄로 편다. Fragment(`<>…</>`)는 안의 자식으로 바꾼다.
 *
 * @param children 펼 children
 * @returns 자식 목록. 빈 값(`null`, `false` 등)은 뺌
 */
export function flattenChildren(children: ReactNode): ReactNode[] {
  const childList: ReactNode[] = [];

  for (const child of Children.toArray(children)) {
    // Fragment는 안의 자식을 같은 자리에 펼침
    if (
      isValidElement<{ children?: ReactNode }>(child) &&
      child.type === Fragment
    ) {
      childList.push(...flattenChildren(child.props.children));
    } else {
      childList.push(child);
    }
  }

  return childList;
}

/**
 * 자식이 그 가이드 컴포넌트인지 확인한다.
 *
 * @param child 자식
 * @param type 가이드 컴포넌트
 * @returns 그 가이드 컴포넌트면 `true`
 */
export function isSlot<P>(
  child: ReactNode,
  type: ElementType<P>,
): child is ReactElement<P> {
  return isValidElement(child) && child.type === type;
}

/**
 * children에서 그 가이드 컴포넌트를 모두 골라낸다.
 *
 * @param children 고를 children
 * @param type 골라낼 가이드 컴포넌트
 * @returns 골라낸 가이드 컴포넌트의 props 목록과 나머지 자식
 * - `slotList`: 골라낸 가이드 컴포넌트의 props 목록. 놓인 순서
 * - `restList`: 나머지 자식
 */
export function pickSlotList<P>(children: ReactNode, type: ElementType<P>) {
  const slotList: P[] = [];
  const restList: ReactNode[] = [];

  for (const child of flattenChildren(children)) {
    if (isSlot(child, type)) {
      slotList.push(child.props);
    } else {
      restList.push(child);
    }
  }

  return { slotList, restList };
}

/**
 * children의 첫 자식이 그 가이드 컴포넌트면 골라낸다. 제목 아래 설명(`GuideDescription`)처럼 맨 앞에만 두는 가이드 컴포넌트에 쓴다.
 *
 * 맨 앞이 아닌 곳의 같은 가이드 컴포넌트는 나머지에 남는다. 그 컴포넌트가 스스로 자리를 잘못 잡았다고 알린다.
 *
 * @param children 고를 children
 * @param type 골라낼 가이드 컴포넌트
 * @returns 첫 자식 가이드 컴포넌트의 props와 나머지 자식
 * - `slot`: 첫 자식 가이드 컴포넌트의 props. 첫 자식이 그 가이드 컴포넌트가 아니면 `undefined`
 * - `restList`: 나머지 자식
 */
export function pickFirstSlot<P>(children: ReactNode, type: ElementType<P>) {
  const childList = flattenChildren(children);
  const [first, ...restList] = childList;

  // 첫 자식이 그 가이드 컴포넌트가 아니면 고를 것이 없음
  if (!isSlot(first, type)) return { slot: undefined, restList: childList };

  return { slot: first.props, restList };
}
