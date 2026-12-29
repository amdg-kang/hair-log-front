/**
 * 고객이 보는 헤어 기록 화면(`/customer/hair-log`)을 정의한다.
 *
 * 시술받은 스타일과 집에서 하는 관리법, 다음 방문 추천일을 보고 다음 방문 예약으로 간다.
 */
import { useLocation, useNavigate } from "react-router";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { Notice } from "@/components/common/Notice";
import { useRoleStore } from "@/components/layout/roleStore";
import type { CustomerHairLogStateType } from "@/features/customer/customerType";
import { getRevisitText } from "@/features/customer/customerUtil";
import { useHairLog } from "@/features/customer/useHairLog";
import InvalidAccess from "@/features/error/InvalidAccess";
import { ConsultStyle } from "@/features/salon/consult/ConsultStyle";
import { HOMECARE_MEMO_LIST } from "@/features/salon/consult/consultUtil";
import { ROUTES } from "@/router/routes";
import { formatDateLong } from "@/utils/dateUtil";
import { getJosa } from "@/utils/stringUtil";

/**
 * 헤어 기록 화면을 그린다.
 */
export default function CustomerHairLog() {
  const state = useLocation().state as CustomerHairLogStateType | null;
  const navigate = useNavigate();
  const roleCd = useRoleStore((state) => state.roleCd);
  const hairLog = useHairLog(state?.reservationNo);

  // 주소를 직접 쳐서 들어오면 넘겨받은 값이 없음
  if (!state?.reservationNo) return <InvalidAccess />;

  // 헤어 기록을 받는 중
  if (!hairLog) return null;

  // 그 사이 예약이 취소됨
  if (hairLog.reservationNo === undefined) return <InvalidAccess />;

  const {
    customerNm,
    reservationDt,
    designerNm,
    storeNm,
    styleNm,
    revisitDay,
    revisitDt,
    revisitService,
    nextReservation,
  } = hairLog;
  const serviceNm = revisitService?.serviceNm;

  return (
    <>
      <div>
        <p className="text-xs font-bold tracking-widest text-accent">
          MY HAIR LOG
        </p>
        <h1 className="mt-3 text-2xl font-bold tracking-title lg:text-3xl">
          {customerNm} 님의 헤어 기록
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          {formatDateLong(reservationDt)} · {designerNm} 디자이너
        </p>
      </div>

      <ConsultStyle />

      <Card title={`${styleNm} 관리법`}>
        <dl className="flex flex-col gap-4 text-sm leading-relaxed">
          {HOMECARE_MEMO_LIST.map(({ name, label }) => (
            <div key={name} className="flex gap-3">
              <dt className="w-13 shrink-0 font-bold text-primary-ink">
                {label}
              </dt>
              <dd className="min-w-0 break-words whitespace-pre-line">
                {hairLog[name]}
              </dd>
            </div>
          ))}
        </dl>
      </Card>

      <Notice>
        <b className="block text-body">
          {getRevisitText(revisitDay)}, {serviceNm}
          {getJosa(serviceNm, "을")} 추천해요.
        </b>
        <span className="mt-1 block text-sm">{formatDateLong(revisitDt)}</span>
      </Notice>

      {/* 이미 예약한 고객은 예약 화면 대신 내역으로 감 */}
      <Button
        variant="green"
        size="lg"
        icon="calendar"
        className="w-full"
        onClick={() =>
          navigate(
            nextReservation
              ? ROUTES.CUSTOMER_RESERVATION_DONE
              : ROUTES.CUSTOMER_RESERVATION,
            { state },
          )
        }
      >
        {nextReservation ? "예약 내역 확인" : "네이버 예약"}
      </Button>

      <p className="text-small text-text-muted">{storeNm}</p>

      {/* 홈케어 카드에서 미리 보는 직원만 돌아갈 곳이 있음 */}
      {roleCd !== "CUSTOMER" && (
        <Button
          variant="ghost"
          icon="arrow-left"
          className="-ml-3 self-start"
          onClick={() => navigate("/salon/consult/homecare", { state })}
        >
          미리보기 닫기
        </Button>
      )}
    </>
  );
}
