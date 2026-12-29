/**
 * 상담한 스타일의 정면, 측면, 후면 사진을 정의한다.
 */
import consultStyleImage from "@/assets/consult-style.jpg";
import { ConsultStylePhoto } from "@/features/salon/consult/ConsultStylePhoto";

/** 사진에 담긴 세 방향. 사진 한 장에 왼쪽부터 나란히 있음 */
const DIRECTION_LIST = ["정면", "측면", "후면"];

/**
 * 스타일 사진을 방향별로 나눠 그린다.
 */
export function ConsultStyle() {
  return (
    <div className="grid grid-cols-3 gap-1.5 lg:gap-3">
      {DIRECTION_LIST.map((direction, i) => (
        <figure key={direction}>
          <ConsultStylePhoto
            image={consultStyleImage}
            cell={i}
            aria-label={`${direction} 스타일 예시`}
          />
          <figcaption className="mt-2 text-center text-small text-text-muted">
            {direction}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
