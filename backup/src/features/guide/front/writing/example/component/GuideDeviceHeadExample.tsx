/**
 * 가이드 컴포넌트의 GuideDeviceHead 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { GuideDeviceHead } from "@/features/guide/GuideArea";
import type { GuideDeviceType } from "@/features/guide/GuideExample";
// @guide-end

/**
 * 설명과 PC·모바일 고르기를 한 줄에 그리고, 고른 기기를 보여준다.
 */
export function GuideDeviceHeadExample() {
  // @guide-start
  const [device, setDevice] = useState<GuideDeviceType>("pc");
  // @guide-end

  return (
    <div className="flex flex-col gap-2">
      {/* @guide-start */}
      <GuideDeviceHead device={device} onChangeDevice={setDevice}>
        PC와 모바일은 틀이 다릅니다.
      </GuideDeviceHead>

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        device: <code>{device}</code>
      </p>
    </div>
  );
}
