/**
 * 고객 화면들이 함께 쓰는 헤어 기록 조회 훅을 제공한다.
 */
import { useEffect, useState } from "react";
import { getHairLog } from "@/features/customer/customerApi";
import type { HairLogType } from "@/features/customer/customerType";

/**
 * 헤어 기록을 받는다.
 *
 * @param reservationNo 헤어 기록의 예약 번호. 넘겨받은 값이 없으면 받지 않음
 * @returns 헤어 기록. 받는 중이면 `undefined`, 예약이 없거나 취소됐으면 빈 객체
 */
export function useHairLog(reservationNo?: number) {
  const [hairLog, setHairLog] = useState<HairLogType>();

  useEffect(() => {
    // 주소를 직접 쳐서 들어오면 볼 기록을 알 수 없음
    if (!reservationNo) return;

    /**
     * 헤어 기록을 조회한다.
     *
     * @param no 예약 번호
     */
    async function loadHairLog(no: number) {
      const response = await getHairLog(no);

      setHairLog(response.data);
    }

    void loadHairLog(reservationNo);
  }, [reservationNo]);

  return hairLog;
}
