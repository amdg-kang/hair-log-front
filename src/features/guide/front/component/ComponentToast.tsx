/**
 * 프론트 가이드의 toast · loadingbar 화면(`/guide/front/component/toast`)을 정의한다.
 *
 * `toast()`와 `loadingbar()`의 옵션, 고쳐서 실행할 수 있는 예제, 맞는 쓰임과 틀린 쓰임을 보여준다.
 */
import {
  GuideComponentPage,
  GuidePropsSection,
} from "@/features/guide/GuideComponentPage";
import {
  GuideExample,
  GuideExampleSection,
  GuideHint,
} from "@/features/guide/GuideExample";
import { GuideDescription } from "@/features/guide/GuidePage";
import { GuideProp, GuidePropsTable } from "@/features/guide/GuidePropsTable";
import {
  GuideBad,
  GuideGood,
  GuideUsage,
  GuideUsageSection,
} from "@/features/guide/GuideUsage";

/**
 * toast · loadingbar 가이드 화면을 그린다.
 */
export default function ComponentToast() {
  return (
    <GuideComponentPage
      path={[
        "components/common/toast/Toast",
        "components/common/loadingBar/LoadingBar",
      ]}
    >
      <GuidePropsSection>
        <GuideDescription>
          그리는 컴포넌트(<code>Toast</code>, <code>LoadingBar</code>)는{" "}
          <code>main.tsx</code>에 한 번만 놓여 있습니다. 화면은 함수만 부릅니다.
        </GuideDescription>

        <GuidePropsTable component="toast">
          <GuideProp
            name="message"
            type="string"
            required
            example="ToastBasicExample"
          >
            보여줄 문구. 첫 번째 인자입니다. 한 줄로 짧게 씁니다.
          </GuideProp>
          <GuideProp
            name="type"
            type='"I" | "S" | "W" | "D"'
            defaultValue='"S"'
            example="ToastTypeExample"
          >
            종류. 정보 · 성공 · 주의 · 위험. 아이콘 색이 바뀝니다.
          </GuideProp>
          <GuideProp name="icon" type="string" example="ToastOptionExample">
            아이콘을 바꿀 때 쓰는 Lucide 아이콘 이름. 기본은 <code>type</code>에
            따릅니다.
          </GuideProp>
          <GuideProp
            name="duration"
            type="number"
            defaultValue="2200"
            example="ToastOptionExample"
          >
            떠 있는 시간(ms). 문구가 길 때만 늘립니다.
          </GuideProp>
        </GuidePropsTable>
        <GuidePropsTable component="loadingbar">
          <GuideProp
            name="show"
            type="boolean"
            required
            example="LoadingBarBasicExample"
          >
            첫 번째 인자. <code>true</code>면 켜고 작업 id를 돌려줍니다.{" "}
            <code>false</code>면 그 id의 작업을 끝냅니다.
          </GuideProp>
          <GuideProp name="id" type="string" example="LoadingBarBasicExample">
            끝낼 작업의 id. 끌 때 필수입니다. 켤 때 받은 값을 넘깁니다. 여러
            작업이 겹치면 마지막 작업이 끝나야 닫힙니다.
          </GuideProp>
          <GuideProp
            name="message"
            type="string"
            example="LoadingBarMessageExample"
          >
            스피너 아래에 보여줄 문구. 켤 때만 씁니다.
          </GuideProp>
        </GuidePropsTable>
      </GuidePropsSection>

      <GuideExampleSection>
        <GuideExample file="ToastBasicExample" title="토스트">
          화면 아래에 잠깐 떴다 사라집니다. 복사, 저장처럼 결과가 화면에 바로
          보이는 작업을 가볍게 알립니다. 떠 있는 동안 다시 부르면 새 문구로
          바뀝니다.
          <GuideHint>버튼을 눌러 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="ToastTypeExample" title="종류">
          기본은 성공(S)입니다. 사용자가 꼭 읽어야 하는 오류는 토스트 대신
          알림창(alertLayer)을 씁니다.
        </GuideExample>

        <GuideExample file="ToastOptionExample" title="아이콘·시간">
          작업에 맞는 아이콘으로 바꾸고, 문구가 길면 떠 있는 시간을 늘립니다.
        </GuideExample>

        <GuideExample file="LoadingBarBasicExample" title="로딩 표시">
          화면 전체를 잠그고 가운데에 스피너를 보여줍니다. 0.2초 안에 끝나면
          스피너 없이 잠그기만 합니다. API 호출은 공통 로딩 표시가 있으므로,
          API가 아닌 오래 걸리는 작업에만 씁니다.
          <GuideHint>버튼을 눌러 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="LoadingBarMessageExample" title="문구">
          오래 걸리는 작업은 무엇을 하는지, 얼마나 걸리는지 알려 줍니다.
        </GuideExample>
      </GuideExampleSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="API 호출은 axios 옵션으로"
            code={
              '// userApi.ts\nreturn axios.post("/api/user/upload", form, {\n  loadingMessage: "엑셀 파일을 올리는 중입니다.",\n});'
            }
          >
            API 호출은 기본으로 로딩 표시가 켜집니다. 문구만{" "}
            <code>loadingMessage</code>로 넘깁니다.
          </GuideGood>
          <GuideBad
            title="API 호출을 loadingbar로 감싸기"
            code={
              "const id = loadingbar(true);\nawait getUserList(filter);\nloadingbar(false, { id });"
            }
          >
            로딩 표시가 두 번 켜지고, 에러가 나면 끄는 줄에 닿지 않아 화면이
            잠긴 채로 남습니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="꼭 읽어야 하는 것은 알림창으로"
            code={
              'await alertLayer("파일 형식이 맞지 않습니다.", { type: "D" });'
            }
          >
            사용자가 확인을 눌러야 닫히므로 놓치지 않습니다.
          </GuideGood>
          <GuideBad
            title="오류를 토스트로 알리기"
            code={'toast("파일 형식이 맞지 않습니다.", { type: "D" });'}
          >
            2초 뒤에 사라져 사용자가 무엇이 잘못됐는지 모른 채 지나갈 수
            있습니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideComponentPage>
  );
}
