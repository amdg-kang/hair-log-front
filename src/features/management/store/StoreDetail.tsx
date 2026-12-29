/**
 * 매장 관리 화면(`/management/store/detail`)을 정의한다.
 *
 * 원장이 오늘 매출과 예약을 보고, 시술 가격과 매장 휴무일을 정한다.
 */
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { Badge } from "@/components/common/Badge";
import { Button, ButtonGroup } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import {
  DatePicker,
  Form,
  FormRow,
  InputNumber,
  validateForm,
} from "@/components/common/form/Form";
import type {
  FormErrorType,
  FormHandleType,
} from "@/components/common/form/Form";
import { Icon } from "@/components/common/Icon";
import { StatCard } from "@/components/common/StatCard";
import { toast } from "@/components/common/toast/Toast";
import { Page, PageColumns } from "@/components/layout/Page";
import {
  addClosedDt,
  deleteClosedDt,
  getStore,
  getStoreDay,
  updateServiceList,
} from "@/features/management/store/storeApi";
import type {
  StoreDayType,
  StoreType,
} from "@/features/management/store/storeType";
import { ROUTES } from "@/router/routes";
import { formatDateLong, today } from "@/utils/dateUtil";
import { formatNumber } from "@/utils/formatUtil";

/** 시술 하나에 정할 수 있는 가장 큰 금액 (원) */
const MAX_SERVICE_AMT = 9999999;

/** 시술 가격 입력값. 키는 시술 코드, 값은 금액(원). 비우면 `null` */
type ServiceAmtFormType = Record<string, number | null>;

/** 매장 정보를 고치는 카드의 props */
type StoreFormProps = {
  /** 매장 */
  store: StoreType;

  /** 저장을 마쳤을 때. 바뀐 매장을 받음 */
  onSave: (store: StoreType) => void;
};

/**
 * 시술별 가격 입력 카드를 그린다.
 */
function ServiceAmtForm({ store, onSave }: StoreFormProps) {
  const formRef = useRef<FormHandleType>(null);
  const [form, setForm] = useState(getInitialForm);
  const [formError, setFormError] = useState<FormErrorType>({});
  const { serviceList = [] } = store;

  /**
   * 저장된 가격으로 입력의 처음 값을 만든다.
   *
   * @returns 시술 가격 입력값. 키는 시술 코드, 값은 금액
   */
  function getInitialForm(): ServiceAmtFormType {
    return Object.fromEntries(
      (store.serviceList ?? []).map(({ serviceCd = "", serviceAmt = 0 }) => [
        serviceCd,
        serviceAmt,
      ]),
    );
  }

  /**
   * 입력값이 바뀌면 값을 넣고, 고친 칸의 오류를 지운다.
   *
   * @param name 바뀐 입력의 `name`. 시술 코드
   * @param value 바뀐 금액
   */
  function handleChangeForm(name: string, value: unknown) {
    setForm({ ...form, [name]: value as number | null });
    setFormError({ ...formError, [name]: "" });
  }

  /**
   * 저장을 누르면 검사하고, 오류가 없으면 가격을 저장한다.
   */
  async function handleSave() {
    const error = validateForm(formRef);
    setFormError(error);

    // 오류가 하나라도 있으면 저장하지 않음
    if (Object.values(error).some(Boolean)) return;

    const response = await updateServiceList(
      serviceList.map((service) => ({
        ...service,
        serviceAmt: form[service.serviceCd ?? ""] ?? 0,
      })),
    );

    onSave(response.data);
    toast("메뉴 가격을 저장했어요. 완료된 시술 금액은 유지돼요.");
  }

  /**
   * 고친 가격을 저장된 가격으로 되돌린다.
   */
  function handleReset() {
    setForm(getInitialForm());
    setFormError({});
  }

  return (
    <Card
      title="시술 메뉴와 가격"
      extra={<Badge>{serviceList.length}개 메뉴</Badge>}
    >
      <p className="text-small text-text-muted">
        변경한 가격은 아직 완료하지 않은 시술부터 적용돼요.
      </p>

      <Form
        ref={formRef}
        cols={2}
        colsMO={2}
        onChange={handleChangeForm}
        onSubmit={handleSave}
      >
        <ul className="divide-y divide-border border-b border-border">
          {serviceList.map(({ serviceCd = "", serviceNm }) => (
            <li key={serviceCd} className="py-4">
              <FormRow>
                <p
                  id={`service-${serviceCd}`}
                  className="flex h-11.5 items-center text-sm font-bold"
                >
                  {serviceNm}
                </p>

                <div className="flex justify-end gap-2">
                  {/* 이름은 왼쪽 시술 이름으로 읽히고, 오류 문구에는 짧은 aria-label이 쓰임 */}
                  <InputNumber
                    name={serviceCd}
                    aria-label="가격"
                    aria-labelledby={`service-${serviceCd}`}
                    required
                    scale={0}
                    min={0}
                    max={MAX_SERVICE_AMT}
                    size="lg"
                    width={132}
                    value={form[serviceCd]}
                    error={formError[serviceCd]}
                  />

                  <span className="flex h-11.5 items-center text-sm">원</span>
                </div>
              </FormRow>
            </li>
          ))}
        </ul>
      </Form>

      <ButtonGroup className="mt-5">
        <Button action="save" icon="check" size="lg" onClick={handleSave}>
          가격 저장
        </Button>
        <Button
          action="reset"
          variant="soft"
          icon={null}
          size="lg"
          onClick={handleReset}
        >
          변경 취소
        </Button>
      </ButtonGroup>
    </Card>
  );
}

/**
 * 매장 휴무일을 등록하고 해제하는 카드를 그린다.
 */
function ClosedDtForm({ store, onSave }: StoreFormProps) {
  const formRef = useRef<FormHandleType>(null);
  const [closedDt, setClosedDt] = useState(today);
  const [formError, setFormError] = useState<FormErrorType>({});
  const { closedDtList = [] } = store;

  /**
   * 날짜를 바꾸면 값을 넣고 오류를 지운다.
   *
   * @param value 고른 날짜. 지웠으면 빈 문자열
   */
  function handleChangeClosedDt(value: string) {
    setClosedDt(value);
    setFormError({});
  }

  /**
   * 고른 날짜를 휴무일로 등록할 수 있는지 검사한다.
   *
   * @returns 검사 결과. 키는 필드 이름, 값은 오류 문구
   */
  async function validateClosedDtForm() {
    const error = validateForm(formRef);

    // 날짜가 없으면 더 볼 것이 없음
    if (error.closedDt) return error;

    // 같은 날을 두 번 등록하지 않음
    if (closedDtList.includes(closedDt)) {
      return { ...error, closedDt: "이미 등록한 휴무일이에요." };
    }

    const { data: storeDay } = await getStoreDay(closedDt);

    // 손님이 이미 예약한 날은 쉴 수 없음
    if (storeDay.reservationCnt) {
      return { ...error, closedDt: "예약이 있어 휴무로 등록할 수 없어요." };
    }

    return error;
  }

  /**
   * 휴무 등록을 누르면 검사하고, 오류가 없으면 휴무일을 추가한다.
   */
  async function handleAdd() {
    const error = await validateClosedDtForm();
    setFormError(error);

    // 오류가 하나라도 있으면 등록하지 않음
    if (Object.values(error).some(Boolean)) return;

    const response = await addClosedDt(closedDt);

    onSave(response.data);
    toast("휴무일을 예약 달력에 반영했어요.");
  }

  /**
   * 휴무 해제를 누르면 휴무일을 지운다.
   *
   * @param date 해제할 휴무일 (`yyyyMMdd`)
   */
  async function handleDelete(date: string) {
    const response = await deleteClosedDt(date);

    onSave(response.data);
    toast("휴무를 해제했어요. 다시 예약할 수 있어요.");
  }

  return (
    <Card title="매장 휴무" extra={<Icon name="calendar" size="lg" />}>
      <p className="mb-4 text-small text-text-muted">
        휴무일은 예약 달력에서 마감돼요. 예약이 있는 날은 일정 조정 후 등록할 수
        있어요.
      </p>

      {/* 아주 좁은 화면은 날짜가 잘리지 않게 버튼을 다음 줄로 내림 */}
      <div className="flex flex-wrap items-start gap-2">
        <div className="min-w-44 flex-1">
          <Form ref={formRef} cols={1} onSubmit={handleAdd}>
            <FormRow>
              <DatePicker
                name="closedDt"
                aria-label="휴무일"
                required
                full
                size="lg"
                min={today()}
                value={closedDt}
                error={formError.closedDt}
                onChange={handleChangeClosedDt}
              />
            </FormRow>
          </Form>
        </div>

        <Button variant="fill" size="lg" onClick={handleAdd}>
          휴무 등록
        </Button>
      </div>

      {/* 등록한 휴무일이 없으면 목록 대신 안내만 */}
      {closedDtList.length === 0 ? (
        <p className="mt-4 text-small text-text-muted">
          등록한 휴무일이 없어요.
        </p>
      ) : (
        <ul className="mt-2 -mb-4 divide-y divide-border">
          {closedDtList.map((date) => (
            <li
              key={date}
              className="flex items-center justify-between gap-3 py-4"
            >
              <b className="text-sm">{formatDateLong(date)}</b>
              <Button
                variant="soft"
                aria-label={`${formatDateLong(date)} 휴무 해제`}
                onClick={() => handleDelete(date)}
              >
                휴무 해제
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

/**
 * 매장 관리 화면을 그린다.
 */
export default function StoreDetail() {
  const navigate = useNavigate();
  const [store, setStore] = useState<StoreType>();
  const [storeDay, setStoreDay] = useState<StoreDayType>();
  const todayValue = today();

  useEffect(() => {
    /**
     * 매장과 오늘 현황을 함께 받는다.
     */
    async function loadStore() {
      const [storeResponse, storeDayResponse] = await Promise.all([
        getStore(),
        getStoreDay(today()),
      ]);

      setStore(storeResponse.data);
      setStoreDay(storeDayResponse.data);
    }

    void loadStore();
  }, []);

  // 매장을 받는 중
  if (!store || !storeDay) return <Page>{null}</Page>;

  const { storeNm, areaNm, naverConnectYn, useYn, closedDtList } = store;
  const {
    salesAmt,
    reservationCnt = 0,
    naverCnt = 0,
    completeCnt = 0,
  } = storeDay;
  const isClosed = closedDtList?.includes(todayValue);
  const isUsed = useYn === "Y";
  const naverText =
    naverConnectYn === "Y" ? "네이버 예약 연동" : "네이버 예약 미연동";

  return (
    <Page subtitle={`원장 · ${storeNm}`}>
      {/* 모바일은 매출을 한 줄로, 나머지 둘을 그 아래에 나란히 둠 */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
        <StatCard
          variant="fill"
          label="일 매출"
          value={`${formatNumber(salesAmt)}원`}
          description={`${formatDateLong(todayValue)} · 시술 완료 기준`}
          className="col-span-2 lg:col-span-1"
        />
        <StatCard
          label="등록 예약"
          value={`${reservationCnt}건`}
          description={`네이버 ${naverCnt}건 · 매장 ${reservationCnt - naverCnt}건`}
        />
        <StatCard
          label="매장 상태"
          value={isClosed ? "휴무일" : "영업일"}
          description={`${completeCnt}건 완료 · 취소 건 제외`}
        />
      </div>

      <PageColumns
        side={
          <>
            <ClosedDtForm store={store} onSave={setStore} />

            <Card
              title="운영 지점"
              extra={
                <Badge color={isUsed ? "success" : "gray"}>
                  {isUsed ? "사용 중" : "사용 안 함"}
                </Badge>
              }
            >
              <b>{storeNm}</b>
              <p className="mt-1 text-small text-text-muted">
                {areaNm} · {naverText}
              </p>
              <Button
                variant="soft"
                size="lg"
                className="mt-5"
                onClick={() => navigate(ROUTES.HOME)}
              >
                예약 현황 보기
                <Icon name="chevron-right" />
              </Button>
            </Card>
          </>
        }
      >
        <ServiceAmtForm store={store} onSave={setStore} />
      </PageColumns>
    </Page>
  );
}
