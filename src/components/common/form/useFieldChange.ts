/**
 * 폼 입력이 바뀐 값을 화면에 넘기는 훅과, `Form`이 받은 `onChange`를 입력에 알리는 context를 정의한다.
 * 오류 문구 요소의 id를 만드는 함수도 함께 둔다.
 *
 * 폼 입력 컴포넌트 안에서만 쓴다. 화면은 `Form`의 `onChange`와 입력의 `name`만 넘긴다.
 */
import { createContext, useContext } from "react";
import { IS_PROD } from "@/constants/env";

/**
 * `Form`의 `onChange`가 받는 함수의 모양.
 *
 * @param name 값이 바뀐 입력의 `name`
 * @param value 바뀐 값. 그 입력의 `value`와 같은 타입
 */
export type FormChangeType = (name: string, value: unknown) => void;

/** `Form`이 받은 `onChange`. `Form` 밖이거나 받지 않았으면 `undefined` */
export const FormChangeContext = createContext<FormChangeType | undefined>(
  undefined,
);

/**
 * 오류 문구 요소의 id를 만든다. 입력 요소의 `aria-describedby`에 넣는다.
 *
 * @param id 입력 요소의 id
 * @returns 오류 문구 요소의 id
 */
export function getFieldMessageId(id: string) {
  return `${id}-message`;
}

/**
 * 입력 요소의 `aria-describedby` 값을 만든다. 오류 문구와 화면이 넘긴 설명을 함께 가리킨다.
 *
 * @param id 입력 요소의 id
 * @param isMessageShown 입력 아래 문구(오류, 안내)를 보여주는지 여부
 * @param describedBy 화면이 넘긴 `aria-describedby`
 * @returns `aria-describedby` 값. 가리킬 것이 없으면 `undefined`
 */
export function getFieldDescribedBy(
  id: string,
  isMessageShown: boolean,
  describedBy: string | undefined,
) {
  const idList: string[] = [];

  // 문구가 보일 때만 가리킴. 비워 둔 문구 자리를 읽지 않게 함
  if (isMessageShown) idList.push(getFieldMessageId(id));

  // 화면이 따로 연결한 설명도 함께 읽게 함
  if (describedBy) idList.push(describedBy);

  return idList.length > 0 ? idList.join(" ") : undefined;
}

/**
 * 바뀐 값을 화면에 넘기는 함수를 만든다.
 *
 * 입력에 직접 준 `onChange`가 있으면 그것을 부르고, 없으면 감싼 `Form`의 `onChange`를 `name`과 함께 부른다.
 *
 * @param name 입력의 `name`
 * @param onChange 입력에 직접 준 `onChange`
 * @returns 바뀐 값을 받아 화면에 넘기는 함수
 */
export function useFieldChange<TValue>(
  name: string | undefined,
  onChange: ((value: TValue) => void) | undefined,
) {
  const formOnChange = useContext(FormChangeContext);

  /**
   * 바뀐 값을 화면에 넘긴다.
   *
   * @param value 바뀐 값
   */
  function sendChange(value: TValue) {
    // 입력에 직접 준 onChange가 먼저. 그 입력만 다르게 처리하려고 준 것
    if (onChange) {
      onChange(value);
      return;
    }

    // 받을 곳이 없는 입력 (읽기 전용으로만 쓰는 경우 등)
    if (!formOnChange) return;

    // name이 없으면 어느 칸인지 알릴 수 없어 값이 바뀌지 않으므로 운영이 아닐 때 콘솔에 알림
    if (!name) {
      if (!IS_PROD) {
        console.warn(
          "폼 입력에 name이 없어 Form의 onChange를 부르지 못했습니다. 입력에 name을 주세요.",
        );
      }
      return;
    }

    formOnChange(name, value);
  }

  return sendChange;
}
