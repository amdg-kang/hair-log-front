/**
 * 프론트 가이드의 문자열 유틸 화면(`/guide/front/util/string`)을 정의한다.
 *
 * `stringUtil`의 함수를 함수 표(파라미터, 반환값, 설명)로 보여주고, 고쳐서 실행할 수 있는 예제(동작 표 포함)와 맞는 쓰임·틀린 쓰임을 보여준다.
 */
import {
  GuideCase,
  GuideExample,
  GuideExampleSection,
  GuideHint,
} from "@/features/guide/GuideExample";
import {
  GuideFunction,
  GuideFunctionSection,
  GuideFunctionTable,
  GuideParam,
  GuideReturn,
} from "@/features/guide/GuideFunction";
import { GuideDescription } from "@/features/guide/GuidePage";
import {
  GuideBad,
  GuideGood,
  GuideUsage,
  GuideUsageSection,
} from "@/features/guide/GuideUsage";
import { GuideUtilPage } from "@/features/guide/GuideUtilPage";

/**
 * 문자열 유틸 가이드 화면을 그린다.
 */
export default function UtilString() {
  return (
    <GuideUtilPage path="utils/stringUtil">
      <GuideFunctionSection>
        <GuideDescription>문자열을 다루는 함수입니다.</GuideDescription>
        <GuideFunctionTable>
          <GuideFunction name="getJosa" example="GetJosaExample">
            말 뒤에 붙일 조사(을/를, 은/는, 이/가, 과/와)를 고릅니다.
            <GuideParam name="word" type="string | null | undefined">
              조사를 붙일 말. 값이 없으면(<code>null</code>,{" "}
              <code>undefined</code>) 빈 문자열로 봅니다.
            </GuideParam>
            <GuideParam
              name="josa"
              type='"은" | "는" | "이" | "가" | "을" | "를" | "과" | "와"'
            >
              붙일 조사. 짝(은·는, 이·가, 을·를, 과·와) 중 어느 쪽을 넘겨도 말에
              맞는 쪽을 고릅니다. 을을 넘기든 를을 넘기든 결과가 같습니다.
            </GuideParam>
            <GuideReturn type="string">
              조사 (<code>을</code>, <code>를</code>). 발음을 알 수 없으면 두
              모양 (<code>을(를)</code>)
            </GuideReturn>
          </GuideFunction>
        </GuideFunctionTable>
      </GuideFunctionSection>

      <GuideExampleSection>
        <GuideExample file="GetJosaExample" title="이름 뒤에 조사 붙이기">
          <p>
            항목 이름이나 사용자가 넣은 값 뒤에 조사를 붙여 문구를 만들 때
            씁니다. 폼 입력의 공통 검사(<code>validateForm</code>)도 오류 문구를
            이 함수로 만듭니다. 조사만 돌려주므로 말 뒤에 이어 붙입니다. 말의
            마지막 글자를 읽은 소리에 받침이 있는지로 정합니다.
          </p>
          <ul className="mt-2 list-disc pl-5">
            <li>
              조사: 짝(은·는, 이·가, 을·를, 과·와) 중 어느 쪽을 넘겨도 됨. 넘긴
              조사가 아니라 말에 맞는 쪽을 돌려줌
            </li>
            <li>한글: 받침이 있으면 은·이·을·과, 없으면 는·가·를·와</li>
            <li>
              괄호: 괄호와 그 안의 말은 건너뛰고 괄호 앞의 말에 맞춤. 괄호 안은
              덧붙인 말이기 때문
            </li>
            <li>그 밖의 기호와 공백: 건너뛰고 그 앞의 글자로 판단</li>
            <li>
              숫자: 한글로 읽은 소리. 영(0)·일(1)·삼(3)·육(6)·칠(7)·팔(8)은 받침
              있음. 10, 100처럼 0으로 끝나는 수(십, 백)도 받침 있음
            </li>
            <li>
              영어 대문자: 약어로 보고 알파벳 이름으로 읽음.
              엘(L)·엠(M)·엔(N)·알(R)만 받침 있음
            </li>
            <li>
              영어 소문자: 철자로 발음을 알 수 없어(name → 네임, data → 데이터)
              두 모양을 함께 돌려줌 (<code>을(를)</code>)
            </li>
          </ul>
          친 이름에 맞는 조사를 붙여 안내 문구를 만듭니다.
          <GuideCase call='getJosa("이름", "을")' result='"을"'>
            받침이 있음
          </GuideCase>
          <GuideCase call='getJosa("이름", "를")' result='"을"'>
            짝 중 어느 쪽을 넘겨도 결과가 같음
          </GuideCase>
          <GuideCase call='getJosa("연락처", "을")' result='"를"'>
            받침이 없음
          </GuideCase>
          <GuideCase call='getJosa("연락처", "를")' result='"를"'>
            짝 중 어느 쪽을 넘겨도 결과가 같음
          </GuideCase>
          <GuideCase call='getJosa("어제(1월 12일)", "은")' result='"는"'>
            괄호는 건너뛰고 앞말 '어제'에 맞춤
          </GuideCase>
          <GuideCase call='getJosa("비율(%)", "을")' result='"을"'>
            괄호는 건너뛰고 앞말 '비율'에 맞춤
          </GuideCase>
          <GuideCase call='getJosa("주소1", "을")' result='"을"'>
            숫자는 한글로 읽음 (일)
          </GuideCase>
          <GuideCase call='getJosa("주소2", "을")' result='"를"'>
            숫자는 한글로 읽음 (이)
          </GuideCase>
          <GuideCase call='getJosa("ID", "을")' result='"를"'>
            대문자는 알파벳 이름으로 읽음 (디)
          </GuideCase>
          <GuideCase call='getJosa("URL", "을")' result='"을"'>
            대문자는 알파벳 이름으로 읽음 (엘)
          </GuideCase>
          <GuideCase call='getJosa("name", "은")' result='"은(는)"'>
            소문자로 끝나면 발음을 알 수 없어 둘 다 돌려줌
          </GuideCase>
          <GuideCase call='getJosa("", "을")' result='"을(를)"'>
            읽을 글자가 없으면 둘 다 돌려줌. null, undefined도 같음
          </GuideCase>
          <GuideHint>이름, 주소1, URL, name, 금액(원)을 넣어 보세요</GuideHint>
        </GuideExample>
      </GuideExampleSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="이름이 바뀌는 문구는 getJosa로"
            code={
              'const message = `${label}${getJosa(label, "을")} 입력해 주세요.`;'
            }
          >
            이름에 맞는 조사가 붙습니다. (이름을 입력해 주세요. / 연락처를
            입력해 주세요.)
          </GuideGood>
          <GuideBad
            title="조사를 둘 다 적기"
            code={"const message = `${label}을(를) 입력해 주세요.`;"}
          >
            받침을 알 수 있는 한글 이름에도 '을(를)'이 보입니다. 발음을 알 수
            없는 경우에만 함수가 둘 다 돌려줍니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="이름이 정해진 문구는 그대로 쓰기"
            code='toast("사용자를 삭제했습니다.");'
          >
            이름이 바뀌지 않으면 조사를 직접 적습니다.
          </GuideGood>
          <GuideBad
            title="정해진 이름에 함수 쓰기"
            code={'toast(`사용자${getJosa("사용자", "을")} 삭제했습니다.`);'}
          >
            결과가 늘 같아 읽기만 어려워집니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideUtilPage>
  );
}
