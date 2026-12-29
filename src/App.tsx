/**
 * 앱의 최상위 화면 컴포넌트를 정의한다.
 */
import { AutoRouter } from "@/router/AutoRouter";

/**
 * URL에 맞는 화면을 그린다.
 *
 * 라우트는 메뉴 데이터로 자동으로 만든다. 새 화면은 메뉴 데이터에 화면을 넣고 화면 파일을 만들면 연결된다.
 */
export function App() {
  return <AutoRouter />;
}
