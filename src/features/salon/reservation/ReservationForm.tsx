/**
 * 예약을 등록·수정하는 입력 카드를 정의한다.
 *
 * 예약 캘린더의 오른쪽에 뜬다. 수정할 때는 예약 취소도 여기서 한다.
 */
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import {
  DatePicker,
  Form,
  FormRow,
  Input,
  Select,
  validateForm,
} from "@/components/common/form/Form";
import type {
  FormErrorType,
  FormHandleType,
  OptionType,
} from "@/components/common/form/Form";
import { confirmLayer } from "@/components/common/layerModal/LayerModal";
import { Notice } from "@/components/common/Notice";
import { toast } from "@/components/common/toast/Toast";
import type { StoreType } from "@/features/management/store/storeType";
import {
  addReservation,
  cancelReservation,
  getReservationList,
  updateReservation,
} from "@/features/salon/reservation/reservationApi";
import type { ReservationType } from "@/features/salon/reservation/reservationType";
import {
  getEndTm,
  getStartTmList,
  isClosedDate,
  RESERVATION_SOURCE_NM,
} from "@/features/salon/reservation/reservationUtil";
import { formatTime, today } from "@/utils/dateUtil";
import { formatNumber } from "@/utils/formatUtil";

/** `ReservationForm`의 props */
type ReservationFormProps = {
  /** 매장. 영업시간, 휴무일, 시술 목록을 봄 */
  store: StoreType;

  /** 입력의 처음 값. 예약 번호가 있으면 수정, 없으면 등록 */
  reservation: ReservationType;

  /** 닫기를 눌렀을 때 */
  onClose: () => void;

  /** 등록, 수정, 취소를 마쳤을 때. 그 예약의 예약일(`yyyyMMdd`)을 받음 */
  onSave: (reservationDt?: string) => void;
};

/** 소요 시간 선택지 */
const TAKE_MIN_OPTION_LIST: OptionType[] = [30, 60, 90, 120, 150, 180].map(
  (minute) => ({ value: String(minute), label: `${minute}분` }),
);

/** 예약 경로 선택지 */
const SOURCE_OPTION_LIST: OptionType[] = Object.entries(
  RESERVATION_SOURCE_NM,
).map(([value, label]) => ({ value, label }));

/**
 * 예약 입력 카드를 그린다.
 */
export function ReservationForm({
  store,
  reservation,
  onClose,
  onSave,
}: ReservationFormProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<FormHandleType>(null);
  const [form, setForm] = useState(reservation);
  const [formError, setFormError] = useState<FormErrorType>({});
  const [reservationList, setReservationList] = useState<ReservationType[]>();

  const { reservationNo, reservationDt } = form;
  const isEdit = reservationNo !== undefined;
  const isClosed = isClosedDate(store, reservationDt ?? "");
  const service = store.serviceList?.find(
    (item) => item.serviceCd === form.serviceCd,
  );
  const serviceOptionList = (store.serviceList ?? []).map((item) => ({
    value: item.serviceCd ?? "",
    label: `${item.serviceNm} · ${formatNumber(item.serviceAmt)}원`,
  }));

  // 그 날의 예약을 받기 전에는 겹치는지 알 수 없어 시각을 고르지 못하게 둠
  const startTmList = reservationList
    ? getStartTmList({ store, reservationList, reservation: form })
    : [];

  // 날짜나 소요 시간을 바꿔 고른 시각을 쓸 수 없게 되면 가장 빠른 시각으로 바꿈
  const startTm = startTmList.includes(form.startTm ?? "")
    ? form.startTm
    : startTmList[0];
  const canSave = startTm !== undefined;

  useEffect(() => {
    // 목록 아래쪽에서 수정을 눌러도 입력 카드가 보이게 함
    cardRef.current?.scrollIntoView({ block: "nearest" });
  }, []);

  useEffect(() => {
    // 날짜를 지웠으면 조회할 날이 없음
    if (!reservationDt) return;

    let isIgnored = false;

    /**
     * 고른 날의 예약을 받는다.
     *
     * @param date 예약일
     */
    async function loadReservationList(date: string) {
      const response = await getReservationList({ startDt: date, endDt: date });

      // 받는 동안 날짜를 또 바꿨으면 버림
      if (!isIgnored) setReservationList(response.data);
    }

    void loadReservationList(reservationDt);

    return () => {
      isIgnored = true;
      setReservationList(undefined);
    };
  }, [reservationDt]);

  /**
   * 입력값이 바뀌면 값을 넣고, 고친 칸의 오류를 지운다. 시술을 바꾸면 소요 시간을 그 시술의 기본값으로 바꾼다.
   *
   * @param name 바뀐 입력의 `name`
   * @param value 바뀐 값
   */
  function handleChangeForm(name: string, value: unknown) {
    const nextForm: ReservationType = { ...form, [name]: value };

    // 선택지의 값은 문자열이라 숫자로 바꿈
    if (name === "takeMin") nextForm.takeMin = Number(value);

    // 시술마다 걸리는 시간이 다름
    if (name === "serviceCd") {
      nextForm.takeMin = store.serviceList?.find(
        (item) => item.serviceCd === value,
      )?.takeMin;
    }

    setForm(nextForm);
    setFormError({ ...formError, [name]: "" });
  }

  /**
   * 저장을 누르면 검사하고, 오류가 없으면 등록하거나 수정한다.
   */
  async function handleSave() {
    // Enter로도 불리므로, 고를 수 있는 시각이 없으면 여기서도 막음
    if (!canSave) return;

    const error = validateForm(formRef);
    setFormError(error);

    // 오류가 하나라도 있으면 저장하지 않음. 첫 번째 오류 칸으로는 입력이 알아서 옮겨 감
    if (Object.values(error).some(Boolean)) return;

    const savedForm: ReservationType = {
      ...form,
      customerNm: form.customerNm?.trim(),
      startTm,
    };

    if (isEdit) {
      await updateReservation(savedForm);
      toast("예약 정보를 변경했어요.");
    } else {
      await addReservation(savedForm);
      toast("예약을 등록했어요.");
    }

    onSave(reservationDt);
  }

  /**
   * 예약 취소를 누르면 확인을 받고 취소한다.
   */
  async function handleCancel() {
    const isConfirmed = await confirmLayer(
      "이 예약을 취소할까요?\n취소한 뒤에는 다시 등록해야 해요.",
      { confirmText: "예약 취소", cancelText: "돌아가기" },
    );

    // 돌아가기를 누르거나 창을 닫음
    if (isConfirmed !== true) return;

    await cancelReservation(reservationNo);
    toast("예약을 취소했어요.");
    onSave(reservation.reservationDt);
  }

  /**
   * 안내 상자의 문구를 고른다.
   *
   * @returns 예약 시간과 금액. 고를 수 있는 시각이 없으면 그 이유
   */
  function getNoticeText() {
    // 날짜를 지웠음
    if (!reservationDt) return "예약 날짜를 선택해 주세요.";

    // 쉬는 날은 시각이 하나도 나오지 않음
    if (isClosed) return "매장 휴무일이에요. 다른 날짜를 선택해 주세요.";

    // 그 날의 예약을 받는 중
    if (!reservationList) return "예약 가능한 시간을 확인하고 있어요.";

    // 하루가 다 찼거나 남은 시간이 소요 시간보다 짧음
    if (!canSave) return "예약 가능한 시간이 없어요. 날짜를 바꿔 주세요.";

    const endTm = getEndTm({ ...form, startTm });

    return `${formatTime(startTm)} – ${formatTime(endTm)} · ${formatNumber(service?.serviceAmt)}원\n다른 예약과 겹치지 않는 시간만 표시해요.`;
  }

  return (
    // 상단 막대에 가리지 않게 스크롤 위치를 띄움
    <div ref={cardRef} className="scroll-mt-20 lg:scroll-mt-24">
      <Card
        title={isEdit ? "예약 수정" : "새 예약"}
        extra={
          <Button
            variant="ghost"
            icon="x"
            aria-label="닫기"
            className="-mr-2"
            onClick={onClose}
          />
        }
      >
        <Form
          ref={formRef}
          cols={1}
          onChange={handleChangeForm}
          onSubmit={handleSave}
        >
          <FormRow>
            <Input
              name="customerNm"
              label="고객명"
              required
              max={60}
              size="lg"
              autoComplete="off"
              placeholder="이름을 입력해 주세요"
              value={form.customerNm}
              error={formError.customerNm}
            />
          </FormRow>

          <FormRow>
            <DatePicker
              name="reservationDt"
              label="예약 날짜"
              required
              full
              size="lg"
              min={today()}
              value={reservationDt}
              error={formError.reservationDt}
            />
          </FormRow>

          <FormRow>
            <Select
              name="serviceCd"
              label="시술 메뉴"
              required
              size="lg"
              options={serviceOptionList}
              value={form.serviceCd}
              error={formError.serviceCd}
            />
          </FormRow>

          <FormRow cols={2} colsMO={2}>
            <Select
              name="takeMin"
              label="소요 시간"
              required
              size="lg"
              options={TAKE_MIN_OPTION_LIST}
              value={String(form.takeMin ?? "")}
              error={formError.takeMin}
            />
            <Select
              name="startTm"
              label="시작 시간"
              required
              size="lg"
              placeholder="선택 불가"
              disabled={!canSave}
              options={startTmList.map((value) => ({
                value,
                label: formatTime(value),
              }))}
              value={startTm}
              error={formError.startTm}
            />
          </FormRow>

          <FormRow>
            <Select
              name="sourceCd"
              label="예약 경로"
              required
              size="lg"
              options={SOURCE_OPTION_LIST}
              value={form.sourceCd}
              error={formError.sourceCd}
            />
          </FormRow>
        </Form>

        <Notice className="whitespace-pre-line">{getNoticeText()}</Notice>

        <Button
          action="save"
          icon="check"
          size="lg"
          className="mt-4 w-full"
          disabled={!canSave}
          onClick={handleSave}
        >
          {isEdit ? "변경 저장" : "예약 등록"}
        </Button>

        {/* 이미 등록한 예약만 취소할 수 있음 */}
        {isEdit && (
          <Button
            variant="ghost"
            className="mt-2 -ml-2 -mb-2"
            onClick={handleCancel}
          >
            <span className="text-primary-ink">예약 취소</span>
          </Button>
        )}
      </Card>
    </div>
  );
}
