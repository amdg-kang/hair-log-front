/**
 * 넘겨받아야 할 값 없이 화면에 들어왔을 때 보여주는 에러 화면을 정의한다.
 *
 * 주소를 직접 입력하거나 북마크로 상세 화면에 들어오면, 앞 화면이 `state`로 넘겨주는 값(번호 등)이 없다.
 * 이때 화면이 이 컴포넌트를 그린다. 돌아갈 곳을 알 수 없으므로 목록으로 보내지 않는다.
 */
import { ErrorScreen } from "@/features/error/ErrorScreen";

/**
 * 잘못된 접근 화면을 그린다.
 *
 * @example
 * const state = useLocation().state as UserDetailStateType | null;
 *
 * // 주소를 직접 쳐서 들어오면 넘겨받은 값이 없음
 * if (!state?.userNo) return <InvalidAccess />;
 */
export default function InvalidAccess() {
  return (
    <ErrorScreen
      icon="shield-exclamation-point"
      tone="danger"
      code="INVALID ACCESS"
      title="잘못된 접근이에요"
      description="이 화면에 필요한 정보 없이 들어왔어요. 메뉴에서 다시 들어와 주세요."
    />
  );
}
