/**
 * 정의되지 않은 URL로 들어왔을 때 보여주는 404 화면을 정의한다.
 */
import { ErrorScreen } from "@/features/error/ErrorScreen";

/**
 * 404 화면을 그린다.
 */
export default function NotFound() {
  return (
    <ErrorScreen
      icon="map-pin-off"
      tone="primary"
      code="404"
      title="페이지를 찾을 수 없어요"
      description="주소가 바뀌었거나 없는 페이지예요. 주소를 다시 확인하거나 메뉴에서 찾아 주세요."
    />
  );
}
