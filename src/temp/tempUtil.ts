/**
 * 백엔드가 생기기 전에 목업 데이터를 공통 응답 모양으로 감싸는 함수를 제공한다. 백엔드가 연결되면 지운다.
 */
import type { ApiResponseType } from "@/api/axios";

/**
 * 목업 데이터를 성공한 공통 응답으로 감싼다.
 *
 * 서버 응답처럼 부를 때마다 새 값을 준다. 같은 객체를 주면 목업이 바뀌어도 화면이 다시 그려지지 않는다.
 *
 * @param data 목업 데이터
 * @returns 공통 응답. 성공 코드는 백엔드와 아직 정하지 않아 비워 둠
 */
export function toTempResponse<T>(data: T): ApiResponseType<T> {
  return { resCd: "", resMsg: "", success: true, data: structuredClone(data) };
}
