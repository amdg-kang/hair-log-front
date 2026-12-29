/**
 * 가맹점 관리 화면(`/management/franchise/detail`)을 정의한다.
 *
 * 본사가 가맹점의 네이버 연동 상태와 사진 전송량을 보고, 연결하지 않은 매장과 실패한 예약 변경을 처리한다.
 */
import { useEffect, useState } from "react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { Icon } from "@/components/common/Icon";
import { ProgressBar } from "@/components/common/ProgressBar";
import { StatCard } from "@/components/common/StatCard";
import { Tab, TabGroup } from "@/components/common/Tab";
import { toast } from "@/components/common/toast/Toast";
import { Page, PageColumns } from "@/components/layout/Page";
import {
  connectFranchiseStore,
  getFranchise,
  retryFranchiseSync,
} from "@/features/management/franchise/franchiseApi";
import type {
  FranchiseStoreType,
  FranchiseSyncType,
  FranchiseType,
} from "@/features/management/franchise/franchiseType";
import {
  FRANCHISE_STATUS,
  getBranchNm,
} from "@/features/management/franchise/franchiseUtil";
import { useDevice } from "@/hooks/useDevice";
import { getJosa } from "@/utils/stringUtil";

/** `FranchiseStoreItem`의 props */
type FranchiseStoreItemProps = {
  /** 가맹점 */
  store: FranchiseStoreType;

  /** 네이버 업체와 연결을 눌렀을 때 */
  onClickConnect: () => void;
};

/**
 * 가맹점 하나의 이름, 코드와 연동 상태를 그린다.
 */
function FranchiseStoreItem({
  store,
  onClickConnect,
}: FranchiseStoreItemProps) {
  const {
    storeCd,
    storeNm,
    areaNm,
    naverStoreCd,
    statusCd = "WAIT",
    productCnt,
    serviceCnt,
  } = store;
  const status = FRANCHISE_STATUS[statusCd];
  const isWaiting = statusCd === "WAIT";

  // 연결하지 않은 매장은 네이버에 올린 상품과 메뉴가 없음
  const naverText = isWaiting
    ? "업체 ID 미연결"
    : `업체 ${naverStoreCd} · 예약 상품 ${productCnt}개 · 메뉴 ${serviceCnt}개`;

  return (
    <li className="py-4">
      <div className="flex items-center justify-between gap-3">
        <b className="min-w-0 truncate">{storeNm}</b>
        <Badge color={status.color}>{status.label}</Badge>
      </div>
      <p className="mt-1 text-small text-text-muted">
        {areaNm} · {storeCd} · {naverText}
      </p>

      {/* 연결하지 않은 매장만 연결할 수 있음 */}
      {isWaiting && (
        <Button variant="soft" className="mt-4" onClick={onClickConnect}>
          {naverStoreCd}
          {getJosa(naverStoreCd, "과")} 연결
          <Icon name="chevron-right" />
        </Button>
      )}
    </li>
  );
}

/** `FranchiseStoreCard`의 props */
type FranchiseStoreCardProps = {
  /** 가맹점 목록 */
  storeList: FranchiseStoreType[];

  /** 네이버 업체와 연결을 눌렀을 때. 그 가맹점을 받음 */
  onClickConnect: (store: FranchiseStoreType) => void;
};

/**
 * 가맹점의 연동 상태 목록을 그린다. 확인이 필요한 매장만 골라 볼 수 있다.
 */
function FranchiseStoreCard({
  storeList,
  onClickConnect,
}: FranchiseStoreCardProps) {
  const { isMobile } = useDevice();

  // 고른 탭. `ALL` 전체, `CHECK` 확인 필요
  const [filter, setFilter] = useState("ALL");
  const visibleStoreList = storeList.filter(
    ({ statusCd }) => filter === "ALL" || statusCd !== "DONE",
  );

  return (
    <Card
      title="지점별 연동 상태"
      extra={
        <TabGroup
          variant="seg"
          // 좁은 화면에서 제목이 잘리지 않게 작게 둠
          size={isMobile ? "xs" : "sm"}
          value={filter}
          onChange={setFilter}
        >
          <Tab value="ALL" label="전체" />
          <Tab value="CHECK" label="확인 필요" />
        </TabGroup>
      }
    >
      <ul className="-mt-2 -mb-4 divide-y divide-border">
        {visibleStoreList.map((store) => (
          <FranchiseStoreItem
            key={store.storeCd}
            store={store}
            onClickConnect={() => onClickConnect(store)}
          />
        ))}
      </ul>

      {/* 모든 매장이 연결됐으면 확인할 매장이 없음 */}
      {visibleStoreList.length === 0 && (
        <p className="py-4 text-small text-text-muted">
          확인이 필요한 지점이 없어요.
        </p>
      )}
    </Card>
  );
}

/** `FranchiseSyncCard`의 props */
type FranchiseSyncCardProps = {
  /** 예약 변경 요청 */
  sync: FranchiseSyncType;

  /** 다시 처리하기를 눌렀을 때 */
  onClickRetry: () => void;
};

/**
 * 네이버에 반영하지 못한 예약 변경 요청과 처리 결과를 그린다.
 */
function FranchiseSyncCard({ sync, onClickRetry }: FranchiseSyncCardProps) {
  const { storeNm, changeCnt, completeYn } = sync;
  const isCompleted = completeYn === "Y";

  return (
    <Card
      title="예약 동기화"
      extra={
        <Badge color={isCompleted ? "success" : "primary"}>
          {isCompleted ? "처리 완료" : "재처리 필요"}
        </Badge>
      }
    >
      <b>
        {getBranchNm(storeNm)} · 예약 변경 {changeCnt}건
      </b>
      <p className="mt-1 text-small text-text-muted">
        {isCompleted
          ? "재시도 성공 · 남은 요청이 없어요."
          : "응답 지연으로 예약 시간 변경이 반영되지 않았어요."}
      </p>

      {/* 반영하지 못한 요청만 다시 보낼 수 있음 */}
      {!isCompleted && (
        <Button
          variant="fill"
          size="lg"
          className="mt-5"
          onClick={onClickRetry}
        >
          다시 처리하기
        </Button>
      )}
    </Card>
  );
}

/** `PhotoSizeCard`의 props */
type PhotoSizeCardProps = {
  /** 가맹점 목록 */
  storeList: FranchiseStoreType[];
};

/**
 * 이번 달 사진 전송량을 전체와 지점별로 그린다.
 */
function PhotoSizeCard({ storeList }: PhotoSizeCardProps) {
  const totalPhotoSize = storeList.reduce(
    (sum, { photoSize = 0 }) => sum + photoSize,
    0,
  );

  return (
    <Card title="사진 전송량">
      <p className="number-text text-2xl lg:text-3xl">
        {totalPhotoSize.toFixed(1)} GB
      </p>
      <p className="mt-1.5 text-small text-text-muted">
        이번 달 누적 · 전체 지점
      </p>
      <ul className="mt-4 flex flex-col gap-4">
        {storeList.map(({ storeCd, storeNm, photoSize = 0 }) => (
          <li key={storeCd}>
            <p className="flex justify-between gap-3 text-small">
              <span>{getBranchNm(storeNm)}</span>
              <b>{photoSize.toFixed(1)} GB</b>
            </p>
            <ProgressBar
              value={photoSize}
              max={totalPhotoSize}
              aria-label={`${getBranchNm(storeNm)} 사진 전송량 비율`}
              className="mt-2.5"
            />
          </li>
        ))}
      </ul>
    </Card>
  );
}

/**
 * 가맹점 관리 화면을 그린다.
 */
export default function FranchiseDetail() {
  const [franchise, setFranchise] = useState<FranchiseType>();

  useEffect(() => {
    /**
     * 가맹점 현황을 받는다.
     */
    async function loadFranchise() {
      const response = await getFranchise();

      setFranchise(response.data);
    }

    void loadFranchise();
  }, []);

  /**
   * 가맹점을 네이버 업체와 연결한다.
   *
   * @param store 연결할 가맹점
   * @param store.storeCd 매장 코드
   * @param store.storeNm 매장 이름
   */
  async function handleConnect({ storeCd, storeNm }: FranchiseStoreType) {
    const response = await connectFranchiseStore(storeCd);

    setFranchise(response.data);
    toast(`${getBranchNm(storeNm)}의 네이버 업체와 예약 상품을 연결했어요.`);
  }

  /**
   * 반영하지 못한 예약 변경을 다시 보낸다.
   *
   * @param sync 예약 변경 요청
   * @param sync.syncNo 요청 번호
   * @param sync.changeCnt 변경한 예약 건수
   */
  async function handleRetry({ syncNo, changeCnt }: FranchiseSyncType) {
    const response = await retryFranchiseSync(syncNo);

    setFranchise(response.data);
    toast(`예약 변경 ${changeCnt}건을 다시 처리했어요.`);
  }

  // 가맹점 현황을 받는 중
  if (!franchise) return <Page>{null}</Page>;

  const { targetStoreCnt = 0, storeList = [], syncList = [] } = franchise;
  const storeCnt = storeList.length;
  const connectedCnt = storeList.filter(
    ({ statusCd }) => statusCd !== "WAIT",
  ).length;
  const retryCnt = syncList.filter(
    ({ completeYn }) => completeYn === "N",
  ).length;

  // 목표를 정하지 않았으면 나눌 수 없음
  const targetRate =
    targetStoreCnt > 0 ? Math.floor((storeCnt / targetStoreCnt) * 100) : 0;

  return (
    <Page subtitle={`본사 · 시범 매장 ${storeCnt}곳`}>
      {/* 모바일은 매장 수를 한 줄로, 나머지 둘을 그 아래에 나란히 둠 */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
        <StatCard
          variant="fill"
          label="시범 매장"
          value={`${storeCnt}개점`}
          description={`파일럿 목표 ${targetStoreCnt}개점 · ${targetRate}%`}
          className="col-span-2 lg:col-span-1"
        />
        <StatCard
          label="네이버 업체 연결"
          value={`${connectedCnt} / ${storeCnt}`}
          description="업체 ID 연결 기준"
        />
        <StatCard
          label="재처리 대기"
          value={`${retryCnt}건`}
          description={retryCnt > 0 ? "예약 변경 요청" : "정상 처리"}
        />
      </div>

      <PageColumns
        side={
          <>
            <PhotoSizeCard storeList={storeList} />

            <Card title="본사 조회 범위" extra={<Icon name="lock" size="lg" />}>
              <p className="text-small text-text-muted">
                본사에서는 지점별 연결 상태와 전송량만 확인할 수 있어요. 고객
                사진과 시술 기록은 표시하지 않아요.
              </p>
            </Card>
          </>
        }
      >
        <FranchiseStoreCard
          storeList={storeList}
          onClickConnect={handleConnect}
        />

        {syncList.map((sync) => (
          <FranchiseSyncCard
            key={sync.syncNo}
            sync={sync}
            onClickRetry={() => handleRetry(sync)}
          />
        ))}
      </PageColumns>
    </Page>
  );
}
