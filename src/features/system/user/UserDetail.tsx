/**
 * 사용자 상세 화면(`/system/user/detail`)을 정의한다.
 *
 * 목록에서 `state`로 넘겨받은 사용자 번호로 화면을 연다.
 */
import { useLocation } from "react-router";
import { PageHeader } from "@/components/layout/PageHeader";
import InvalidAccess from "@/features/error/InvalidAccess";
import type { UserDetailStateType } from "@/features/system/user/userType";

/**
 * 사용자 상세 화면을 그린다.
 */
export default function UserDetail() {
  const state = useLocation().state as UserDetailStateType | null;

  // 주소를 직접 쳐서 들어오면 넘겨받은 번호가 없음
  if (!state?.userNo) return <InvalidAccess />;

  return (
    <section>
      <PageHeader />
      <p>사용자 번호: {state.userNo}</p>
    </section>
  );
}
