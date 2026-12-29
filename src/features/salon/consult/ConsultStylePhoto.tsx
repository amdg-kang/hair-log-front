/**
 * 스타일 사진 한 칸을 정의한다. 상담 화면들과 포트폴리오가 함께 쓴다.
 */

/** `ConsultStylePhoto`의 props */
type ConsultStylePhotoProps = {
  /** 사진 주소. 세 칸이 가로로 나란히 담긴 사진 */
  image: string;

  /** 보여줄 칸. 왼쪽부터 `0`, `1`, `2` */
  cell: number;

  /** 화면 낭독기가 읽을 이름 (예: `정면 스타일 예시`) */
  "aria-label": string;
};

/**
 * 세 칸짜리 사진에서 한 칸만 그린다.
 */
export function ConsultStylePhoto({
  image,
  cell,
  "aria-label": ariaLabel,
}: ConsultStylePhotoProps) {
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className="aspect-79/100 rounded-xl"
      // 사진 너비를 3배로 키우고 위치만 옮겨 한 칸만 보이게 함
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "300% auto",
        backgroundPosition: `${cell * 50}% 30%`,
      }}
    />
  );
}
