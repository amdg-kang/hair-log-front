/**
 * 고객의 다음 방문 예약 내역 화면(`/customer/reservation-done`)을 정의한다.
 *
 * 예약을 마친 직후와, 헤어 기록에서 예약 내역 확인을 눌렀을 때 보여준다.
 */
import { Navigate, useLocation, useNavigate } from "react-router";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { Notice } from "@/components/common/Notice";
import type { CustomerHairLogStateType } from "@/features/customer/customerType";
import { useHairLog } from "@/features/customer/useHairLog";
import InvalidAccess from "@/features/error/InvalidAccess";
import { getEndTm } from "@/features/salon/reservation/reservationUtil";
import { ROUTES } from "@/router/routes";
import { formatDateLong, formatTime } from "@/utils/dateUtil";
import { formatNumber } from "@/utils/formatUtil";

/**
 * 예약 내역 화면을 그린다.
 */
export default function CustomerReservationDone() {
  const state = useLocation().state as CustomerHairLogStateType | null;
  const navigate = useNavigate();
  const hairLog = useHairLog(state?.reservationNo);

  // 주소를 직접 쳐서 들어오면 넘겨받은 값이 없음
  if (!state?.reservationNo) return <InvalidAccess />;

  // 헤어 기록을 받는 중
  if (!hairLog) return null;

  // 그 사이 매장에서 예약을 취소했거나 새로고침으로 예약이 사라짐
  if (!hairLog.nextReservation) {
    return <Navigate to={ROUTES.CUSTOMER_HAIR_LOG} state={state} replace />;
  }

  const { reservationDt, startTm, serviceNm, serviceAmt } =
    hairLog.nextReservation;
  const endTm = getEndTm(hairLog.nextReservation);

  return (
    <Card>
      <Badge>예약 완료</Badge>
      <h1 className="mt-3 text-2xl font-bold tracking-title">
        다음 방문을 예약했어요.
      </h1>

      <Notice className="mt-4">
        <p className="text-body">{formatDateLong(reservationDt)}</p>
        <b className="mt-1 block text-body">
          {formatTime(startTm)} – {formatTime(endTm)}
        </b>
      </Notice>

      <dl className="my-5 flex flex-col gap-4">
        <div className="flex justify-between gap-3">
          <dt className="text-text-muted">시술</dt>
          <dd className="font-bold">{serviceNm}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-text-muted">담당</dt>
          <dd className="font-bold">{hairLog.designerNm} 디자이너</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-text-muted">예상 금액</dt>
          <dd className="font-bold">{formatNumber(serviceAmt)}원</dd>
        </div>
      </dl>

      <Button
        variant="fill"
        size="lg"
        className="w-full"
        onClick={() => navigate(ROUTES.CUSTOMER_HAIR_LOG, { state })}
      >
        헤어 기록으로 돌아가기
      </Button>
    </Card>
  );
}
