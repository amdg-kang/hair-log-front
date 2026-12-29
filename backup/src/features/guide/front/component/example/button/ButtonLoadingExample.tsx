/**
 * Button 가이드의 처리 중(loading) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Button } from "@/components/common/Button";
// @guide-end

/**
 * 누르면 잠깐 처리 중이 되는 저장 버튼을 그린다.
 */
export function ButtonLoadingExample() {
  // @guide-start
  const [loading, setLoading] = useState(false);

  /**
   * 저장 버튼을 누르면 1.5초 동안 처리 중으로 둔다.
   */
  function handleSave() {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  }
  // @guide-end

  return (
    // @guide-start
    <Button action="save" loading={loading} onClick={handleSave}>
      저장
    </Button>
    // @guide-end
  );
}
