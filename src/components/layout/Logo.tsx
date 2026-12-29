/**
 * 서비스 로고(로고 표시와 서비스 이름)를 정의한다.
 */
import logoMarkImage from "@/assets/logo-mark.png";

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
    <span className="flex items-center gap-1.25 font-logo text-primary">
      <img src={logoMarkImage} alt="" className="size-8.75 lg:size-10" />

      {/* 좁은 자리에서는 로고 표시만 둠 */}
      {!markOnly && (
        <span className="text-lg font-semibold tracking-wide whitespace-nowrap lg:text-xl">
          HAIR LOG
        </span>
      )}
    </span>
  );
}
