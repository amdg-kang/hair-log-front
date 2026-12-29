import fs from "node:fs";
import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type ServerOptions } from "vite";

/**
 * 실행할 수 있는 환경(mode) 목록. `--mode`로 지정하고, 환경 파일은 `.env.<mode>`다.
 *
 * | mode        | 환경      | 명령                 | 환경 파일        | 결과물      |
 * | ----------- | --------- | -------------------- | ---------------- | ----------- |
 * | `localhost` | 로컬 개발 | `npm run dev`        | `.env.localhost` |             |
 * | `dev`       | 개발 서버 | `npm run build:dev`  | `.env.dev`       | `dist/dev`  |
 * | `prod`      | 운영 서버 | `npm run build:prod` | `.env.prod`      | `dist/prod` |
 *
 * `local`은 쓰지 않는다. `.env.local`은 Vite가 모든 환경에서 읽는 개인 설정용 파일이다.
 */
const MODES = ["localhost", "dev", "prod"];

/** 로컬 HTTPS 인증서 파일. mkcert로 PC마다 만들고 저장소에 올리지 않는다. */
const CERT_FILE = "certs/local.hair-log.kr.pem";

/** 로컬 HTTPS 인증서의 개인 키 파일 */
const KEY_FILE = "certs/local.hair-log.kr-key.pem";

/**
 * 로컬 개발 서버(HTTPS) 설정을 만든다.
 *
 * @param env 환경 파일에서 읽은 값
 * @returns Vite의 `server` 설정
 * @throws 인증서 파일이 없을 때
 */
function buildLocalServer(env: Record<string, string>): ServerOptions {
  const hasCert = fs.existsSync(CERT_FILE) && fs.existsSync(KEY_FILE);

  // 인증서 없이는 HTTPS 서버를 띄울 수 없다. 만드는 방법을 알려주고 멈춘다
  if (!hasCert) {
    throw new Error(
      `로컬 인증서가 없습니다. README 의 "로컬 HTTPS 설정"을 참고해 ${CERT_FILE} 를 생성하세요.`,
    );
  }

  return {
    host: env.DEV_SERVER_HOST,
    port: Number(env.DEV_SERVER_PORT),
    // 포트가 이미 쓰이고 있으면 다른 포트로 넘어가지 않고 에러를 낸다
    strictPort: true,
    // 서버가 뜨면 브라우저를 자동으로 연다
    open: env.VITE_APP_URL,
    allowedHosts: [env.DEV_SERVER_HOST],
    https: {
      cert: fs.readFileSync(CERT_FILE),
      key: fs.readFileSync(KEY_FILE),
    },
    // 개발 중 /api 요청을 백엔드로 전달한다 (CORS 회피)
    proxy: {
      "/api": {
        target: env.API_PROXY_TARGET,
        changeOrigin: true,
      },
    },
  };
}

/**
 * Vite 설정.
 *
 * `mode`는 `--mode` 값이고, `command`는 개발 서버면 `serve`, 빌드면 `build`다.
 */
export default defineConfig(({ mode, command }) => {
  // --mode 없이 실행했거나 오타가 난 경우다. 엉뚱한 환경으로 빌드되지 않게 멈춘다
  if (!MODES.includes(mode)) {
    throw new Error(
      `알 수 없는 mode: "${mode}". ${MODES.join(" | ")} 중 하나여야 합니다. (npm run dev / build:dev / build:prod 로 실행하세요)`,
    );
  }

  // 세 번째 인자 "": VITE_ 접두사가 없는 값까지 읽는다.
  // 접두사가 없는 값은 이 설정 파일에서만 쓰이고 브라우저에 노출되지 않는다
  const env = loadEnv(mode, process.cwd(), "");

  // 개발 서버 설정은 로컬에서 개발 서버를 띄울 때만 필요하다. 빌드할 때는 인증서가 없어도 된다
  const isLocalServe = command === "serve" && mode === "localhost";

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        // import 경로의 "@/"를 src/로 바꾼다
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    server: isLocalServe ? buildLocalServer(env) : undefined,
    build: {
      // 환경마다 결과물 폴더를 나눈다: dist/dev, dist/prod
      outDir: `dist/${mode}`,
    },
  };
});
