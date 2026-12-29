/**
 * 메뉴에는 있는데 화면 파일이 없을 때 보여주는 에러 화면을 정의한다.
 */
import { IS_PROD } from "@/constants/env";
import { ErrorScreen } from "@/features/error/ErrorScreen";

/** `ComponentNotFound`의 props */
type ComponentNotFoundProps = {
  /** 연 화면의 주소 */
  url: string;

  /** 찾은 화면 파일. `src` 아래 경로 (예: `features/system/user/UserList.tsx`) */
  filePath: string;
};

/**
 * 화면 파일 없음 화면을 그린다.
 */
export default function ComponentNotFound({
  url,
  filePath,
}: ComponentNotFoundProps) {
  return (
    <ErrorScreen
      icon="hammer"
      tone="warning"
      code="NOT READY"
      title="화면을 준비하고 있어요"
      description="메뉴는 있지만 아직 만들어지지 않은 화면이에요. 준비가 끝나면 열 수 있어요."
    >
      {/* 운영에서는 내부 파일 경로를 보여주지 않음. 로컬·개발에서는 만들 파일을 바로 알 수 있게 보여줌 */}
      {!IS_PROD && (
        <dl className="flex flex-col gap-2 rounded-xl border border-dashed border-border-strong bg-surface p-4 text-left text-xs">
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-text-subtle">
              URL
            </dt>
            <dd className="font-mono break-all text-text">{url}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-text-subtle">
              화면 파일
            </dt>
            <dd className="font-mono break-all text-text">src/{filePath}</dd>
          </div>
        </dl>
      )}
    </ErrorScreen>
  );
}
