/**
 * 상담 기록의 이름표와 선택지, 염색약 배합 계산, 고객용 카드 저장을 제공한다.
 */
import consultStyleImage from "@/assets/consult-style.jpg";
import type { OptionType } from "@/components/common/form/Form";
import type {
  ConsultType,
  DamageCdType,
  RecipeType,
} from "@/features/salon/consult/consultType";
import { DESIGNER } from "@/temp/data/designer";
import { addDays, formatDateLong } from "@/utils/dateUtil";
import { downloadFile, loadImage } from "@/utils/fileUtil";

/** 배합에 들어가는 약제 하나 */
export type MixType = {
  /** 약제 이름 (예: `밀본 8-NB`) */
  mixNm: string;

  /** 색 이름과 비율 (예: `애쉬 · 1제의 30%`) */
  description: string;

  /** 양 (g). 0.1 단위 */
  gram: number;

  /** 약제 색의 바탕 클래스 */
  colorClass: string;
};

/** 홈케어 안내 하나 */
type HomecareMemoType = {
  /** 상담 기록의 필드 이름 */
  name: "dryMemo" | "essenceMemo" | "shampooMemo";

  /** 안내 이름 */
  label: string;
};

/** 염색 시술의 코드. 염색만 배합과 열처리가 있음 */
const COLOR_SERVICE_CD_LIST = ["FULL_COLOR", "ROOT_COLOR"];

/** 총 배합량의 최솟값 (g) */
export const MIN_TOTAL_GRAM = 10;

/** 총 배합량의 최댓값 (g) */
export const MAX_TOTAL_GRAM = 500;

/** 모발 상태 코드별 이름 */
export const DAMAGE_NM: Record<DamageCdType, string> = {
  LV1: "Lv.1 · 건강모",
  LV2: "Lv.2 · 가벼운 손상",
  LV3: "Lv.3 · 중간 손상",
  LV4: "Lv.4 · 높은 손상",
};

/** 다시 방문하기를 권하는 기간의 선택지. 값은 날 수 */
export const REVISIT_DAY_OPTION_LIST: OptionType[] = [
  { value: "28", label: "커트 · 4주" },
  { value: "42", label: "뿌리 염색 · 6주" },
  { value: "90", label: "펌 · 90일" },
];

/** 홈케어 안내 목록. 홈케어 카드와 고객용 카드가 이 순서로 보여줌 */
export const HOMECARE_MEMO_LIST: HomecareMemoType[] = [
  { name: "dryMemo", label: "드라이" },
  { name: "essenceMemo", label: "에센스" },
  { name: "shampooMemo", label: "샴푸" },
];

/**
 * 염색 시술인지 확인한다.
 *
 * @param serviceCd 시술 코드
 * @returns 염색이면 `true`
 */
export function isColorService(serviceCd?: string) {
  return COLOR_SERVICE_CD_LIST.includes(serviceCd ?? "");
}

/**
 * 상담한 스타일을 부를 이름을 고른다.
 *
 * @param consult 상담 기록
 * @param consult.serviceCd 시술 코드
 * @param consult.serviceNm 시술 이름
 * @param consult.styleNm 희망 컬러
 * @returns 염색이면 희망 컬러, 그 밖은 시술 이름
 */
export function getStyleText({ serviceCd, serviceNm, styleNm }: ConsultType) {
  return isColorService(serviceCd) ? styleNm : serviceNm;
}

/**
 * 총 시술 시간을 구한다. 열처리는 염색에만 더한다.
 *
 * @param consult 상담 기록
 * @param consult.serviceCd 시술 코드
 * @param consult.workMin 시술 시간 (분)
 * @param consult.heatMin 열처리 시간 (분)
 * @returns 총 시간 (분)
 */
export function getTotalMin({ serviceCd, workMin, heatMin }: ConsultType) {
  const addedMin = isColorService(serviceCd) ? (heatMin ?? 0) : 0;

  return (workMin ?? 0) + addedMin;
}

/**
 * 다시 방문하기를 권하는 날을 구한다.
 *
 * @param consult 상담 기록
 * @param consult.reservationDt 예약일 (`yyyyMMdd`)
 * @param consult.revisitDay 권하는 기간 (일)
 * @returns 권하는 날 (`yyyyMMdd`). 예약일이 없으면 빈 문자열
 */
export function getRevisitDt({ reservationDt, revisitDay = 0 }: ConsultType) {
  // 상담 기록을 아직 받지 못함
  if (!reservationDt) return "";

  return addDays(reservationDt, revisitDay);
}

/**
 * 총 배합량을 약제별 양으로 나눈다.
 *
 * 0.1 g 단위의 정수로 계산하고 마지막 약제에 나머지를 줘, 더하면 늘 총 배합량이 된다.
 *
 * @param recipe 배합
 * @param recipe.totalGram 총 배합량 (g)
 * @param recipe.baseRate 1제 중 8-NB의 비율 (%)
 * @param recipe.oxidRatio 1제를 1로 봤을 때 2제의 양
 * @param recipe.oxidRate 산화제 농도 (%)
 * @returns 8-NB, 8-MT, 산화제 순의 약제 목록. 총 배합량이나 비율이 범위 밖이면 빈 배열
 */
export function getMixList({
  totalGram,
  baseRate,
  oxidRatio = 1,
  oxidRate,
}: RecipeType): MixType[] {
  const hasTotalGram =
    typeof totalGram === "number" &&
    totalGram >= MIN_TOTAL_GRAM &&
    totalGram <= MAX_TOTAL_GRAM;
  const hasBaseRate =
    typeof baseRate === "number" && baseRate >= 0 && baseRate <= 100;

  // 입력하는 중이라 아직 계산할 수 없는 값
  if (!hasTotalGram || !hasBaseRate) return [];

  const totalUnit = Math.round(totalGram * 10);
  const firstUnit = Math.round(totalUnit / (1 + oxidRatio));
  const baseUnit = Math.round((firstUnit * baseRate) / 100);

  return [
    {
      mixNm: "밀본 8-NB",
      description: `내추럴 브라운 · 1제의 ${baseRate}%`,
      gram: baseUnit / 10,
      colorClass: "bg-mix-base",
    },
    {
      mixNm: "밀본 8-MT",
      description: `애쉬 · 1제의 ${100 - baseRate}%`,
      gram: (firstUnit - baseUnit) / 10,
      colorClass: "bg-mix-ash",
    },
    {
      mixNm: `크림 산화제 ${oxidRate}%`,
      description: `1제와 1 : ${oxidRatio}`,
      gram: (totalUnit - firstUnit) / 10,
      colorClass: "bg-mix-oxid",
    },
  ];
}

/**
 * 고객용 카드의 모양. 앱 밖에서 혼자 열리는 파일이라 앱의 디자인 토큰을 쓸 수 없어 값을 직접 적음
 */
const CARD_STYLE = `
body { margin: 0 auto; padding: 30px 20px; max-width: 560px; font: 15px/1.65 system-ui, sans-serif; background: #f8f7f5; color: #292327; word-break: keep-all; overflow-wrap: anywhere; }
header { font: 700 22px Georgia, serif; color: #5a233a; letter-spacing: 2px; }
h1 { font-size: 25px; }
h2 { font-size: 19px; }
section { border-radius: 18px; padding: 20px; background: white; margin: 20px 0; }
b, small { color: #5a233a; }
img { width: 100%; border-radius: 14px; }
footer { border-radius: 15px; background: #f5e6e8; color: #5a233a; padding: 20px; }
p { margin: 6px 0 16px; }
`;

/**
 * 이미지를 파일 안에 넣을 수 있는 문자열로 바꾼다.
 *
 * @param url 이미지 주소
 * @returns `data:`로 시작하는 이미지 문자열
 */
async function toDataUrl(url: string) {
  const image = await loadImage(url);
  const canvas = document.createElement("canvas");

  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  canvas.getContext("2d")?.drawImage(image, 0, 0);

  return canvas.toDataURL("image/jpeg", 0.9);
}

/**
 * 고객용 카드를 HTML 파일로 내려받는다. 약제 배합과 상담 메모는 넣지 않는다.
 *
 * @param consult 상담 기록
 */
export async function downloadHomecareCard(consult: ConsultType) {
  const imageUrl = await toDataUrl(consultStyleImage);
  const card = document.implementation.createHTMLDocument(
    "HAIR LOG · 고객용 관리 카드",
  );

  /**
   * 카드에 태그를 하나 더한다. 입력한 글자가 태그로 읽히지 않게 글자로만 넣는다.
   *
   * @param tagName 태그 이름
   * @param text 태그 안의 글자
   * @param parent 넣을 곳. 기본은 카드의 본문
   * @returns 더한 태그
   */
  function addElement(tagName: string, text = "", parent = card.body) {
    const element = card.createElement(tagName);

    element.textContent = text;
    parent.append(element);

    return element;
  }

  card.documentElement.lang = "ko";

  // 글자가 깨지지 않게 문자 집합을 적음
  addElement("meta", "", card.head).setAttribute("charset", "utf-8");

  // 휴대폰에서 열었을 때 글자가 작아지지 않게 화면 폭에 맞춤
  const viewport = addElement("meta", "", card.head);
  viewport.setAttribute("name", "viewport");
  viewport.setAttribute("content", "width=device-width, initial-scale=1");
  addElement("style", CARD_STYLE, card.head);

  addElement("header", "HAIR LOG");
  addElement("h1", `${consult.customerNm} 님의 헤어 기록`);
  addElement(
    "p",
    `${formatDateLong(consult.reservationDt)} · ${DESIGNER.designerNm} 디자이너`,
  );

  const image = addElement("img");
  image.setAttribute("src", imageUrl);
  image.setAttribute("alt", "정면, 측면, 후면 스타일 예시");
  addElement("small", "가상 모델 스타일 예시");

  const section = addElement("section");
  addElement("h2", `${getStyleText(consult)} 관리법`, section);

  for (const { name, label } of HOMECARE_MEMO_LIST) {
    addElement("b", label, section);
    addElement("p", consult[name], section);
  }

  const footer = addElement("footer");
  addElement("b", "다음 추천 방문일", footer);
  addElement("div", formatDateLong(getRevisitDt(consult)), footer);
  addElement("p", DESIGNER.shopNm);

  const html = `<!doctype html>${card.documentElement.outerHTML}`;

  downloadFile(
    new Blob([html], { type: "text/html;charset=utf-8" }),
    `HAIR_LOG_Care_${consult.reservationDt}.html`,
  );
}
