/**
 * 가이드 컴포넌트의 GuidePhone·GuideDeviceHead 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import {
  GuideBar,
  GuideDeviceHead,
  GuidePhone,
} from "@/features/guide/GuideArea";
import type { GuideDeviceType } from "@/features/guide/GuideExample";
// @guide-end

/**
 * PC·모바일을 고르는 줄과, 고른 기기의 그림을 그린다.
 */
export function GuidePhoneExample() {
  // @guide-start
  const [device, setDevice] = useState<GuideDeviceType>("mobile");
  // @guide-end

  return (
    // @guide-start
    <div className="flex flex-col gap-3">
      <GuideDeviceHead
        device={device}
        onChangeDevice={setDevice}
        className="mb-1"
      >
        기기를 고르면 그림이 바뀝니다.
      </GuideDeviceHead>

      {/* 모바일은 휴대폰 틀, PC는 넓은 상자 */}
      {device === "mobile" ? (
        <GuidePhone className="h-60">
          <div className="flex flex-col gap-2 p-3">
            <GuideBar className="w-3/5" />
            <GuideBar />
          </div>
        </GuidePhone>
      ) : (
        <div className="flex h-40 flex-col gap-2 rounded-2xl border border-border-strong bg-surface p-3">
          <GuideBar className="w-2/5" />
          <GuideBar />
        </div>
      )}
    </div>
    // @guide-end
  );
}
