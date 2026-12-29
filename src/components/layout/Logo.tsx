/**
 * 서비스 로고(로고 표시와 서비스 이름)를 정의한다.
 *
 * 로고와 서비스 이름은 정해질 때까지 `AWS admin`을 쓴다.
 */

/** `Logo`의 props */
type LogoProps = {
  /** 로고 표시만 그리고 서비스 이름은 뺄지 여부 */
  markOnly?: boolean;
};

/**
 * 로고 표시와 서비스 이름을 그린다.
 */
export function Logo({ markOnly }: LogoProps) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary font-extrabold text-white shadow-primary">
        A
      </span>

      {/* 좁은 자리(모바일 상단 등)에서는 로고 표시만 둠 */}
      {!markOnly && (
        <span className="text-base font-bold tracking-tight whitespace-nowrap">
          AWS <span className="font-medium text-text-subtle">admin</span>
        </span>
      )}
    </span>
  );
}
