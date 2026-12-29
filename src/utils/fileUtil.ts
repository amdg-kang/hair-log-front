/**
 * 이미지를 불러오고, 브라우저에서 만든 파일을 내려받는 함수를 제공한다.
 */

/** 내려받을 파일의 임시 주소를 지우기까지 기다리는 시간 (ms) */
const FILE_URL_LIFE_MS = 10000;

/**
 * 캔버스에 그릴 이미지를 불러온다.
 *
 * @param url 이미지 주소
 * @returns 바로 그릴 수 있는 이미지
 */
export async function loadImage(url: string) {
  const image = new Image();

  image.src = url;
  await image.decode();

  return image;
}

/**
 * 브라우저에서 만든 파일을 내려받는다.
 *
 * @param file 파일 내용
 * @param fileName 저장할 파일 이름. 확장자까지 씀
 */
export function downloadFile(file: Blob, fileName: string) {
  const fileUrl = URL.createObjectURL(file);
  const link = document.createElement("a");

  link.href = fileUrl;
  link.download = fileName;
  link.click();

  // 내려받기가 끝나기 전에 지우면 파일이 비므로 잠시 뒤에 지움
  setTimeout(() => URL.revokeObjectURL(fileUrl), FILE_URL_LIFE_MS);
}
