/**
 * 개인 정산 화면(`/salon/settlement/detail`)을 정의한다.
 *
 * 로그인한 디자이너의 이번 달 매출과 목표, 오늘 매출, 예상 수당, 고객 재방문율을 보여준다.
 */
import { useEffect, useState } from "react";
import { Card } from "@/components/common/Card";
import { ProgressBar } from "@/components/common/ProgressBar";
import { ProgressRing } from "@/components/common/ProgressRing";
import { StatCard } from "@/components/common/StatCard";
import { Tab, TabGroup } from "@/components/common/Tab";
import { Page, PageColumns } from "@/components/layout/Page";
import { getSettlement } from "@/features/salon/settlement/settlementApi";
import type { SettlementType } from "@/features/salon/settlement/settlementType";
import {
  getCommissionAmt,
  getDaySalesAmt,
  getTargetRate,
} from "@/features/salon/settlement/settlementUtil";
import { useDevice } from "@/hooks/useDevice";
import { formatDateLong, today } from "@/utils/dateUtil";
import { formatNumber } from "@/utils/formatUtil";

/** 재방문율을 처음 보여줄 기간 (일) */
const INITIAL_REVISIT_DAY = "60";

/** `SettlementRow`의 props */
type SettlementRowProps = {
  /** 항목 이름 */
  label: string;

  /** 단위까지 붙인 값 */
  value: string;
};

/**
 * 항목 이름과 값을 양 끝에 둔 한 줄을 그린다. `<dl>` 안에 둔다.
 */
function SettlementRow({ label, value }: SettlementRowProps) {
  return (
    <div className="flex justify-between gap-3 py-4 text-sm">
      <dt>{label}</dt>
      <dd className="shrink-0 font-bold">{value}</dd>
    </div>
  );
}

/** 정산 카드의 props */
type SettlementCardProps = {
  /** 개인 정산 */
  settlement: SettlementType;
};

/**
 * 이번 달 목표까지 남은 매출과 달성률을 그린다.
 */
function TargetCard({ settlement }: SettlementCardProps) {
  const { isMobile } = useDevice();
  const { monthSalesAmt = 0, targetSalesAmt = 0 } = settlement;
  const targetRate = getTargetRate(settlement);
  const remainSalesAmt = targetSalesAmt - monthSalesAmt;
  const isDone = remainSalesAmt <= 0;

  return (
    <Card title="이달의 목표">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="number-text text-2xl lg:text-3xl">
            {isDone ? "목표 달성" : `${formatNumber(remainSalesAmt)}원`}
          </p>
          <p className="mt-1.5 text-small text-text-muted">
            {isDone
              ? `목표보다 ${formatNumber(-remainSalesAmt)}원 더 올렸어요.`
              : "목표까지 남은 매출이에요."}
          </p>
        </div>

        {/* 제목 줄의 오른쪽부터 차지하도록 제목 줄 높이만큼 위로 올림 */}
        <ProgressRing
          value={targetRate}
          size={isMobile ? "lg" : "xl"}
          aria-label="이달 매출 목표 달성률"
          className="-mt-12"
        >
          <span className="number-text text-lg lg:text-2xl">{targetRate}%</span>
        </ProgressRing>
      </div>
    </Card>
  );
}

/**
 * 오늘 매출을 시술별로 그린다.
 */
function DaySalesCard({ settlement }: SettlementCardProps) {
  const { prevSalesAmt = 0, serviceSalesList = [] } = settlement;

  return (
    <Card
      title="일 매출 상세"
      extra={<span className="text-small text-text-muted">시술 완료 기준</span>}
    >
      <dl className="-mt-4 -mb-4 divide-y divide-border">
        <SettlementRow
          label="기존 시술 매출"
          value={`${formatNumber(prevSalesAmt)}원`}
        />

        {serviceSalesList.map(({ serviceCd, serviceNm = "", salesAmt }) => (
          <SettlementRow
            key={serviceCd}
            label={serviceNm}
            value={`${formatNumber(salesAmt)}원`}
          />
        ))}

        <div className="flex justify-between gap-3 py-4 font-bold">
          <dt>합계</dt>
          <dd className="shrink-0">
            {formatNumber(getDaySalesAmt(settlement))}원
          </dd>
        </div>
      </dl>
    </Card>
  );
}

/**
 * 기간을 골라 보는 고객 재방문율과 지명률, 신규 고객 비중을 그린다.
 */
function RevisitCard({ settlement }: SettlementCardProps) {
  const { isMobile } = useDevice();
  const [revisitDay, setRevisitDay] = useState(INITIAL_REVISIT_DAY);
  const { revisitRateList = [], designateRate, newCustomerRate } = settlement;
  const { revisitRate = 0 } =
    revisitRateList.find((item) => String(item.revisitDay) === revisitDay) ??
    {};

  return (
    <Card
      title="고객 재방문율"
      extra={
        <TabGroup
          variant="seg"
          // 좁은 화면에서 제목이 잘리지 않게 작게 둠
          size={isMobile ? "xs" : "sm"}
          value={revisitDay}
          onChange={setRevisitDay}
        >
          {revisitRateList.map((item) => (
            <Tab
              key={item.revisitDay}
              value={String(item.revisitDay)}
              label={`${item.revisitDay}일`}
            />
          ))}
        </TabGroup>
      }
    >
      <p className="number-text text-2xl lg:text-3xl">{revisitRate}%</p>
      <p className="mt-1.5 text-small text-text-muted">
        고객 100명 중 {revisitRate}명이 첫 방문 후 {revisitDay}일 안에 다시
        방문했어요.
      </p>
      <ProgressBar
        value={revisitRate}
        aria-label="고객 재방문율"
        className="mt-6 mb-2"
      />
      <dl className="-mb-4 divide-y divide-border">
        <SettlementRow label="디자이너 지명률" value={`${designateRate}%`} />
        <SettlementRow label="신규 고객 비중" value={`${newCustomerRate}%`} />
      </dl>
    </Card>
  );
}

/**
 * 개인 정산 화면을 그린다.
 */
export default function SettlementDetail() {
  const [settlement, setSettlement] = useState<SettlementType>();
  const todayValue = today();

  useEffect(() => {
    /**
     * 이번 달 정산을 받는다.
     */
    async function loadSettlement() {
      const response = await getSettlement();

      setSettlement(response.data);
    }

    void loadSettlement();
  }, []);

  // 정산을 받는 중
  if (!settlement) return <Page>{null}</Page>;

  const { monthSalesAmt, targetSalesAmt, commissionRate } = settlement;
  const commissionText = `${formatNumber(getCommissionAmt(settlement))}원`;

  return (
    <Page subtitle={`${formatDateLong(todayValue)} 기준`}>
      {/* 모바일은 월 매출을 한 줄로, 나머지 둘을 그 아래에 나란히 둠 */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
        <StatCard
          variant="fill"
          label={`${Number(todayValue.slice(4, 6))}월 개인 매출`}
          value={`${formatNumber(monthSalesAmt)}원`}
          description={`목표 ${formatNumber(targetSalesAmt)}원`}
          className="col-span-2 lg:col-span-1"
        />
        <StatCard
          label="일 매출"
          value={`${formatNumber(getDaySalesAmt(settlement))}원`}
          description={`${formatDateLong(todayValue, false)} 기준`}
        />
        <StatCard
          label="예상 수당"
          value={commissionText}
          description={`월 매출의 ${commissionRate}% · 세전`}
        />
      </div>

      <PageColumns
        side={
          <>
            <RevisitCard settlement={settlement} />

            <Card title="수당 계산">
              <dl className="-mt-4">
                <SettlementRow
                  label={`${formatNumber(monthSalesAmt)}원 × ${commissionRate}%`}
                  value={commissionText}
                />
              </dl>
              <p className="border-t border-border pt-4 text-small text-text-muted">
                정산 전 예상 금액으로 실제 지급액과 다를 수 있어요.
              </p>
            </Card>
          </>
        }
      >
        <TargetCard settlement={settlement} />
        <DaySalesCard settlement={settlement} />
      </PageColumns>
    </Page>
  );
}
