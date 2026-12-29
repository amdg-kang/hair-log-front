/**
 * 프론트 가이드의 Badge 화면(`/guide/front/component/badge`)을 정의한다.
 *
 * `Badge`의 props, 고쳐서 실행할 수 있는 예제, 맞는 쓰임과 틀린 쓰임을 보여준다.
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
 * Badge 가이드 화면을 그린다.
 */
export default function ComponentBadge() {
  return (
    <GuideComponentPage path="components/common/Badge">
      <GuidePropsSection>
        <GuideDescription>
          표에 없는 <code>&lt;span&gt;</code> 속성(<code>aria-label</code>,{" "}
          <code>tabIndex</code>, <code>ref</code> 등)도 그대로 받습니다.
        </GuideDescription>

        <GuidePropsTable component="Badge">
          <GuideProp
            name="color"
            type='"primary" | "success" | "warning" | "danger" | "gray" | "violet" | "sky"'
            defaultValue='"gray"'
            example={[
              "BadgeColorExample",
              "BadgeBasicExample",
              "BadgeStatusExample",
            ]}
          >
            색. <code>success</code>는 활성, <code>warning</code>은 탈퇴 예정,{" "}
            <code>danger</code>는 정지, <code>gray</code>는 휴면·숨김에 씁니다.{" "}
            <code>violet</code>·<code>sky</code>는 뜻 없이 구분만 하는 색입니다.
          </GuideProp>
          <GuideProp
            name="dot"
            type="boolean"
            defaultValue="false"
            example={["BadgeDotExample", "BadgeStatusExample"]}
          >
            글자 앞에 글자색과 같은 작은 점을 둡니다. 상태에 씁니다.
          </GuideProp>
          <GuideProp
            name="icon"
            type="string"
            example={["BadgeIconExample", "BadgeTooltipExample"]}
          >
            글자 앞에 둘 Lucide 아이콘 이름 (<code>plus</code>,{" "}
            <code>crown</code>
            ). 글자 없이 두면 둥근 원이 되고 <code>aria-label</code>이
            필수입니다.
          </GuideProp>
          <GuideProp
            name="className"
            type="string"
            example="BadgeClassNameExample"
          >
            배치(바깥 여백, 정렬)에만 씁니다. 색은 <code>color</code>로
            고릅니다.
          </GuideProp>
        </GuidePropsTable>
      </GuidePropsSection>

      <GuideExampleSection>
        <GuideExample file="BadgeBasicExample" title="기본">
          아무 값도 주지 않으면 회색 배지입니다. 상태, 등급, 구분처럼 짧은 값을
          보여줍니다.
        </GuideExample>

        <GuideExample file="BadgeColorExample" title="색">
          값과 색의 짝(활성 → <code>success</code>)은 업무마다 다르므로 업무
          화면에서 정합니다.
          <GuideHint>color 값을 바꿔 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="BadgeDotExample" title="점">
          활성·휴면·정지처럼 상태를 나타낼 때 점을 둡니다.
        </GuideExample>

        <GuideExample file="BadgeIconExample" title="아이콘">
          글자 없이 아이콘만 두면 둥근 원이 됩니다. 이때 <code>aria-label</code>
          을 꼭 줍니다.
          <GuideHint>아이콘 이름은 lucide.dev/icons에서 찾습니다</GuideHint>
        </GuideExample>

        <GuideExample file="BadgeClassNameExample" title="배치">
          <code>className</code>에는 바깥 여백·정렬만 넘깁니다. 색은{" "}
          <code>color</code>로 고릅니다.
        </GuideExample>

        <GuideExample file="BadgeStatusExample" title="상태 코드 배지">
          상태 코드별 이름과 색을 화면 위쪽에 한 번 정해 두고 행마다 꺼내
          씁니다. 목록 화면의 상태 열이 이렇게 그립니다.
          <GuideHint>BANNED의 color를 warning으로 바꿔 보세요</GuideHint>
        </GuideExample>

        <GuideExample
          file="BadgeTooltipExample"
          title="아이콘 배지 툴팁"
          device="pc"
        >
          아이콘만 있는 배지는 뜻을 알 수 있게 <code>Tooltip</code>으로
          감쌉니다. 툴팁은 터치로 뜨지 않아 PC 전용입니다.
          <GuideHint>마우스를 올려 보세요</GuideHint>
        </GuideExample>
      </GuideExampleSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="색은 props로"
            code={
              '<Badge color="danger" dot className="ml-2">\n  정지\n</Badge>'
            }
          >
            <code>className</code>에는 배치(<code>ml-2</code>)만 넘깁니다.
          </GuideGood>
          <GuideBad
            title="클래스로 색 덮어쓰기"
            code={
              '<Badge className="bg-red-100 text-red-700">\n  정지\n</Badge>'
            }
          >
            컴포넌트 안의 클래스와 부딪혀 어느 쪽이 적용될지 보장되지 않습니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="아이콘만 있으면 aria-label"
            code='<Badge color="primary" icon="plus" aria-label="추가" />'
          >
            화면 낭독기가 aria-label을 그림의 이름으로 읽습니다.
          </GuideGood>
          <GuideBad
            title="아이콘만 두고 이름 없음"
            code='<Badge color="primary" icon="plus" />'
          >
            아이콘은 화면 낭독기가 읽지 않아, 무슨 배지인지 알 수 없습니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideComponentPage>
  );
}
