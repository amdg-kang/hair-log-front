/**
 * 앱의 시작점. `index.html`의 `#root`에 React 앱을 그린다.
 *
 * 앱 전체에 필요한 Provider(라우터)와 공통 컴포넌트를 여기서 감싼다.
 */
// 전역 CSS는 다른 파일보다 먼저 가져옴. 화면 틀의 상태(layoutStore)가 처음 실행될 때 CSS 변수(PC 기준 폭)를 읽기 때문
import "@/styles/global.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "@/App";
import { LayerModal } from "@/components/common/layerModal/LayerModal";
import { LoadingBar } from "@/components/common/loadingBar/LoadingBar";
import { Toast } from "@/components/common/toast/Toast";

// index.html에 #root가 항상 있으므로 null이 아니라고 단언(!)
const rootElement = document.getElementById("root")!;

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>

    {/* 알림창, 확인창, 업무 팝업. alertLayer(), confirmLayer(), popupLayer()로 엶 */}
    <LayerModal />

    {/* 로딩 표시. loadingbar()로 켜고 끔 */}
    <LoadingBar />

    {/* 토스트. toast()로 띄움 */}
    <Toast />
  </StrictMode>,
);
