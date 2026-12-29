/**
 * 포트폴리오 화면(`/salon/portfolio/edit`)을 정의한다.
 *
 * 스타일 사진에 시술 이름과 매장 이름을 얹어, 올릴 곳의 형식에 맞는 이미지로 저장한다.
 */
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import {
  Checkbox,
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
import { toast } from "@/components/common/toast/Toast";
import { Page, PageColumns } from "@/components/layout/Page";
import { getConsult } from "@/features/salon/consult/consultApi";
import { ConsultStylePhoto } from "@/features/salon/consult/ConsultStylePhoto";
import { isColorService } from "@/features/salon/consult/consultUtil";
import type {
  PortfolioEditStateType,
  PortfolioStyleCdType,
  PortfolioType,
} from "@/features/salon/portfolio/portfolioType";
import {
  downloadPortfolio,
  PORTFOLIO_FORMAT,
  PORTFOLIO_STYLE,
  renderPortfolio,
} from "@/features/salon/portfolio/portfolioUtil";
import { DESIGNER } from "@/temp/data/designer";
import { loadImage } from "@/utils/fileUtil";

/** 스타일 코드 목록. 화면에 보여줄 순서 */
const STYLE_CD_LIST: PortfolioStyleCdType[] = [
  "ASH_BROWN",
  "GLAM_WAVE",
  "COPPER_BOB",
];

/** 형식 선택지 */
const FORMAT_OPTION_LIST: OptionType[] = Object.entries(PORTFOLIO_FORMAT).map(
  ([value, { formatNm, ratio }]) => ({
    value,
    label: `${formatNm} · ${ratio}`,
  }),
);

/** `PortfolioPreview`의 props */
type PortfolioPreviewProps = {
  /** 포트폴리오 */
  portfolio: PortfolioType;
};

/**
 * 저장할 이미지를 미리 그린다.
 */
function PortfolioPreview({ portfolio }: PortfolioPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { styleCd = "ASH_BROWN", serviceNm, formatCd } = portfolio;

  // 릴스는 세로로 길어 폭을 좁게 둠
  const sizeClass =
    formatCd === "REELS" ? "aspect-9/16 max-w-77.5" : "aspect-square max-w-130";

  useEffect(() => {
    let isIgnored = false;

    /**
     * 사진을 불러와 그린다.
     */
    async function loadPreview() {
      const image = await loadImage(PORTFOLIO_STYLE[styleCd].image);

      // 불러오는 동안 값이 또 바뀌었으면 버림
      if (isIgnored || !canvasRef.current) return;

      renderPortfolio(
        canvasRef.current,
        { styleCd, serviceNm, formatCd },
        image,
      );
    }

    void loadPreview();

    return () => {
      isIgnored = true;
    };
  }, [styleCd, serviceNm, formatCd]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="시술 이름과 매장 이름을 넣은 스타일 이미지"
      className={`mx-auto block w-full rounded-xl ${sizeClass}`}
    />
  );
}

/**
 * 포트폴리오 화면을 그린다.
 */
export default function PortfolioEdit() {
  const state = useLocation().state as PortfolioEditStateType | null;
  const reservationNo = state?.reservationNo;
  const formRef = useRef<FormHandleType>(null);
  const [form, setForm] = useState<PortfolioType>({
    styleCd: "ASH_BROWN",
    serviceNm: PORTFOLIO_STYLE.ASH_BROWN.serviceNm,
    formatCd: "NAVER",
  });
  const [formError, setFormError] = useState<FormErrorType>({});
  const hasConsent = form.consentYn === "Y";

  useEffect(() => {
    // 메뉴로 열면 이름을 가져올 예약이 없어 첫 스타일의 이름을 씀
    if (reservationNo === undefined) return;

    let isIgnored = false;

    /**
     * 예약의 시술로 시술 이름을 채운다.
     */
    async function loadConsult() {
      const { data: consult } = await getConsult(reservationNo);

      // 받는 동안 화면을 떠났거나, 예약이 취소돼 가져올 이름이 없음
      if (isIgnored || !consult.serviceNm) return;

      const serviceNm = isColorService(consult.serviceCd)
        ? `${consult.styleNm} 레이어드 컷`
        : consult.serviceNm;

      setForm((currentForm) => ({ ...currentForm, serviceNm }));
    }

    void loadConsult();

    return () => {
      isIgnored = true;
    };
  }, [reservationNo]);

  /**
   * 입력값이 바뀌면 값을 넣고, 고친 칸의 오류를 지운다.
   *
   * @param name 바뀐 입력의 `name`
   * @param value 바뀐 값
   */
  function handleChangeForm(name: string, value: unknown) {
    setForm({ ...form, [name]: value });
    setFormError({ ...formError, [name]: "" });
  }

  /**
   * 스타일을 고르면 시술 이름도 그 스타일로 바꾼다. 사진마다 동의를 받아야 하므로 동의는 다시 확인하게 한다.
   *
   * @param styleCd 고른 스타일 코드
   */
  function handleSelectStyle(styleCd: PortfolioStyleCdType) {
    const { serviceNm } = PORTFOLIO_STYLE[styleCd];

    setForm({ ...form, styleCd, serviceNm, consentYn: null });
    setFormError({});
  }

  /**
   * 이미지 저장을 누르면 검사하고, 오류가 없으면 이미지를 파일로 내려받는다.
   */
  async function handleDownload() {
    // Enter로도 불리므로, 동의를 확인하지 않았으면 여기서도 막음
    if (!hasConsent) return;

    const error = validateForm(formRef);
    setFormError(error);

    // 오류가 하나라도 있으면 저장하지 않음
    if (Object.values(error).some(Boolean)) return;

    await downloadPortfolio(form);
    toast("포트폴리오 이미지를 저장했어요.");
  }

  return (
    <Page subtitle={`${DESIGNER.designerNm} 디자이너 · 나의 스타일 컬렉션`}>
      <PageColumns
        side={
          <>
            <Card title="내보내기 설정">
              <Form
                ref={formRef}
                cols={1}
                onChange={handleChangeForm}
                onSubmit={handleDownload}
              >
                <FormRow>
                  <Input
                    name="serviceNm"
                    label="시술명"
                    required
                    max={72}
                    size="lg"
                    autoComplete="off"
                    value={form.serviceNm}
                    error={formError.serviceNm}
                  />
                </FormRow>

                <FormRow>
                  <Select
                    name="formatCd"
                    label="형식"
                    required
                    size="lg"
                    options={FORMAT_OPTION_LIST}
                    value={form.formatCd}
                    error={formError.formatCd}
                  />
                </FormRow>

                <FormRow>
                  <Checkbox
                    name="consentYn"
                    options={[
                      {
                        value: "Y",
                        label: "홍보용 이미지 사용 동의를 확인했어요",
                      },
                    ]}
                    value={form.consentYn}
                  />
                </FormRow>
              </Form>

              <Button
                variant="fill"
                size="lg"
                icon="download"
                className="mt-4 w-full"
                disabled={!hasConsent}
                onClick={handleDownload}
              >
                이미지 저장
              </Button>
              <p className="mt-4 text-small text-text-muted">
                파일로만 저장되며 외부에 게시하지 않아요.
              </p>
            </Card>

            <Card title="스타일 선택">
              <div className="grid grid-cols-3 gap-2 lg:gap-3">
                {STYLE_CD_LIST.map((styleCd) => {
                  const { styleNm, image, cell } = PORTFOLIO_STYLE[styleCd];
                  const isSelected = styleCd === form.styleCd;

                  return (
                    <button
                      key={styleCd}
                      type="button"
                      aria-label={styleNm}
                      aria-pressed={isSelected}
                      className="rounded-xl text-small focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                      onClick={() => handleSelectStyle(styleCd)}
                    >
                      <div
                        className={`rounded-xl ${isSelected ? "ring-3 ring-primary" : ""}`}
                      >
                        <ConsultStylePhoto
                          image={image}
                          cell={cell}
                          aria-label={`${styleNm} 스타일 예시`}
                        />
                      </div>
                      <span className="mt-2.5 block">{styleNm}</span>
                    </button>
                  );
                })}
              </div>
            </Card>
          </>
        }
      >
        <Card
          title="게시물 미리보기"
          extra={<Badge color="primary">AI 모델 예시</Badge>}
        >
          <PortfolioPreview portfolio={form} />
          <p className="mt-4.5 text-small text-text-muted">
            가상 모델 예시를 사용해요. 고객 이름과 상담 정보는 표시하지 않아요.
          </p>
        </Card>
      </PageColumns>
    </Page>
  );
}
