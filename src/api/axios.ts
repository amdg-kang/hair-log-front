/**
 * 백엔드 API를 호출하는 공통 래퍼(`axios`)를 제공한다.
 *
 * 모든 API 호출은 이것을 거친다. 로딩 표시, 공통 에러 알림, 응답 모양 통일을 여기서 처리한다.
 */
import axiosLibrary from "axios";
import type { AxiosRequestConfig } from "axios";
import { alertLayer } from "@/components/common/layerModal/layerModalStore";
import { loadingbar } from "@/components/common/loadingBar/loadingBarStore";
import type { PagingType } from "@/components/common/paging/pagingType";

/** `axios.get()` 등에 넘기는 옵션. axios 옵션에 공통 옵션을 더한 것 */
export type ApiOptions = Omit<
  AxiosRequestConfig,
  "url" | "method" | "data" | "params"
> & {
  /** 요청하는 동안 화면을 잠그는 로딩 표시 여부. 기본 `true` */
  loading?: boolean;

  /** 로딩 스피너 아래에 보여줄 문구. 오래 걸리는 요청에 씀 (예: `엑셀을 올리는 중입니다.`) */
  loadingMessage?: string;

  /**
   * 공통 에러 처리 여부. 기본 `true`.
   *
   * `true`면 실패 시 알림을 띄우고 이후 처리를 멈춤. `false`면 실패 응답을 그대로 돌려줌
   */
  error?: boolean;

  /**
   * 페이징 정보. 목록 조회(`axios.post`)에만 씀.
   *
   * 응답의 `paging`을 그대로 넘겨도 됨. `total`을 뺀 값을 본문의 `_paging`으로 보냄.
   * 업무 항목과 이름이 겹치지 않도록 `_`를 붙임. 빈 객체(`{}`)를 넘기면 1페이지, 10행, 10페이지씩으로 조회
   */
  paging?: Partial<PagingType>;
};

/**
 * 공통 응답. `success`로 성공과 실패를 구분.
 *
 * 실패면 `data`는 실제로 `null`이지만 타입은 `T`로 둠. `error: false`로 부르면 `success`를 먼저 확인
 */
export type ApiResponseType<T> = {
  /** 응답 코드. 서버가 주지 않은 실패는 HTTP 상태 코드, `TIMEOUT`, `NETWORK`, `INVALID_RESPONSE` */
  resCd: string;

  /** 응답 메시지. 실패면 사용자에게 보여줄 메시지 */
  resMsg: string;

  /** 성공 여부 */
  success: boolean;

  /** API 데이터. 실패면 `null` */
  data: T;

  /** 페이징 정보. 목록 조회에만 있음. `Grid`·`Paging`에 그대로 넘김 */
  paging?: PagingType;
};

/** HTTP 메서드 */
type HttpMethodType = "get" | "post" | "put" | "delete";

/** 응답을 기다리는 시간(ms). 5분. 더 오래 걸리는 요청만 `options.timeout`으로 늘림 */
const TIMEOUT = 5 * 60 * 1000;

/** `options.paging`에서 빠진 값을 채울 기본값. 서버가 채우는 `total`은 뺌 */
const DEFAULT_PAGING: Omit<PagingType, "total"> = {
  /** 조회할 페이지 번호 */
  pageNo: 1,

  /** 한 페이지의 행 수 */
  pageSize: 10,

  /** 한 그룹에 보여줄 페이지 번호 수 */
  pageGroupSize: 10,
};

/**
 * 공통 에러 처리가 알림을 띄운 뒤 이후 처리를 멈추려고 던지는 에러.
 *
 * 브라우저 콘솔에 찍히지 않음. 화면에서 따로 처리하지 않아도 됨
 */
export class ApiStopError extends Error {
  name = "ApiStopError";
}

/** 기본 주소와 시간 제한을 정한 axios 인스턴스 */
const instance = axiosLibrary.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: TIMEOUT,
  headers: { Accept: "application/json" },
});

// 모든 요청에 공통으로 붙일 값. 인증 방식이 정해지면 여기서 인증 정보를 붙임
instance.interceptors.request.use((config) => config);

/** 에러 알림이 떠 있는지 여부. 여러 요청이 함께 실패해도 알림을 하나만 띄우는 데 씀 */
let isErrorAlertOpen = false;

/**
 * 처리되지 않은 에러 중 공통에서 처리한 것만 브라우저 콘솔 출력을 막는다.
 *
 * @param event 처리되지 않은 Promise 거절 이벤트
 * @param event.reason 던져진 에러
 */
function handleUnhandledRejection(event: PromiseRejectionEvent) {
  // 공통에서 알림까지 띄운 에러만 막음. 화면 코드의 진짜 버그는 그대로 찍힘
  if (event.reason instanceof ApiStopError) event.preventDefault();
}

window.addEventListener("unhandledrejection", handleUnhandledRejection);

// 개발 서버에서 이 파일을 고치면 모듈이 다시 실행됨. 이벤트가 두 번 등록되지 않게 예전 것을 뺌
import.meta.hot?.dispose(() => {
  window.removeEventListener("unhandledrejection", handleUnhandledRejection);
});

/**
 * 에러 알림을 띄운다. 이미 떠 있으면 띄우지 않는다.
 *
 * @param message 알림 본문
 */
async function openErrorAlert(message: string) {
  // 여러 요청이 동시에 실패한 경우. 알림이 쌓이지 않게 첫 알림만 보여줌
  if (isErrorAlertOpen) return;

  isErrorAlertOpen = true;
  await alertLayer(message, { type: "W" });
  isErrorAlertOpen = false;
}

/**
 * 서버가 보낸 본문이 공통 응답 모양인지 확인한다.
 *
 * @param value 서버가 보낸 본문
 * @returns 공통 응답 모양이면 `true`
 */
function isApiResponse(value: unknown): value is ApiResponseType<unknown> {
  // HTML 에러 페이지나 빈 본문처럼 객체가 아닌 경우
  if (typeof value !== "object" || value === null) return false;

  return "success" in value && typeof value.success === "boolean";
}

/**
 * 실패 응답을 만든다.
 *
 * @param resCd 응답 코드
 * @param resMsg 사용자에게 보여줄 메시지
 * @returns 실패 응답
 */
function buildFailureResponse<T>(
  resCd: string,
  resMsg: string,
): ApiResponseType<T> {
  // 실패에는 데이터가 없음. 응답 타입을 하나로 두어 data의 타입이 T이므로 null을 T로 맞춤
  return { resCd, resMsg, success: false, data: null as T };
}

/**
 * axios가 던진 에러를 실패 응답으로 바꾼다.
 *
 * @param error 요청 중에 던져진 에러
 * @returns 실패 응답
 * @throws axios 에러가 아닐 때. 코드의 버그이므로 바꾸지 않고 그대로 던짐
 */
function toFailureResponse<T>(error: unknown) {
  // 요청과 상관없는 에러. 숨기지 않고 콘솔에 찍히게 함
  if (!axiosLibrary.isAxiosError(error)) throw error;

  // 시간 초과. 브라우저와 axios 버전에 따라 코드가 둘 중 하나로 옴
  const isTimeout = error.code === "ECONNABORTED" || error.code === "ETIMEDOUT";

  if (isTimeout) {
    return buildFailureResponse<T>(
      "TIMEOUT",
      "응답 시간이 초과되었습니다. 잠시 후 다시 시도해 주세요.",
    );
  }

  // 응답이 없음. 네트워크가 끊겼거나 서버가 꺼진 경우
  if (!error.response) {
    return buildFailureResponse<T>(
      "NETWORK",
      "서버에 연결할 수 없습니다. 네트워크 상태를 확인해 주세요.",
    );
  }

  const body: unknown = error.response.data;

  // HTTP 에러지만 서버가 공통 응답 모양으로 메시지를 보낸 경우. 서버의 코드와 메시지를 씀
  if (isApiResponse(body)) {
    return buildFailureResponse<T>(body.resCd, body.resMsg);
  }

  // 401(로그인 필요)은 인증 방식이 정해지면 알림 대신 로그인 화면으로 보냄
  const status = String(error.response.status);

  return buildFailureResponse<T>(
    status,
    `요청을 처리하지 못했습니다. (HTTP ${status})`,
  );
}

/**
 * 요청 본문을 만든다. 페이징 정보가 있으면 빠진 값을 기본값으로 채워 `_paging`으로 붙인다.
 *
 * 전체 건수(`total`)는 서버가 채우는 값이라 보내지 않는다.
 *
 * @param data 화면에서 넘긴 데이터
 * @param paging 페이징 정보
 * @param paging.pageNo 조회할 페이지 번호. 기본 `1`
 * @param paging.pageSize 한 페이지의 행 수. 기본 `10`
 * @param paging.pageGroupSize 한 그룹에 보여줄 페이지 번호 수. 기본 `10`
 * @param paging.total 전체 건수. 보내지 않음
 * @returns 서버로 보낼 본문
 */
function buildRequestBody(data?: object, paging?: Partial<PagingType>) {
  // 목록 조회가 아니면 받은 데이터를 그대로 보냄
  if (paging === undefined) return data;

  const requestPaging = {
    pageNo: paging.pageNo ?? DEFAULT_PAGING.pageNo,
    pageSize: paging.pageSize ?? DEFAULT_PAGING.pageSize,
    pageGroupSize: paging.pageGroupSize ?? DEFAULT_PAGING.pageGroupSize,
  };

  return { ...data, _paging: requestPaging };
}

/**
 * 서버에 요청을 보내고, 결과를 공통 응답 모양으로 돌려준다.
 *
 * 실패해도 던지지 않고 실패 응답을 돌려준다.
 *
 * @param method HTTP 메서드
 * @param url 요청 경로 (예: `/system/user/list`)
 * @param data 보낼 데이터
 * @param paging 페이징 정보
 * @param axiosConfig axios 옵션
 * @returns 공통 응답
 * @throws {ApiStopError} 요청이 취소되었을 때. `AbortController`로 취소한 경우 등
 */
async function sendRequest<T>(
  method: HttpMethodType,
  url: string,
  data: object | undefined,
  paging: Partial<PagingType> | undefined,
  axiosConfig: AxiosRequestConfig,
): Promise<ApiResponseType<T>> {
  const requestConfig: AxiosRequestConfig = { ...axiosConfig, method, url };

  // GET은 본문이 없으므로 데이터를 쿼리스트링으로 보냄
  if (method === "get") {
    requestConfig.params = data;
  } else {
    requestConfig.data = buildRequestBody(data, paging);
  }

  try {
    const axiosResponse = await instance.request<unknown>(requestConfig);
    const body = axiosResponse.data;

    // 200이지만 공통 응답 모양이 아님. 백엔드가 아닌 곳(프록시 등)의 응답이거나 백엔드의 약속 위반
    if (!isApiResponse(body)) {
      // 원인을 찾을 수 있게 요청과 받은 본문을 콘솔에 남김
      console.error("공통 응답 모양이 아닌 응답", { method, url }, body);

      return buildFailureResponse<T>(
        "INVALID_RESPONSE",
        "서버 응답을 처리하지 못했습니다.",
      );
    }

    // 데이터의 실제 모양은 API마다 다르고 확인할 수 없음. 호출할 때 지정한 타입을 믿음
    return body as ApiResponseType<T>;
  } catch (error) {
    // 취소는 실패가 아님. 알림 없이 이후 처리만 멈춤
    if (axiosLibrary.isCancel(error)) {
      throw new ApiStopError("요청을 취소했습니다.");
    }

    // HTTP 에러(4xx·5xx). 알림에는 상태 코드만 나오므로 원인을 찾을 수 있게 요청과 서버 본문을 콘솔에 남김
    // 업무 에러(200 + success: false)는 여기로 오지 않으므로 콘솔에 찍히지 않음
    if (axiosLibrary.isAxiosError(error) && error.response) {
      console.error(
        "HTTP 요청 실패",
        { method, url, status: error.response.status },
        error.response.data,
      );
    }

    return toFailureResponse<T>(error);
  }
}

/**
 * 로딩 표시와 공통 에러 처리를 하며 요청을 보낸다.
 *
 * @param method HTTP 메서드
 * @param url 요청 경로 (예: `/system/user/list`)
 * @param data 보낼 데이터. GET은 쿼리스트링, 나머지는 본문
 * @param options 옵션
 * @param options.loading 로딩 표시 여부. 기본 `true`
 * @param options.loadingMessage 로딩 스피너 아래에 보여줄 문구
 * @param options.error 공통 에러 처리 여부. 기본 `true`
 * @param options.paging 페이징 정보. GET에는 넘길 수 없음
 * @param options.paging.pageNo 조회할 페이지 번호. 기본 `1`
 * @param options.paging.pageSize 한 페이지의 행 수. 기본 `10`
 * @param options.paging.pageGroupSize 한 그룹에 보여줄 페이지 번호 수. 기본 `10`
 * @param options.paging.total 전체 건수. 보내지 않음
 * @returns 공통 응답. `error`가 `true`면 성공 응답만 돌려줌. `error`가 `false`면 실패 응답도 돌려줌
 * @throws {ApiStopError} `error`가 `true`이고 실패했을 때. 알림을 띄운 뒤 던짐
 * @throws GET에 `paging`을 넘겼을 때
 */
async function request<T>(
  method: HttpMethodType,
  url: string,
  data?: object,
  options: ApiOptions = {},
) {
  const {
    loading = true,
    loadingMessage,
    error = true,
    paging,
    ...axiosConfig
  } = options;

  // GET은 데이터를 쿼리스트링으로 보내서 `_paging` 객체를 실을 수 없음. 목록 조회는 post로 함
  if (method === "get" && paging !== undefined) {
    throw new Error(
      "axios.get에는 options.paging을 넘길 수 없습니다. 목록 조회는 axios.post를 씁니다.",
    );
  }

  // 로딩을 켰으면 끌 때 쓸 id를 받아 둠
  const loadingId = loading
    ? loadingbar(true, { message: loadingMessage })
    : undefined;
  let response: ApiResponseType<T>;

  try {
    response = await sendRequest<T>(method, url, data, paging, axiosConfig);
  } finally {
    // 성공, 실패, 취소와 상관없이 로딩을 끔
    if (loadingId !== undefined) loadingbar(false, { id: loadingId });
  }

  // 성공했거나, 화면이 직접 실패를 처리하기로 한 경우(`error: false`)
  if (response.success || !error) return response;

  // 알림이 닫히기를 기다리지 않고 바로 멈춤
  void openErrorAlert(response.resMsg);
  throw new ApiStopError(response.resMsg);
}

/**
 * 조회 (GET). `data`는 쿼리스트링으로 보낸다.
 *
 * @param url 요청 경로
 * @param data 조회 조건
 * @param options 옵션
 * @returns 공통 응답
 */
function requestGet<T>(url: string, data?: object, options?: ApiOptions) {
  return request<T>("get", url, data, options);
}

/**
 * 등록·목록 조회 (POST). `data`는 본문으로 보낸다.
 *
 * @param url 요청 경로
 * @param data 보낼 데이터
 * @param options 옵션
 * @returns 공통 응답
 */
function requestPost<T>(url: string, data?: object, options?: ApiOptions) {
  return request<T>("post", url, data, options);
}

/**
 * 수정 (PUT). `data`는 본문으로 보낸다.
 *
 * @param url 요청 경로
 * @param data 보낼 데이터
 * @param options 옵션
 * @returns 공통 응답
 */
function requestPut<T>(url: string, data?: object, options?: ApiOptions) {
  return request<T>("put", url, data, options);
}

/**
 * 삭제 (DELETE). `data`는 본문으로 보낸다.
 *
 * @param url 요청 경로
 * @param data 보낼 데이터
 * @param options 옵션
 * @returns 공통 응답
 */
function requestDelete<T>(url: string, data?: object, options?: ApiOptions) {
  return request<T>("delete", url, data, options);
}

/**
 * 백엔드 API 호출. 화면과 `xxxApi.ts`에서는 axios 라이브러리나 `fetch` 대신 이것을 쓴다.
 *
 * 모두 `(url, data, options)`를 받는다. `<T>`에는 응답의 `data` 타입을 지정한다.
 *
 * @example
 * // 조회. 실패하면 알림을 띄우고 멈추므로 성공만 처리
 * const res = await axios.get<UserType>("/system/user/detail", { userNo: 15 });
 * setUser(res.data);
 *
 * // 목록 조회. 페이징은 options.paging으로. 응답의 paging을 그대로 다시 넘겨도 됨
 * axios
 *   .post<UserType[]>("/system/user/list", filter, { paging: { pageNo: 1, pageSize: 20 } })
 *   .then((res) => setUserList(res.data));
 *
 * // 실패를 화면에서 직접 처리. 실패면 data가 null이므로 success를 먼저 확인
 * const res = await axios.post("/system/user", form, { error: false });
 * if (!res.success) {
 *   setFieldError(res.resMsg);
 *   return;
 * }
 */
export const axios = {
  get: requestGet,

  post: requestPost,

  put: requestPut,

  delete: requestDelete,
};
