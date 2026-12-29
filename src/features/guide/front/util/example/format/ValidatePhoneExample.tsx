/**
 * 형식 유틸 가이드의 validatePhone 예제를 정의한다.
 */
// @guide-start
import { formatPhone, validatePhone } from "@/utils/formatUtil";

/** 엑셀로 받은 전화번호 목록 */
const UPLOAD_TEL_NO_LIST = [
  "01012345678",
  "010-1234-5678",
  "0212345",
  "15881234",
  "010 1234 5678",
];
// @guide-end

/**
 * 엑셀로 받은 전화번호마다 자릿수가 맞는지 그린다.
 */
export function ValidatePhoneExample() {
  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <ul className="flex flex-col gap-1 text-sm">
        {UPLOAD_TEL_NO_LIST.map((telNo) => (
          <li key={telNo}>
            <code>{telNo}</code> →{" "}
            {validatePhone(telNo) ? formatPhone(telNo) : "자릿수가 맞지 않음"}
          </li>
        ))}
      </ul>

      {/* @guide-end */}
    </div>
  );
}
