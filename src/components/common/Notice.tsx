/**
 * 공통 안내 상자(`Notice`)를 정의한다.
 *
 * 화면 안에 늘 보이는 짧은 안내다. 잠깐 떴다 사라지는 알림은 `toast()`를 쓴다.
 */
import type { ReactNode } from "react";

/** `Notice`의 props */
type NoticeProps = {
  /** 안내 문구 */
  children: ReactNode;

  /** 배치(바깥 여백, 너비)에 쓸 클래스 */
  className?: string;
};

/**
 * 연한 강조 바탕의 안내 상자를 그린다. 문구가 바뀌면 화면 낭독기가 읽는다.
 *
 * @example
 * <Notice>다른 예약과 겹치지 않는 시간만 표시해요.</Notice>
 */
export function Notice({ children, className = "" }: NoticeProps) {
  return (
    <div
      role="status"
      className={`rounded-control bg-primary-soft/60 p-3.5 text-small text-primary-ink ${className}`}
    >
      {children}
    </div>
  );
}
