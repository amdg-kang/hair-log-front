/**
 * 포트폴리오의 스타일과 형식, 이미지를 그리고 저장하는 함수를 제공한다.
 */
import consultStyleImage from "@/assets/consult-style.jpg";
import portfolioStyleImage from "@/assets/portfolio-style.jpg";
import type {
  PortfolioFormatCdType,
  PortfolioStyleCdType,
  PortfolioType,
} from "@/features/salon/portfolio/portfolioType";
import { DESIGNER } from "@/temp/data/designer";
import { downloadFile, loadImage } from "@/utils/fileUtil";

/** 스타일 하나 */
type PortfolioStyleType = {
  /** 스타일 이름 */
  styleNm: string;

  /** 스타일을 골랐을 때 채울 시술 이름 */
  serviceNm: string;

  /** 사진 주소. 세 칸이 가로로 나란히 담긴 사진 */
  image: string;

  /** 사진에서 쓸 칸. 왼쪽부터 `0`, `1`, `2` */
  cell: number;
};

/** 형식 하나 */
type PortfolioFormatType = {
  /** 형식 이름 */
  formatNm: string;

  /** 가로세로 비율 (예: `1:1`) */
  ratio: string;

  /** 저장할 이미지의 높이 (px). 너비는 `IMAGE_WIDTH` */
  height: number;
};

/** 스타일 코드별 이름과 사진 */
export const PORTFOLIO_STYLE: Record<PortfolioStyleCdType, PortfolioStyleType> =
  {
    ASH_BROWN: {
      styleNm: "애쉬 브라운",
      serviceNm: "애쉬 브라운 레이어드 컷",
      image: consultStyleImage,
      cell: 1,
    },
    GLAM_WAVE: {
      styleNm: "글램 웨이브",
      serviceNm: "글램 웨이브",
      image: portfolioStyleImage,
      cell: 1,
    },
    COPPER_BOB: {
      styleNm: "코퍼 보브",
      serviceNm: "코퍼 보브",
      image: portfolioStyleImage,
      cell: 2,
    },
  };

/** 형식 코드별 이름과 크기 */
export const PORTFOLIO_FORMAT: Record<
  PortfolioFormatCdType,
  PortfolioFormatType
> = {
  NAVER: { formatNm: "네이버 플레이스", ratio: "1:1", height: 1080 },
  INSTAGRAM: { formatNm: "인스타그램", ratio: "1:1", height: 1080 },
  REELS: { formatNm: "릴스", ratio: "9:16", height: 1920 },
};

/** 저장할 이미지의 너비 (px) */
const IMAGE_WIDTH = 1080;

/** 글자가 잘 보이게 아래쪽을 어둡게 덮는 높이 (px) */
const SHADE_HEIGHT = 330;

/** 글자의 왼쪽 여백 (px) */
const TEXT_LEFT = 60;

/** 저장할 JPG의 품질 (0~1) */
const IMAGE_QUALITY = 0.94;

/**
 * 스타일 사진에 시술 이름과 매장 이름을 얹어 캔버스에 그린다.
 *
 * @param canvas 그릴 캔버스. 크기도 형식에 맞춰 바꿈
 * @param portfolio 포트폴리오
 * @param portfolio.styleCd 스타일 코드
 * @param portfolio.serviceNm 시술 이름
 * @param portfolio.formatCd 형식 코드
 * @param image 스타일 사진
 */
export function renderPortfolio(
  canvas: HTMLCanvasElement,
  { styleCd = "ASH_BROWN", serviceNm = "", formatCd = "NAVER" }: PortfolioType,
  image: HTMLImageElement,
) {
  const { height } = PORTFOLIO_FORMAT[formatCd];
  const context = canvas.getContext("2d");

  // 캔버스를 쓸 수 없는 브라우저
  if (!context) return;

  // 크기를 넣으면 전에 그린 것이 지워짐
  canvas.width = IMAGE_WIDTH;
  canvas.height = height;

  // 칸 하나에서 형식의 비율만큼 잘라 냄. 옆 칸이 비치지 않게 2px 안쪽을 씀
  const cellWidth = image.naturalWidth / 3;
  const cropWidth = Math.min(
    cellWidth - 2,
    (image.naturalHeight * IMAGE_WIDTH) / height,
  );
  const cropHeight = (cropWidth * height) / IMAGE_WIDTH;
  const cropLeft =
    PORTFOLIO_STYLE[styleCd].cell * cellWidth + (cellWidth - cropWidth) / 2;

  // 머리 모양이 보이도록 가운데보다 위쪽을 씀
  const cropTop = (image.naturalHeight - cropHeight) * 0.2;

  context.drawImage(
    image,
    cropLeft,
    cropTop,
    cropWidth,
    cropHeight,
    0,
    0,
    IMAGE_WIDTH,
    height,
  );

  const shade = context.createLinearGradient(
    0,
    height - SHADE_HEIGHT,
    0,
    height,
  );
  shade.addColorStop(0, "rgb(40 22 34 / 0)");
  shade.addColorStop(1, "rgb(40 22 34 / 0.81)");
  context.fillStyle = shade;
  context.fillRect(0, height - SHADE_HEIGHT, IMAGE_WIDTH, SHADE_HEIGHT);

  // 화면과 같은 글꼴로 씀. 긴 이름은 좌우 여백 안에 들어가게 줄어듦
  const { fontFamily } = getComputedStyle(document.body);
  const maxTextWidth = IMAGE_WIDTH - TEXT_LEFT * 2;

  context.fillStyle = "white";
  context.font = `600 54px ${fontFamily}`;
  context.fillText(serviceNm, TEXT_LEFT, height - 132, maxTextWidth);
  context.font = `32px ${fontFamily}`;
  context.fillText(
    `${DESIGNER.shopNm}    ·    HAIR LOG`,
    TEXT_LEFT,
    height - 66,
    maxTextWidth,
  );
}

/**
 * 포트폴리오 이미지를 JPG 파일로 내려받는다.
 *
 * @param portfolio 포트폴리오
 */
export async function downloadPortfolio(portfolio: PortfolioType) {
  const { styleCd = "ASH_BROWN", formatCd = "NAVER" } = portfolio;
  const image = await loadImage(PORTFOLIO_STYLE[styleCd].image);
  const canvas = document.createElement("canvas");

  renderPortfolio(canvas, portfolio, image);

  const file = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, "image/jpeg", IMAGE_QUALITY);
  });

  // 메모리가 모자라 이미지를 만들지 못함
  if (!file) throw new Error("포트폴리오 이미지를 만들지 못했습니다.");

  const ratioText = PORTFOLIO_FORMAT[formatCd].ratio.replace(":", "x");

  downloadFile(file, `HAIR_LOG_${ratioText}.jpg`);
}
