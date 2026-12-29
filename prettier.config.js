/** @file VS Code 저장과 명령줄 포맷 결과를 맞추는 Prettier 설정. */

/**
 * Prettier 기본 규칙을 그대로 사용한다.
 * VS Code Prettier 확장은 front/node_modules의 prettier와 이 설정을 우선 사용하므로
 * 편집기 저장과 npx prettier --write 결과가 같다.
 *
 * @type {import("prettier").Config}
 */
const config = {};

export default config;
