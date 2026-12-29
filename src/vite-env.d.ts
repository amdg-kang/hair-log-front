/**
 * 브라우저 코드에서 쓰는 환경 값(`import.meta.env`)의 타입을 정의한다.
 *
 * 환경 값을 추가하면 `.env.localhost`, `.env.dev`, `.env.prod`와 여기에 함께 추가한다.
 */
/// <reference types="vite/client" />

/** 브라우저 코드에서 쓰는 환경 값. `import.meta.env.VITE_XXX`로 읽음 */
interface ImportMetaEnv {
  /** 실행 환경: local(로컬) / dev(개발) / prod(운영) */
  readonly VITE_APP_ENV: "local" | "dev" | "prod";

  /** 프론트 접속 주소 */
  readonly VITE_APP_URL: string;

  /** 백엔드 API 기본 경로 */
  readonly VITE_API_URL: string;
}

/** `import.meta.env`가 위의 타입을 따르도록 하는 선언 */
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
