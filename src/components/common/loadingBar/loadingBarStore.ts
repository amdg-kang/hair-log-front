/**
 * 화면 전체를 잠그는 로딩 표시의 상태와, 이를 켜고 끄는 `loadingbar()`를 제공한다.
 */
import { create } from "zustand";

/** `loadingbar()`에 넘기는 옵션 */
type LoadingOptions = {
  /** 끝낼 작업의 id. 끌 때(`show`가 `false`) 필수 */
  id?: string;

  /** 스피너 아래에 보여줄 문구. 켤 때만 사용 */
  message?: string;
};

/** 로딩 표시의 상태 */
type LoadingBarState = {
  /** 진행 중인 작업. 키는 작업 id, 값은 그 작업의 문구(없으면 빈 문자열) */
  taskMap: Record<string, string>;

  /** 화면 잠금 여부 */
  isBlocking: boolean;

  /** 스피너 표시 여부 */
  isVisible: boolean;

  /** 지금 보여줄 문구. 없으면 빈 문자열 */
  message: string;
};

/**
 * 스피너를 보여주기까지 기다리는 시간(ms).
 *
 * 이보다 빨리 끝나는 작업은 화면만 잠그고 스피너는 보여주지 않음
 */
const SHOW_DELAY = 200;

/**
 * 마지막 작업이 끝난 뒤 닫기까지 기다리는 시간(ms).
 *
 * 연달아 오는 요청 사이의 깜빡임 방지
 */
const HIDE_DELAY = 150;

/** 스피너 표시를 예약한 타이머. 예약이 없으면 `undefined` */
let showTimer: ReturnType<typeof setTimeout> | undefined;

/** 닫기를 예약한 타이머. 예약이 없으면 `undefined` */
let hideTimer: ReturnType<typeof setTimeout> | undefined;

/**
 * 로딩 표시의 상태. `LoadingBar` 컴포넌트가 읽음.
 *
 * 화면에서는 이 store를 직접 쓰지 않고 `loadingbar()`를 사용.
 */
export const useLoadingBarStore = create<LoadingBarState>(() => ({
  taskMap: {},
  isBlocking: false,
  isVisible: false,
  message: "",
}));

/**
 * 진행 중인 작업의 문구 중 가장 나중에 등록된 것을 찾는다.
 *
 * @param taskMap 진행 중인 작업. 키는 작업 id, 값은 그 작업의 문구(없으면 빈 문자열)
 * @returns 가장 나중에 등록된 문구. 문구가 있는 작업이 없으면 빈 문자열
 */
function findLatestMessage(taskMap: Record<string, string>) {
  const messageList = Object.values(taskMap).filter(
    (message) => message !== "",
  );

  return messageList.at(-1) ?? "";
}

/**
 * 새 작업을 등록하고 화면을 잠근다.
 *
 * @param message 스피너 아래에 보여줄 문구
 * @returns 등록한 작업의 id
 */
function openLoading(message = "") {
  const id = crypto.randomUUID();

  // 닫기를 기다리던 중이면 취소. 연달아 오는 요청 사이에 화면이 풀리지 않음
  clearTimeout(hideTimer);
  hideTimer = undefined;

  const { taskMap, isVisible } = useLoadingBarStore.getState();
  const nextTaskMap = { ...taskMap, [id]: message.trim() };

  useLoadingBarStore.setState({
    taskMap: nextTaskMap,
    isBlocking: true,
    message: findLatestMessage(nextTaskMap),
  });

  // 스피너가 이미 보이거나 표시를 예약해 둔 상태면 다시 예약하지 않음
  const shouldReserveShow = !isVisible && showTimer === undefined;

  // 화면은 바로 잠그고, 스피너는 SHOW_DELAY 뒤에도 작업이 남아 있을 때만 표시
  if (shouldReserveShow) {
    showTimer = setTimeout(() => {
      showTimer = undefined;
      useLoadingBarStore.setState({ isVisible: true });
    }, SHOW_DELAY);
  }

  return id;
}

/**
 * 작업 하나를 끝낸다. 남은 작업이 없으면 화면 잠금을 푼다.
 *
 * @param id 끝낼 작업의 id
 */
function closeLoading(id: string) {
  const { taskMap } = useLoadingBarStore.getState();

  // 이미 끝낸 작업이거나 모르는 id. 다른 작업에 영향을 주지 않도록 아무것도 하지 않음
  if (!Object.hasOwn(taskMap, id)) return;

  const nextTaskMap = { ...taskMap };
  delete nextTaskMap[id];

  const hasTask = Object.keys(nextTaskMap).length > 0;

  // 다른 작업이 남아 있으면 잠금을 유지하고 문구만 남은 작업의 것으로 교체
  if (hasTask) {
    useLoadingBarStore.setState({
      taskMap: nextTaskMap,
      message: findLatestMessage(nextTaskMap),
    });
    return;
  }

  // 마지막 작업 종료. 닫히는 동안 카드 크기가 바뀌지 않도록 문구는 닫힐 때까지 유지
  useLoadingBarStore.setState({ taskMap: nextTaskMap });

  // 스피너를 보여주기 전에 끝난 경우를 위한 표시 예약 취소
  clearTimeout(showTimer);
  showTimer = undefined;

  hideTimer = setTimeout(() => {
    hideTimer = undefined;
    useLoadingBarStore.setState({
      isBlocking: false,
      isVisible: false,
      message: "",
    });
  }, HIDE_DELAY);
}

/**
 * 화면 전체를 잠그는 로딩 표시를 켜고 끈다.
 *
 * 켤 때 받은 id로 끈다. 여러 작업이 겹치면 마지막 작업이 끝나야 닫힌다.
 *
 * @param show `true`면 켜고, `false`면 끈다
 * @param options 켤 때는 `message`, 끌 때는 `id`
 * @param options.id 끝낼 작업의 id. 끌 때 필수
 * @param options.message 스피너 아래에 보여줄 문구. 켤 때만 사용
 * @returns 켤 때는 새 작업의 id, 끌 때는 넘겨받은 id
 * @throws 끌 때 `id`를 넘기지 않았을 때
 *
 * @example
 * const id = loadingbar(true, { message: "저장 중입니다." });
 * try {
 *   await saveUser(form);
 * } finally {
 *   loadingbar(false, { id });
 * }
 */
export function loadingbar(show: boolean, options: LoadingOptions = {}) {
  // 켜는 경우: 새 작업을 등록하고 그 id를 반환
  if (show) return openLoading(options.message);

  // 끄는 경우인데 id가 없으면 어느 작업을 끝낼지 알 수 없음. 다른 작업을 잘못 끝내지 않도록 중단
  if (options.id === undefined) {
    throw new Error("loadingbar(false)에는 켤 때 받은 id를 넘겨야 합니다.");
  }

  closeLoading(options.id);

  return options.id;
}
