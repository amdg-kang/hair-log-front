/**
 * 프론트 가이드의 가이드 작성법 화면(`/guide/front/writing/method`)을 정의한다.
 *
 * 시작하기·공통 컴포넌트·유틸 가이드 화면을 개발자가 직접 쓸 수 있도록,
 * 가이드 컴포넌트가 화면의 어느 영역을 그리는지 표와 그림(공통 컴포넌트는 PC·모바일)으로 보여주고, 만드는 순서, 시작하기 화면 만드는 법, 예제 파일 쓰는 법,
 * 고칠 때 함께 고칠 곳, 마치기 전 확인, 화면에 나오는 오류 문구의 원인을 정리한다.
 * 그림의 영역과 표의 행은 마우스를 올리면 서로 같은 영역을 표시하고, 번호를 누르면 서로 옮겨 간다. (`GuideAreaView`)
 */
import { useState } from "react";
import type { ReactNode } from "react";
import { Badge } from "@/components/common/Badge";
import { Logo } from "@/components/layout/Logo";
import {
  GuideArea,
  GuideAreaNo,
  GuideAreaView,
  GuideBar,
  GuideDeviceHead,
  GuidePhone,
} from "@/features/guide/GuideArea";
import type { GuideAreaRowType } from "@/features/guide/GuideArea";
import { GuideCode } from "@/features/guide/GuideCode";
import type { GuideDeviceType } from "@/features/guide/GuideExample";
import {
  GuideDescription,
  GuideHeading,
  GuideLink,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
import {
  GuideComponentScreenMO,
  GuideComponentScreenPC,
  GuideMockCode,
  GuideMockTocBar,
  GuideStartScreenPC,
  GuideUtilScreenPC,
} from "@/features/guide/GuideScreenPicture";
import { GuideNote, GuideTable } from "@/features/guide/GuideTable";

/** 가이드 화면 구성 표의 행 하나 */
type WritingAreaType = {
  /** 그림과 표의 번호 */
  no: number;

  /** 가이드 컴포넌트 이름 */
  name: ReactNode;

  /** 화면 파일에서 놓는 자리 */
  place: ReactNode;

  /** 하는 일 */
  description: ReactNode;

  /** 모바일에서 다르게 보이면 모바일에서 하는 일. 없으면 `description`을 씀 */
  moDescription?: ReactNode;
};

/** 시작하기 화면 그림의 이름 */
const START_GROUP = "start";

/** 시작하기 화면의 영역 표 */
const START_AREA_LIST: WritingAreaType[] = [
  {
    no: 1,
    name: <code>GuidePage</code>,
    place: "화면 파일의 맨 바깥",
    description: (
      <>
        화면 머리(메뉴의 제목과 설명)와 오른쪽 목차를 그립니다. children에
        구역들을 넣습니다. 공통 컴포넌트·유틸 화면은 틀이 안에서 이것을 쓰므로
        화면 파일에는 쓰지 않습니다.
      </>
    ),
  },
  {
    no: 2,
    name: <code>GuideSection</code>,
    place: (
      <>
        <code>GuidePage</code> 안
      </>
    ),
    description: (
      <>
        구역입니다. <code>title</code>이 목차의 1단계 항목이 됩니다.
      </>
    ),
  },
  {
    no: 3,
    name: <code>GuideDescription</code>,
    place: "구역의 첫 번째 자식",
    description: "제목 아래 설명입니다.",
  },
  {
    no: 4,
    name: <code>GuideHeading</code>,
    place: "구역 안",
    description: "소제목입니다. 목차의 2단계 항목이 됩니다.",
  },
  {
    no: 5,
    name: <code>GuideTable</code>,
    place: "구역 안 어디에나",
    description: (
      <>
        설명 표입니다. 행의 첫 칸이 항목 이름이면{" "}
        <code>&lt;th scope=&quot;row&quot;&gt;</code>로 씁니다.
      </>
    ),
  },
  {
    no: 6,
    name: <code>GuideCode</code>,
    place: "구역 안 어디에나",
    description: "명령, 폴더 구조, 코드 조각을 보여주는 코드 상자입니다.",
  },
  {
    no: 7,
    name: <code>GuideNote</code>,
    place: "구역 안 어디에나",
    description: "안내·주의 상자입니다.",
  },
];

/** 시작하기 화면 파일의 뼈대 */
const START_PAGE_CODE = `/**
 * 프론트 가이드의 개발 환경 화면(\`/guide/front/start/environment\`)을 정의한다.
 *
 * 기술 구성, 실행 환경, 명령, 편집기 설정을 정리한다.
 */
import { GuideCode } from "@/features/guide/GuideCode";
import {
  GuideDescription,
  GuideHeading,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
import { GuideNote, GuideTable } from "@/features/guide/GuideTable";

/** 개발 서버를 띄우는 명령 */
const DEV_COMMAND_CODE = "npm run dev";

/**
 * 개발 환경 가이드 화면을 그린다.
 */
export default function StartEnvironment() {
  return (
    // ① 화면 틀. 화면 머리와 목차를 그림
    <GuidePage>
      {/* ② 구역 */}
      <GuideSection title="기술 구성">
        {/* ③ 제목 아래 설명. 구역의 첫 번째 자식 */}
        <GuideDescription>버전과 설치 방법은 아래에 있습니다.</GuideDescription>

        {/* ⑤ 설명 표 */}
        <GuideTable title="기술 구성">
          <thead>…</thead>
          <tbody>…</tbody>
        </GuideTable>

        {/* ⑦ 안내 상자 */}
        <GuideNote>.env.local은 로컬 환경 파일이 아닙니다.</GuideNote>
      </GuideSection>

      <GuideSection title="명령">
        {/* ④ 소제목 */}
        <GuideHeading>실행</GuideHeading>

        {/* ⑥ 코드 상자 */}
        <GuideCode lang="text" title="PowerShell">
          {DEV_COMMAND_CODE}
        </GuideCode>
      </GuideSection>
    </GuidePage>
  );
}`;

/** 공통 컴포넌트 화면 그림의 이름 */
const COMPONENT_GROUP = "component";

/** 유틸 화면 그림의 이름 */
const UTIL_GROUP = "util";

/** 가이드 화면 구성 표의 열 제목. 번호 열 뒤 */
const AREA_COLUMN_LIST = ["가이드 컴포넌트", "놓는 자리", "하는 일"];

/** 공통 컴포넌트 화면의 영역 표 */
const COMPONENT_AREA_LIST: WritingAreaType[] = [
  {
    no: 1,
    name: <code>GuideComponentPage</code>,
    place: "화면 파일의 맨 바깥",
    description: (
      <>
        안에서 <code>GuidePage</code>로 화면 머리와 오른쪽 목차를 그리고,
        가져오기 구역을 그립니다. <code>path</code>에 컴포넌트 파일의 경로만
        적습니다. (<code>src/</code> 아래, 확장자는 뺌) 목차는{" "}
        <GuideLink target="목차가 만들어지는 방식">
          목차가 만들어지는 방식
        </GuideLink>
        을 봅니다.
      </>
    ),
    moDescription: (
      <>
        PC와 같습니다. 오른쪽 목차 대신 본문 위에 붙는 목차 줄을 그립니다.
        누르면 목차가 펼쳐집니다.
      </>
    ),
  },
  {
    no: 2,
    name: "가져오기 구역",
    place: "쓰지 않음 (자동)",
    description: (
      <>
        <code>path</code>의 파일을 읽어 import 줄, 파일, 종류, 안에서 쓰는 것을
        만듭니다. <code>GuideComponentPage</code>의 첫 번째 자식으로 둔{" "}
        <code>GuideDescription</code>이 이 구역의 설명이 됩니다. 만든 import
        줄이 맞지 않을 때만 <code>importCode</code>를 직접 적습니다.
      </>
    ),
  },
  {
    no: 3,
    name: <code>GuidePropsSection</code>,
    place: (
      <>
        <code>GuideComponentPage</code> 안의 첫 구역
      </>
    ),
    description: (
      <>
        Props 구역입니다. 제목과 공통 설명은 이 컴포넌트가 넣습니다. 함수로
        호출하는 컴포넌트면 제목이 옵션이 됩니다. 넓은 화면에서는 구역 제목이
        구역을 다 지날 때까지 위에 붙어 있습니다.
      </>
    ),
    moDescription:
      "PC와 같습니다. 구역 제목은 위에 붙지 않고, 지금 보는 제목은 목차 줄이 보여줍니다.",
  },
  {
    no: 4,
    name: <code>GuideDescription</code>,
    place: "제목이 있는 가이드 컴포넌트(틀, 구역, 표)의 첫 번째 자식",
    description:
      "제목 아래 설명입니다. 구역의 공통 설명 뒤에 붙으므로 그 화면에만 해당하는 설명만 씁니다.",
  },
  {
    no: 5,
    name: <code>GuidePropsTable</code>,
    place: (
      <>
        <code>GuidePropsSection</code> 안
      </>
    ),
    description: (
      <>
        props 표입니다. <code>component</code>에 컴포넌트 이름을 적습니다. 표
        제목과 목차 항목이 됩니다.
      </>
    ),
    moDescription:
      "표가 행마다 카드 하나로 바뀝니다. 칸 앞에 열 제목(이름, 타입 등)이 붙습니다.",
  },
  {
    no: 6,
    name: <code>GuideProp</code>,
    place: (
      <>
        <code>GuidePropsTable</code> 안
      </>
    ),
    description: (
      <>
        표의 행입니다. <code>name</code>, <code>type</code>,{" "}
        <code>defaultValue</code>, <code>required</code>, <code>example</code>
        (필수)을 받고 children에 설명을 씁니다.
      </>
    ),
    moDescription: "카드 하나가 됩니다. 쓰는 법은 PC와 같습니다.",
  },
  {
    no: 7,
    name: <code>GuideExampleSection</code>,
    place: (
      <>
        <code>GuidePropsSection</code> 다음
      </>
    ),
    description: "예제 구역입니다.",
  },
  {
    no: 8,
    name: <code>GuideExample</code>,
    place: (
      <>
        <code>GuideExampleSection</code> 안
      </>
    ),
    description: (
      <>
        예제 카드입니다. <code>file</code>의 예제 파일을 실행한 결과와 코드를
        보여줍니다. <code>title</code>, <code>device</code>를 받고 children에
        설명을 씁니다. 결과 위에서 PC와 모바일을 골라 봅니다.
      </>
    ),
    moDescription: (
      <>
        PC와 같습니다. 예제 카드의 모바일을 고르면 결과를 폭 375px 상자에
        그립니다. 제목 옆의 prop 버튼은 제목 아래로 내려갑니다.
      </>
    ),
  },
  {
    no: 9,
    name: <code>GuideHint</code>,
    place: (
      <>
        <code>GuideExample</code> 안
      </>
    ),
    description: "코드 위에 보여줄 한 줄 도움말입니다. (예: 값을 바꿔 보세요)",
  },
  {
    no: 10,
    name: <code>GuideUsageSection</code>,
    place: (
      <>
        <code>GuideExampleSection</code> 다음
      </>
    ),
    description: "이렇게 쓰세요 구역입니다.",
  },
  {
    no: 11,
    name: <code>GuideUsage</code>,
    place: (
      <>
        <code>GuideUsageSection</code> 안
      </>
    ),
    description: "맞는 예와 틀린 예 한 쌍을 나란히 놓습니다.",
    moDescription: "맞는 예를 위에, 틀린 예를 아래에 놓습니다.",
  },
  {
    no: 12,
    name: <code>GuideGood</code>,
    place: (
      <>
        <code>GuideUsage</code> 안의 앞
      </>
    ),
    description: (
      <>
        맞는 예입니다. <code>title</code>, <code>code</code>를 받고 children에
        설명을 씁니다.
      </>
    ),
  },
  {
    no: 13,
    name: <code>GuideBad</code>,
    place: (
      <>
        <code>GuideUsage</code> 안의 뒤
      </>
    ),
    description: "틀린 예입니다. children에 왜 틀렸는지 씁니다.",
  },
];

/** 유틸 화면의 영역 표 */
const UTIL_AREA_LIST: WritingAreaType[] = [
  {
    no: 1,
    name: <code>GuideUtilPage</code>,
    place: "화면 파일의 맨 바깥",
    description: (
      <>
        안에서 <code>GuidePage</code>로 화면 머리와 목차를 그리고, 가져오기
        구역을 그립니다. <code>path</code>에 유틸 파일의 경로만 적습니다. (예:{" "}
        <code>utils/dateUtil</code>) 목차는 공통 컴포넌트 화면과 같습니다.
      </>
    ),
  },
  {
    no: 2,
    name: "가져오기 구역",
    place: "쓰지 않음 (자동)",
    description: "공통 컴포넌트 화면과 같습니다.",
  },
  {
    no: 3,
    name: <code>GuideFunctionSection</code>,
    place: (
      <>
        <code>GuideUtilPage</code> 안의 첫 구역
      </>
    ),
    description: "함수 구역입니다.",
  },
  {
    no: 4,
    name: <code>GuideFunctionTable</code>,
    place: (
      <>
        <code>GuideFunctionSection</code> 안
      </>
    ),
    description:
      "함수 표입니다. 제목은 유틸 파일 이름입니다. 유틸 파일이 내보내는 함수와 행을 견줘, 빠뜨린 함수나 없는 함수를 표 위에 알립니다.",
  },
  {
    no: 5,
    name: <code>GuideFunction</code>,
    place: (
      <>
        <code>GuideFunctionTable</code> 안
      </>
    ),
    description: (
      <>
        표의 행입니다. <code>name</code>, <code>example</code>(필수)을 받고
        children에 한 줄 설명과 아래 세 가지를 씁니다.
      </>
    ),
  },
  {
    no: 6,
    name: <code>GuideParam</code>,
    place: (
      <>
        <code>GuideFunction</code> 안
      </>
    ),
    description: (
      <>
        파라미터입니다. <code>name</code>, <code>type</code>을 받고,{" "}
        <code>defaultValue</code>가 있으면 생략할 수 있는 파라미터로 보여줍니다.
      </>
    ),
  },
  {
    no: 7,
    name: <code>GuideReturn</code>,
    place: (
      <>
        <code>GuideFunction</code> 안
      </>
    ),
    description: (
      <>
        반환값입니다. <code>type</code>을 받습니다. 돌려주는 값이 없는 함수는
        생략합니다.
      </>
    ),
  },
  {
    no: 8,
    name: <code>GuideSee</code>,
    place: (
      <>
        <code>GuideFunction</code> 안
      </>
    ),
    description:
      "함께 볼 같은 화면의 함수 이름입니다. 그 함수의 행으로 가는 링크가 됩니다.",
  },
  {
    no: 9,
    name: <code>GuideExampleSection</code>,
    place: (
      <>
        <code>GuideFunctionSection</code> 다음
      </>
    ),
    description:
      "공통 컴포넌트 화면과 같습니다. 유틸 예제는 기기와 상관없어 PC와 모바일을 고르지 않습니다.",
  },
  {
    no: 10,
    name: <code>GuideExample</code>,
    place: (
      <>
        <code>GuideExampleSection</code> 안
      </>
    ),
    description: (
      <>
        공통 컴포넌트 화면과 같습니다. 안에 <code>GuideHint</code>도 둘 수
        있습니다.
      </>
    ),
  },
  {
    no: 11,
    name: <code>GuideCase</code>,
    place: (
      <>
        <code>GuideExample</code> 안
      </>
    ),
    description: (
      <>
        입력에 따른 결과를 동작 표의 행으로 보여줍니다. <code>call</code>,{" "}
        <code>result</code>를 받고 children에 왜 그 결과가 나오는지 씁니다.
      </>
    ),
  },
  {
    no: 12,
    name: <code>GuideUsageSection</code>,
    place: (
      <>
        <code>GuideExampleSection</code> 다음
      </>
    ),
    description: (
      <>
        공통 컴포넌트 화면과 같습니다. (<code>GuideUsage</code>,{" "}
        <code>GuideGood</code>, <code>GuideBad</code>)
      </>
    ),
  },
];

/** 목록 안 글의 클래스 */
const LIST_CLASS =
  "flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted";

/** 목차 그림의 이름 */
const TOC_GROUP = "toc";

/** 목차 그림의 표의 열 제목. 번호 열 뒤 */
const TOC_COLUMN_LIST = [
  "목차 항목",
  "단계",
  "본문의 제목",
  "만드는 가이드 컴포넌트",
];

/** 목차 그림의 표. 목차 항목과 그 항목이 가리키는 본문의 제목 */
const TOC_ROW_LIST: GuideAreaRowType[] = [
  {
    no: 1,
    cellList: [
      "1 가져오기",
      "1단계",
      "가져오기 구역의 제목",
      <>
        <code>GuideComponentPage</code>가 정해진 이름으로 만듦
      </>,
    ],
  },
  {
    no: 2,
    cellList: [
      "2 Props",
      "1단계",
      "Props 구역의 제목",
      <>
        <code>GuidePropsSection</code>이 정해진 이름으로 만듦
      </>,
    ],
  },
  {
    no: 3,
    cellList: [
      "2.1 Badge",
      "2단계",
      "props 표의 제목",
      <>
        <code>GuidePropsTable</code>의 <code>component</code>
      </>,
    ],
  },
  {
    no: 4,
    cellList: [
      "3 예제",
      "1단계",
      "예제 구역의 제목",
      <>
        <code>GuideExampleSection</code>이 정해진 이름으로 만듦
      </>,
    ],
  },
  {
    no: 5,
    cellList: [
      "3.1 색",
      "2단계",
      "예제 카드의 제목",
      <>
        <code>GuideExample</code>의 <code>title</code>
      </>,
    ],
  },
  {
    no: 6,
    cellList: [
      "4 이렇게 쓰세요",
      "1단계",
      "이렇게 쓰세요 구역의 제목",
      <>
        <code>GuideUsageSection</code>이 정해진 이름으로 만듦
      </>,
    ],
  },
];

/** 메뉴 id를 만드는 명령 */
const UUID_CODE = "[guid]::NewGuid()";

/** 목업 메뉴에 넣는 메뉴 하나 */
const MENU_CODE = `{
  id: "새로 만든 UUID",
  label: "Badge",
  screens: [
    {
      id: "새로 만든 UUID",
      title: "Badge",
      description: "배지의 props와 예제를 보여줘요.",
      primary: "Y",
      url: "/guide/front/component/badge",
    },
  ],
},`;

/** 공통 컴포넌트 화면 파일의 뼈대 */
const COMPONENT_PAGE_CODE = `/**
 * 프론트 가이드의 Badge 화면(\`/guide/front/component/badge\`)을 정의한다.
 *
 * \`Badge\`의 props, 고쳐서 실행할 수 있는 예제, 맞는 쓰임과 틀린 쓰임을 보여준다.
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
    // ① 화면 틀. 화면 머리, 목차, ② 가져오기 구역을 그림
    <GuideComponentPage path="components/common/Badge">
      {/* ③ Props 구역 */}
      <GuidePropsSection>
        {/* ⑤ props 표 */}
        <GuidePropsTable component="Badge">
          {/* ⑥ props 표의 행. prop마다 하나 */}
          <GuideProp …>…</GuideProp>
        </GuidePropsTable>
      </GuidePropsSection>

      {/* ⑦ 예제 구역 */}
      <GuideExampleSection>
        {/* ⑧ 예제 카드. 예제 파일마다 하나 */}
        <GuideExample file="BadgeBasicExample" title="기본">
          …
        </GuideExample>
      </GuideExampleSection>

      {/* ⑩ 이렇게 쓰세요 구역 */}
      <GuideUsageSection>
        {/* ⑪ 맞는 예와 틀린 예 한 쌍 */}
        <GuideUsage>
          {/* ⑫ 맞는 예 */}
          <GuideGood title="…" code="…">…</GuideGood>

          {/* ⑬ 틀린 예 */}
          <GuideBad title="…" code="…">…</GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideComponentPage>
  );
}`;

/** props 표를 쓰는 코드 */
const PROP_CODE = `{/* ③ Props 구역 */}
<GuidePropsSection>
  {/* ④ 제목 아래 설명. 구역의 첫 번째 자식 */}
  <GuideDescription>
    표에 없는 <code>&lt;span&gt;</code> 속성(<code>aria-label</code>,{" "}
    <code>ref</code> 등)도 그대로 받습니다.
  </GuideDescription>

  {/* ⑤ props 표 */}
  <GuidePropsTable component="Badge">
    {/* ⑥ props 표의 행 */}
    <GuideProp
      name="color"
      type='"primary" | "success" | "warning" | "danger" | "gray"'
      defaultValue='"gray"'
      example={["BadgeColorExample", "BadgeBasicExample"]}
    >
      색. <code>success</code>는 활성, <code>danger</code>는 정지에 씁니다.
    </GuideProp>

    {/* ⑥ props 표의 행 */}
    <GuideProp
      name="dot"
      type="boolean"
      defaultValue="false"
      example="BadgeDotExample"
    >
      글자 앞에 글자색과 같은 작은 점을 둡니다. 상태에 씁니다.
    </GuideProp>
  </GuidePropsTable>
</GuidePropsSection>`;

/** 예제 카드를 쓰는 코드 */
const EXAMPLE_CARD_CODE = `{/* ⑦ 예제 구역 */}
<GuideExampleSection>
  {/* ⑧ 예제 카드 */}
  <GuideExample file="BadgeColorExample" title="색">
    값과 색의 짝은 업무마다 다르므로 업무 화면에서 정합니다.

    {/* ⑨ 코드 위 도움말 */}
    <GuideHint>color 값을 바꿔 보세요</GuideHint>
  </GuideExample>

  {/* ⑧ 예제 카드. PC 전용 */}
  <GuideExample
    file="BadgeTooltipExample"
    title="아이콘 배지 툴팁"
    device="pc"
  >
    툴팁은 터치로 뜨지 않아 PC 전용입니다.
  </GuideExample>
</GuideExampleSection>`;

/** 이렇게 쓰세요를 쓰는 코드 */
const USAGE_CODE = `{/* ⑩ 이렇게 쓰세요 구역 */}
<GuideUsageSection>
  {/* ⑪ 맞는 예와 틀린 예 한 쌍 */}
  <GuideUsage>
    {/* ⑫ 맞는 예 */}
    <GuideGood
      title="색은 props로"
      code={'<Badge color="danger" dot className="ml-2">\\n  정지\\n</Badge>'}
    >
      <code>className</code>에는 배치(<code>ml-2</code>)만 넘깁니다.
    </GuideGood>

    {/* ⑬ 틀린 예 */}
    <GuideBad
      title="클래스로 색 덮어쓰기"
      code={'<Badge className="bg-red-100 text-red-700">\\n  정지\\n</Badge>'}
    >
      컴포넌트 안의 클래스와 부딪혀 어느 쪽이 적용될지 보장되지 않습니다.
    </GuideBad>
  </GuideUsage>
</GuideUsageSection>`;

/** 유틸 화면 파일의 뼈대 */
const UTIL_PAGE_CODE = `/**
 * 프론트 가이드의 날짜 유틸 화면(\`/guide/front/util/date\`)을 정의한다.
 *
 * \`dateUtil\`의 함수를 함수 표로 보여주고, 고쳐서 실행할 수 있는 예제와 맞는 쓰임·틀린 쓰임을 보여준다.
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
  GuideSee,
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
 * 날짜 유틸 가이드 화면을 그린다.
 */
export default function UtilDate() {
  return (
    // ① 화면 틀. 화면 머리, 목차, ② 가져오기 구역을 그림
    <GuideUtilPage path="utils/dateUtil">
      {/* ③ 함수 구역 */}
      <GuideFunctionSection>
        {/* ④ 함수 표 */}
        <GuideFunctionTable>
          {/* ⑤ 함수 표의 행. 함수마다 하나 */}
          <GuideFunction …>…</GuideFunction>
        </GuideFunctionTable>
      </GuideFunctionSection>

      {/* ⑨ 예제 구역 */}
      <GuideExampleSection>
        {/* ⑩ 예제 카드. 예제 파일마다 하나 */}
        <GuideExample file="AddMonthsExample" title="개월 수 더하기">
          …
        </GuideExample>
      </GuideExampleSection>

      {/* ⑫ 이렇게 쓰세요 구역 */}
      <GuideUsageSection>…</GuideUsageSection>
    </GuideUtilPage>
  );
}`;

/** 함수 표의 행을 쓰는 코드 */
const FUNCTION_CODE = `{/* ⑤ 함수 표의 행 */}
<GuideFunction name="addMonths" example="AddMonthsExample">
  날짜에 개월 수를 더합니다. 음수면 뺍니다.

  {/* ⑥ 파라미터. 파라미터마다 하나 */}
  <GuideParam name="value" type="string">
    날짜 (<code>yyyyMMdd</code>)
  </GuideParam>

  {/* ⑥ 파라미터 */}
  <GuideParam name="monthCount" type="number">
    더할 개월 수. 음수면 뺌. 1년은 12
  </GuideParam>

  {/* ⑦ 반환값 */}
  <GuideReturn type="string">
    더한 날짜 (<code>yyyyMMdd</code>)
  </GuideReturn>

  {/* ⑧ 함께 보기 */}
  <GuideSee>addDays</GuideSee>
</GuideFunction>`;

/** 동작 표를 쓰는 코드 */
const CASE_CODE = `{/* ⑩ 예제 카드 */}
<GuideExample file="AddMonthsExample" title="개월 수 더하기">
  결과 달에 같은 날이 없으면 그 달의 마지막 날이 됩니다.

  {/* ⑪ 동작 표의 행. 입력마다 하나 */}
  <GuideCase call='addMonths("20260331", -1)' result='"20260228"'>
    2월에 31일이 없어 그 달의 마지막 날
  </GuideCase>

  {/* ⑪ 동작 표의 행 */}
  <GuideCase call='addMonths("20260228", -1)' result='"20260131"'>
    마지막 날은 마지막 날로
  </GuideCase>

  {/* 코드 위 도움말 (공통 컴포넌트 표의 ⑨) */}
  <GuideHint>기준일과 개월 수를 바꿔 보세요</GuideHint>
</GuideExample>`;

/** 예제 폴더의 구조 */
const EXAMPLE_FOLDER_CODE = `features/guide/front/component/
├─ ComponentBadge.tsx        화면 파일
└─ example/
   └─ badge/                 화면 URL의 마지막 구간
      ├─ BadgeBasicExample.tsx
      ├─ BadgeDotExample.tsx
      └─ …`;

/** 예제 파일 하나 */
const EXAMPLE_FILE_CODE = `/**
 * Badge 가이드의 점(dot) 예제를 정의한다.
 */
// @guide-start
import { Badge } from "@/components/common/Badge";
// @guide-end

/**
 * 글자 앞에 점이 있는 상태 배지를 그린다.
 */
export function BadgeDotExample() {
  return (
    // @guide-start
    <div className="flex items-center gap-2">
      <Badge color="success" dot>
        활성
      </Badge>
      <Badge color="danger" dot>
        정지
      </Badge>
    </div>
    // @guide-end
  );
}`;

/** JSX 안에서 보여줄 부분을 고르는 코드 */
const JSX_MARK_CODE = `return (
  <div className="flex max-w-md flex-col gap-2">
    {/* @guide-start */}
    <DatePicker name="baseDt" label="기준일" value={baseDt} onChange={setBaseDt} />

    <p className="text-sm">결과: {formatDate(resultDt)}</p>

    {/* @guide-end */}
    <p className="text-sm text-text-muted">resultDt: {resultDt}</p>
  </div>
);`;

/** 작업을 마치기 전에 돌릴 명령 */
const FINISH_COMMAND_CODE = `npm run format:check
npm run lint
npm run build:prod`;

/**
 * 가이드 작성법 화면을 그린다.
 */
export default function WritingMethod() {
  const [componentDevice, setComponentDevice] = useState<GuideDeviceType>("pc");
  const [tocDevice, setTocDevice] = useState<GuideDeviceType>("pc");

  return (
    <GuidePage>
      <GuideSection title="가이드 화면 구성">
        <GuideDescription>
          가이드 화면은 가이드 컴포넌트(<code>src/features/guide/</code>에 있는,
          이름이 <code>Guide</code>로 시작하는 컴포넌트)를 조합해 만듭니다.
          그림과 표는 개발자가 처음 여는 화면 파일(시작하기{" "}
          <code>StartXxx.tsx</code>, 공통 컴포넌트 <code>ComponentXxx.tsx</code>
          , 유틸 <code>UtilXxx.tsx</code>)에 쓰는 코드를 기준으로 합니다. 아래
          그림은 실제 가이드 화면을 작게 그린 것입니다. 표나 그림에 마우스를
          올리면 서로 같은 영역이 표시되고, 번호를 누르면 서로 옮겨 갑니다.
          가이드 컴포넌트마다의 화면의 위치, props, 예제는 가이드 컴포넌트
          화면에 있습니다.
        </GuideDescription>

        <GuideHeading>시작하기 화면</GuideHeading>
        <p className="text-sm leading-relaxed text-text-muted">
          개발 환경 화면입니다. 지침의 규칙을 보여주는 화면으로, 화면 파일(
          <code>StartXxx.tsx</code>)이 <code>GuidePage</code>를 직접 씁니다.
          가이드 컴포넌트는 표의 위에서 아래 순서대로 씁니다.
        </p>
        <GuideAreaView
          group={START_GROUP}
          title="시작하기 화면의 가이드 컴포넌트"
          columnList={AREA_COLUMN_LIST}
          rowList={START_AREA_LIST.map((area) => toGuideAreaRow(area, "pc"))}
          tableFirst
        >
          <GuideStartScreenPC />
        </GuideAreaView>

        <GuideHeading>공통 컴포넌트 화면</GuideHeading>
        <GuideDeviceHead
          device={componentDevice}
          onChangeDevice={setComponentDevice}
        >
          Badge 화면입니다. 가이드 컴포넌트는 표의 위에서 아래 순서대로 화면
          파일에 씁니다. 화면 파일은 PC와 모바일이 같고, 모바일에서는 배치만
          바뀝니다.
        </GuideDeviceHead>

        {/* 고른 기기의 표와 그림만 그림 */}
        {componentDevice === "pc" ? (
          <GuideAreaView
            group={COMPONENT_GROUP}
            title="공통 컴포넌트 화면의 가이드 컴포넌트"
            columnList={AREA_COLUMN_LIST}
            rowList={COMPONENT_AREA_LIST.map((area) =>
              toGuideAreaRow(area, "pc"),
            )}
            tableFirst
          >
            <GuideComponentScreenPC />
          </GuideAreaView>
        ) : (
          <GuideAreaView
            group={COMPONENT_GROUP}
            title="공통 컴포넌트 화면의 가이드 컴포넌트"
            columnList={AREA_COLUMN_LIST}
            rowList={COMPONENT_AREA_LIST.map((area) =>
              toGuideAreaRow(area, "mobile"),
            )}
            tableFirst
          >
            <GuideComponentScreenMO />
          </GuideAreaView>
        )}

        <GuideNote>
          모바일에서 바뀌는 배치(목차 줄, 카드로 바뀌는 표, 위아래로 놓이는 맞는
          예·틀린 예)는 가이드 컴포넌트가 합니다. 화면 파일에서 모바일을 위해
          따로 쓸 것은 없습니다. 기준 화면은 <code>ComponentButton.tsx</code>
          입니다.
        </GuideNote>

        <GuideHeading>유틸 화면</GuideHeading>
        <p className="text-sm leading-relaxed text-text-muted">
          날짜 유틸 화면입니다. 공통 컴포넌트 화면과 구조가 같고, Props 구역
          자리에 함수 구역이 옵니다. 모바일 배치도 공통 컴포넌트 화면과
          같습니다. 기준 화면은 <code>UtilDate.tsx</code>입니다.
        </p>
        <GuideAreaView
          group={UTIL_GROUP}
          title="유틸 화면의 가이드 컴포넌트"
          columnList={AREA_COLUMN_LIST}
          rowList={UTIL_AREA_LIST.map((area) => toGuideAreaRow(area, "pc"))}
          tableFirst
        >
          <GuideUtilScreenPC />
        </GuideAreaView>

        <GuideHeading>목차가 만들어지는 방식</GuideHeading>
        <p className="text-sm leading-relaxed text-text-muted">
          목차는 화면 파일에 따로 쓰지 않습니다. 화면을 그린 뒤 틀(
          <code>GuidePage</code>)이 아래 가이드 컴포넌트가 그린 제목을 화면에
          놓인 순서대로 모아 만듭니다. 이 가이드 컴포넌트 밖에서{" "}
          <code>&lt;h2&gt;</code>·<code>&lt;h3&gt;</code>를 직접 쓰면 목차에
          들어가지 않습니다.
        </p>
        <GuideDeviceHead device={tocDevice} onChangeDevice={setTocDevice}>
          Badge 화면의 목차입니다. 목차 항목과 그 항목이 가리키는 본문의 제목에
          같은 번호를 붙였습니다. 본문 제목 오른쪽은 그 제목을 만드는 가이드
          컴포넌트와 값입니다. 노랗게 칠한 값이 목차에 들어갑니다. 마우스를
          올리면 두 곳이 함께 표시됩니다.
        </GuideDeviceHead>

        {/* 고른 기기의 그림만 그림. 표는 같음 */}
        <GuideAreaView
          group={TOC_GROUP}
          title="목차 항목과 본문의 제목"
          columnList={TOC_COLUMN_LIST}
          rowList={TOC_ROW_LIST}
          tableFirst
        >
          {tocDevice === "pc" ? <TocPCScreen /> : <TocMOScreen />}
        </GuideAreaView>

        <GuideTable title="목차 항목을 만드는 가이드 컴포넌트">
          <thead>
            <tr>
              <th scope="col">목차 항목</th>
              <th scope="col">만드는 가이드 컴포넌트</th>
              <th scope="col">목차에 보이는 이름</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1단계 (구역)</th>
              <td>
                <code>GuideSection</code>
              </td>
              <td>
                <code>title</code>
              </td>
            </tr>
            <tr>
              <th scope="row">1단계 (정해진 구역)</th>
              <td>
                <>
                  <code>GuideComponentPage</code>·<code>GuideUtilPage</code>,{" "}
                  <code>GuidePropsSection</code>,{" "}
                  <code>GuideFunctionSection</code>,{" "}
                  <code>GuideExampleSection</code>,{" "}
                  <code>GuideUsageSection</code>
                </>
              </td>
              <td>
                가져오기, Props(함수로 호출하는 컴포넌트는 옵션), 함수, 예제,
                이렇게 쓰세요
              </td>
            </tr>
            <tr>
              <th scope="row">1단계 (컴포넌트별 구역)</th>
              <td>
                <code>GuideComponentSection</code>
              </td>
              <td>
                <>
                  <code>component</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">2단계 (소제목)</th>
              <td>
                <code>GuideHeading</code>
              </td>
              <td>children의 글자</td>
            </tr>
            <tr>
              <th scope="row">2단계 (props 표)</th>
              <td>
                <code>GuidePropsTable</code>
              </td>
              <td>
                <>
                  <code>component</code>. <code>GuideComponentSection</code>{" "}
                  안이면 Props
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">2단계 (함수 표)</th>
              <td>
                <code>GuideFunctionTable</code>
              </td>
              <td>
                <>
                  유틸 파일 이름 (<code>dateUtil</code>)
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">2단계 (예제 카드)</th>
              <td>
                <code>GuideExample</code>
              </td>
              <td>
                <code>title</code>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <ul className={LIST_CLASS}>
          <li>
            순번은 구역이 <code>1</code>, <code>2</code>, 구역 안의 항목이{" "}
            <code>1.1</code>, <code>1.2</code>로 자동으로 붙고, 본문의 제목
            앞에도 같은 순번이 붙습니다. 목차는 2단계까지입니다.
          </li>
          <li>
            목차의 이름이 바로가기 대상 이름이 됩니다. 한 화면에서 구역과
            소제목의 제목이 겹치면 화면 위에 빨갛게 알립니다.{" "}
            <code>GuideLink</code>의 <code>target</code>에는 이 제목을 그대로
            적습니다. (예제 카드는 제목이 아니라 예제 파일 이름이 대상 이름)
          </li>
          <li>
            넓은 화면(폭 1280px 이상)은 오른쪽에 목차를 둡니다. 접으면 번호만
            남고, 접은 상태는 다른 가이드 화면에서도 유지됩니다. 그보다 좁은
            화면(모바일 포함)은 본문 위에 붙는 목차 줄에 지금 보는 항목을
            보여주고, 누르면 목차가 펼쳐집니다.
          </li>
          <li>
            스크롤하면 지금 보는 항목이 표시됩니다. 항목을 누르면 그 제목으로
            스크롤하고 잠깐 강조합니다. 주소(#)는 바뀌지 않습니다.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="전체 순서">
        <GuideDescription>
          지침에 규칙을 새로 정하거나, 컴포넌트나 유틸을 하나 새로 만들면 아래
          순서로 가이드 화면도 함께 만듭니다. 개발자는 가이드를 보고 규칙을
          따르고 코드를 복사해 쓰므로, 가이드가 없거나 틀리면 틀린 코드가 화면에
          퍼집니다. 4·5번의 경로는 <code>src/features/guide/front/</code>{" "}
          아래입니다.
        </GuideDescription>

        <GuideTable title="가이드를 만드는 순서">
          <thead>
            <tr>
              <th scope="col">순서</th>
              <th scope="col">시작하기</th>
              <th scope="col">공통 컴포넌트</th>
              <th scope="col">유틸</th>
              <th scope="col">화면 템플릿</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1. 대상 만들기</th>
              <td>
                <>
                  <code>front/CLAUDE.md</code>의 절
                </>
              </td>
              <td>
                <code>components/common/Xxx.tsx</code>
              </td>
              <td>
                <code>utils/xxxUtil.ts</code>
              </td>
              <td>화면 종류 (목록, 입력 등)</td>
            </tr>
            <tr>
              <th scope="row">2. URL 정하기</th>
              <td>
                <code>/guide/front/start/xxx</code>
              </td>
              <td>
                <code>/guide/front/component/xxx</code>
              </td>
              <td>
                <code>/guide/front/util/xxx</code>
              </td>
              <td>
                <code>/guide/front/template/xxx</code>
              </td>
            </tr>
            <tr>
              <th scope="row">3. 메뉴 넣기</th>
              <td>
                <>
                  <code>temp/data/menu.ts</code>의 시작하기 그룹
                </>
              </td>
              <td>
                <>
                  <code>temp/data/menu.ts</code>의 공통 컴포넌트 그룹
                </>
              </td>
              <td>
                <>
                  <code>temp/data/menu.ts</code>의 유틸 그룹
                </>
              </td>
              <td>
                <>
                  <code>temp/data/menu.ts</code>의 화면 템플릿 그룹
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">4. 화면 파일 만들기</th>
              <td>
                <code>start/StartXxx.tsx</code>
              </td>
              <td>
                <code>component/ComponentXxx.tsx</code>
              </td>
              <td>
                <code>util/UtilXxx.tsx</code>
              </td>
              <td>
                <code>template/TemplateXxx.tsx</code>
              </td>
            </tr>
            <tr>
              <th scope="row">5. 예제 파일 만들기</th>
              <td>없음 (코드 상자로 보여줌)</td>
              <td>
                <code>component/example/xxx/</code>
              </td>
              <td>
                <code>util/example/xxx/</code>
              </td>
              <td>
                <code>template/example/xxx/</code>
              </td>
            </tr>
            <tr>
              <th scope="row">6. 잇기</th>
              <td>
                <>지침의 &quot;가이드&quot; 절 표에 행 추가</>
              </td>
              <td>
                <>
                  <code>GuideProp</code>의 <code>example</code>
                </>
              </td>
              <td>
                <>
                  <code>GuideFunction</code>의 <code>example</code>
                </>
              </td>
              <td>
                <>지침의 &quot;가이드&quot; 절 표에 행 추가</>
              </td>
            </tr>
            <tr>
              <th scope="row">7. 확인</th>
              <td colSpan={4}>
                화면을 열어 빨간 표시가 없는지 보고, 검사 명령 세 개를
                통과시킵니다.
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideNote>
          1번에서 파일을 둘 곳과 이름은 폴더 규칙·네이밍 규칙 화면을, 주석은
          코드 규칙 화면을 따릅니다. 가이드 화면은 이름과 경로가 정해지면
          순서대로 만들기만 하면 됩니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="시작하기 화면 만들기">
        <GuideDescription>
          시작하기 화면은 지침(<code>front/CLAUDE.md</code>)의 규칙을 개발자가
          읽기 쉽게 요약해 보여주는 화면입니다. 실행하는 예제 대신 코드 상자와
          표로 씁니다. 개발 환경 화면(<code>StartEnvironment.tsx</code>)을
          기준으로 합니다. 코드 주석의 ①~⑦은{" "}
          <GuideLink target="시작하기 화면">시작하기 화면</GuideLink> 표의
          번호입니다.
        </GuideDescription>

        <GuideHeading>지침의 절과 화면 정하기</GuideHeading>
        <ul className={LIST_CLASS}>
          <li>
            규칙의 원본은 지침입니다. 지침에 절을 새로 만들거나 바꾸면, 그 절을
            보여줄 시작하기 화면을 정합니다. 이미 있는 화면에 넣을 수 있으면 그
            화면에 구역을 더합니다.
          </li>
          <li>
            화면을 새로 만들거나 표에 없는 절을 화면에 담으면, 지침의
            &quot;가이드&quot; 절 표에 (지침의 절 | 가이드 화면) 행을 더합니다.
            지침을 고치는 사람이 이 표를 보고 함께 고칠 화면을 찾습니다.
          </li>
          <li>
            가이드는 지침을 요약한 것입니다. 둘이 다르면 지침이 맞으므로, 지침을
            고칠 때 화면도 같은 작업에서 고칩니다.
          </li>
        </ul>

        <GuideHeading>시작하기 메뉴와 파일</GuideHeading>
        <GuideTable title="시작하기 메뉴와 파일">
          <thead>
            <tr>
              <th scope="col">항목</th>
              <th scope="col">규칙</th>
              <th scope="col">개발 환경</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">URL</th>
              <td>
                <>
                  <code>/guide/front/start/</code> + 화면 이름. 소문자, 여러
                  단어는 kebab-case
                </>
              </td>
              <td>
                <code>/guide/front/start/environment</code>
              </td>
            </tr>
            <tr>
              <th scope="row">화면 파일</th>
              <td>
                <>
                  URL 규칙대로 <code>Start</code> + 마지막 구간의 PascalCase
                </>
              </td>
              <td>
                <code>features/guide/front/start/StartEnvironment.tsx</code>
              </td>
            </tr>
            <tr>
              <th scope="row">메뉴</th>
              <td>
                <>
                  <code>temp/data/menu.ts</code>의 프론트 가이드 &gt; 시작하기
                  그룹. id는 새로 만든 UUID
                </>
              </td>
              <td>개발 환경</td>
            </tr>
          </tbody>
        </GuideTable>

        <GuideHeading>시작하기 화면 파일</GuideHeading>
        <GuideCode title="features/guide/front/start/StartEnvironment.tsx">
          {START_PAGE_CODE}
        </GuideCode>

        <GuideHeading>시작하기 화면 쓰는 법</GuideHeading>
        <ul className={LIST_CLASS}>
          <li>
            화면에 보이는 글은 모두 children으로 씁니다. 길게 보여줄 코드와
            명령은 화면 파일 위쪽에 상수(<code>XXX_CODE</code>)로 두고{" "}
            <code>GuideCode</code>에 넘깁니다.
          </li>
          <li>
            시작하기 화면에는 예제 카드(<code>GuideExample</code>)를 두지
            않습니다. 실행해 보여줄 것이 있으면 그 공통 컴포넌트·유틸 화면의
            예제에 둡니다.
          </li>
          <li>
            화면을 흉내 낸 그림이 필요하면 <code>GuideAreaView</code>로 그림과
            영역 표를 함께 그립니다. (화면 구성 화면)
          </li>
          <li>
            다른 가이드 화면으로 보낼 때는 글로 안내하거나 버튼에서{" "}
            <code>navigate()</code>로 이동합니다. <code>GuideLink</code>는 같은
            화면 안에서만 옮겨 갑니다.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="공통 컴포넌트 가이드 만들기">
        <GuideDescription>
          이미 있는 Badge 화면을 처음부터 만든다고 보고 따라 합니다. 메뉴의 공통
          컴포넌트 &gt; Badge를 열어 완성된 화면과 비교할 수 있습니다. 코드
          주석의 ①~⑬은{" "}
          <GuideLink target="공통 컴포넌트 화면">공통 컴포넌트 화면</GuideLink>
          표의 번호입니다.
        </GuideDescription>

        <GuideHeading>URL과 파일 이름 정하기</GuideHeading>
        <GuideTable title="URL과 파일 이름">
          <thead>
            <tr>
              <th scope="col">항목</th>
              <th scope="col">규칙</th>
              <th scope="col">Badge</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">URL</th>
              <td>
                <>
                  <code>/guide/front/component/</code> + 컴포넌트 이름. 소문자,
                  여러 단어는 kebab-case
                </>
              </td>
              <td>
                <code>/guide/front/component/badge</code>
              </td>
            </tr>
            <tr>
              <th scope="row">화면 파일</th>
              <td>
                <>
                  URL 규칙대로 <code>Component</code> + 마지막 구간의 PascalCase
                </>
              </td>
              <td>
                <code>features/guide/front/component/ComponentBadge.tsx</code>
              </td>
            </tr>
            <tr>
              <th scope="row">예제 폴더</th>
              <td>
                <>
                  화면 파일 옆 <code>example/</code> + URL의 마지막 구간
                </>
              </td>
              <td>
                <code>features/guide/front/component/example/badge/</code>
              </td>
            </tr>
            <tr>
              <th scope="row">예제 파일</th>
              <td>
                <>
                  대상 + 내용 + <code>Example</code>
                </>
              </td>
              <td>
                <code>BadgeDotExample.tsx</code>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <p className="text-sm leading-relaxed text-text-muted">
          함께 써야 의미가 있는 컴포넌트(<code>Button</code>과{" "}
          <code>ButtonGroup</code>)는 한 화면에 둡니다. 여러 단어 URL의 예는{" "}
          <code>/guide/front/component/search-panel</code> →{" "}
          <code>ComponentSearchPanel.tsx</code>,{" "}
          <code>example/search-panel/</code>
          입니다.
        </p>

        <GuideHeading>메뉴 넣기</GuideHeading>
        <p className="text-sm leading-relaxed text-text-muted">
          <code>src/temp/data/menu.ts</code>의 프론트 가이드 &gt; 공통 컴포넌트
          그룹 끝에 메뉴를 넣습니다. id 두 개는 PowerShell에서 새로 만들어
          넣습니다. 다른 메뉴의 id를 복사해 쓰지 않습니다.
        </p>
        <GuideCode lang="text" title="PowerShell — id 만들기">
          {UUID_CODE}
        </GuideCode>
        <GuideCode title="src/temp/data/menu.ts">{MENU_CODE}</GuideCode>
        <GuideNote type="warn">
          자동 라우터는 메뉴에 있는 화면만 라우트로 만듭니다. 메뉴를 빠뜨리면
          주소를 쳐도 404가 뜹니다. 백엔드가 생기면 로컬·개발 DB에도 넣고, 운영
          DB에는 넣지 않습니다.
        </GuideNote>

        <GuideHeading>화면 파일 만들기</GuideHeading>
        <p className="text-sm leading-relaxed text-text-muted">
          기준 화면(<code>ComponentButton.tsx</code>)이나 비슷한 화면을 복사해
          컴포넌트 이름만 바꿔 시작합니다. 구역은 Props → 예제 → 이렇게 쓰세요
          순서입니다. 화면에 보이는 글은 모두 children으로 쓰고, 변수에 모아
          두지 않습니다. 화면 파일만 읽어도 화면의 모양을 알 수 있게 하기
          위해서입니다.
        </p>
        <GuideCode title="features/guide/front/component/ComponentBadge.tsx">
          {COMPONENT_PAGE_CODE}
        </GuideCode>

        <GuideHeading>Props 표 쓰기</GuideHeading>
        <GuideCode title="Props 구역">{PROP_CODE}</GuideCode>
        <ul className={LIST_CLASS}>
          <li>
            컴포넌트의 모든 prop을 씁니다. <code>className</code>도 씁니다.
            받기만 하고 그대로 넘기는 HTML 태그의 속성은 표에 쓰지 않고{" "}
            <code>GuideDescription</code>에 한 줄로 알립니다.
          </li>
          <li>
            <code>type</code>과 <code>defaultValue</code>는 컴포넌트 코드에 적힌
            그대로 씁니다. 문자열 값은 따옴표까지 씁니다.
          </li>
          <li>
            <code>example</code>에는 그 prop을 실제로 쓰는 예제의 파일 이름을
            적습니다. 필수라 빠뜨리면 빌드가 실패합니다. 여러 예제가 쓰면 배열로
            적습니다.
          </li>
          <li>
            설명에는 무엇인지와 언제 쓰는지를 씁니다. 타입을 보면 알 수 있는
            내용은 다시 쓰지 않습니다.
          </li>
        </ul>

        <GuideHeading>예제 카드 쓰기</GuideHeading>
        <GuideCode title="예제 구역">{EXAMPLE_CARD_CODE}</GuideCode>
        <ul className={LIST_CLASS}>
          <li>
            표의 <code>example</code>에 적은 파일마다 카드를 하나 둡니다. 예제
            파일 만드는 법은{" "}
            <GuideLink target="예제 파일 쓰는 법">예제 파일 쓰는 법</GuideLink>
            에 있습니다.
          </li>
          <li>
            <code>title</code>은 목차와 표의 예제 칸에도 보입니다. 짧게 무엇을
            보여주는 예제인지 씁니다.
          </li>
          <li>
            카드 제목 옆의 prop 버튼은 그 예제를 가리키는 표의 행에서 자동으로
            만들어집니다. 카드에는 따로 적지 않습니다.
          </li>
          <li>
            PC에서만 동작하는 예제(툴팁 등)는 <code>device=&quot;pc&quot;</code>
            를 줍니다.
          </li>
          <li>
            다른 컴포넌트 안에 두는 컴포넌트(표의 행, 카드 안의 도움말 등)의
            예제는 상위 컴포넌트를 구역까지 함께 보여주고, 카드의{" "}
            <code>focus</code>에 그 컴포넌트 이름을 적어 코드의 그 줄을
            칠합니다.
          </li>
        </ul>

        <GuideHeading>이렇게 쓰세요 쓰기</GuideHeading>
        <GuideCode title="이렇게 쓰세요 구역">{USAGE_CODE}</GuideCode>
        <ul className={LIST_CLASS}>
          <li>
            리뷰에서 자주 고치는 쓰임을 맞는 예와 틀린 예 한 쌍으로 씁니다. 틀린
            예에는 왜 틀렸는지 씁니다.
          </li>
          <li>
            <code>code</code>는 실행하지 않는 코드 조각입니다. 줄바꿈은{" "}
            <code>\n</code>으로 씁니다.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="유틸 가이드 만들기">
        <GuideDescription>
          순서는 공통 컴포넌트 가이드와 같습니다. 여기에는 다른 점만 적습니다.
          날짜 유틸 화면(<code>UtilDate.tsx</code>)을 기준으로 합니다. 코드
          주석의 ①~⑫는 <GuideLink target="유틸 화면">유틸 화면</GuideLink> 표의
          번호입니다.
        </GuideDescription>

        <GuideHeading>공통 컴포넌트 화면과 다른 점</GuideHeading>
        <GuideTable title="공통 컴포넌트 화면과 다른 점">
          <thead>
            <tr>
              <th scope="col">항목</th>
              <th scope="col">공통 컴포넌트</th>
              <th scope="col">유틸</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">URL</th>
              <td>
                <code>/guide/front/component/badge</code>
              </td>
              <td>
                <>
                  <code>/guide/front/util/date</code> (유틸 파일 이름에서{" "}
                  <code>Util</code>을 뺀 것)
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">화면 파일</th>
              <td>
                <code>ComponentBadge.tsx</code>
              </td>
              <td>
                <code>UtilDate.tsx</code>
              </td>
            </tr>
            <tr>
              <th scope="row">틀</th>
              <td>
                <code>GuideComponentPage</code>
              </td>
              <td>
                <code>GuideUtilPage</code>
              </td>
            </tr>
            <tr>
              <th scope="row">첫 구역</th>
              <td>
                <>
                  <code>GuidePropsSection</code> &gt;{" "}
                  <code>GuidePropsTable</code>
                </>
              </td>
              <td>
                <>
                  <code>GuideFunctionSection</code> &gt;{" "}
                  <code>GuideFunctionTable</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">예제</th>
              <td>PC와 모바일을 골라 봄</td>
              <td>
                <>
                  기기를 고르지 않음. 입력별 결과를 <code>GuideCase</code>로
                  보여줌
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>

        <GuideHeading>유틸 화면 파일</GuideHeading>
        <GuideCode title="features/guide/front/util/UtilDate.tsx">
          {UTIL_PAGE_CODE}
        </GuideCode>

        <GuideHeading>함수 표 쓰기</GuideHeading>
        <GuideCode title="함수 표의 행">{FUNCTION_CODE}</GuideCode>
        <ul className={LIST_CLASS}>
          <li>
            유틸 파일이 내보내는 모든 함수를 씁니다. 빠뜨리거나 없는 함수를
            적으면 표 위에 빨갛게 알립니다.
          </li>
          <li>
            행에는 한 줄 설명, 파라미터, 반환값, 함께 보기만 둡니다. 길게 설명할
            동작(읽는 규칙, 주의할 입력 등)은 예제 카드의 설명에 씁니다. 표 칸이
            길어지면 읽기 어렵습니다.
          </li>
          <li>
            설명은 소스의 JSDoc보다 자세히 씁니다. JSDoc은 편집기 툴팁에
            보이므로 짧게 두고, 언제 쓰는지와 경계에 있는 입력의 결과는 가이드에
            씁니다.
          </li>
          <li>
            파라미터 이름과 설명이 바뀐 것은 화면이 잡지 못합니다. 함수를 고치면
            행도 함께 맞춥니다.
          </li>
        </ul>

        <GuideHeading>동작 표 쓰기</GuideHeading>
        <GuideCode title="예제 카드 안의 동작 표">{CASE_CODE}</GuideCode>
        <ul className={LIST_CLASS}>
          <li>
            경계에 있는 입력(말일, 윤년, 빈 값 등)의 결과를{" "}
            <code>GuideCase</code>로 둡니다.
          </li>
          <li>
            <code>result</code>는 손으로 계산하지 않고 함수를 실제로 불러 확인한
            값을 씁니다. 예제 카드의 코드에 그 입력을 넣고 실행하면 확인할 수
            있습니다. 틀린 값을 적으면 개발자가 그대로 믿습니다.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="화면 템플릿 가이드 만들기">
        <GuideDescription>
          화면 템플릿은 공통 컴포넌트를 조합한 화면 한 종류(목록, 입력 등)의
          구성을 보여줍니다. 새 컴포넌트를 만들지 않고 있는 것을 조합합니다.
          목록 화면(<code>TemplateList.tsx</code>)을 기준으로 합니다.
        </GuideDescription>

        <GuideTable title="화면 템플릿 화면의 구역">
          <thead>
            <tr>
              <th scope="col">순서</th>
              <th scope="col">구역</th>
              <th scope="col">담는 것</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1</th>
              <td>화면 구성</td>
              <td>
                영역 표(영역, 컴포넌트, 필수 여부, 놓는 것)와 뼈대 코드(
                <code>GuideCode</code>)
              </td>
            </tr>
            <tr>
              <th scope="row">2</th>
              <td>배치</td>
              <td>영역별 PC·모바일 배치 표. 입력 화면은 칸 배치도 함께</td>
            </tr>
            <tr>
              <th scope="row">3</th>
              <td>화면 종류별 구역</td>
              <td>
                목록의 조회와 페이징의 흐름, 입력의 묶기처럼 그 화면에만 있는 것
              </td>
            </tr>
            <tr>
              <th scope="row">4</th>
              <td>
                예제 (<code>GuideExampleSection</code>)
              </td>
              <td>
                <code>Page</code>로 감싼 화면 하나씩. 빠질 수 있는 영역은 뺀
                경우도 예제로 둠
              </td>
            </tr>
            <tr>
              <th scope="row">5</th>
              <td>
                이렇게 쓰세요 (<code>GuideUsageSection</code>)
              </td>
              <td>화면에서 배치를 직접 만드는 등 자주 틀리는 것</td>
            </tr>
          </tbody>
        </GuideTable>

        <ul className={LIST_CLASS}>
          <li>
            예제는 개발자가 복사해 새 화면을 시작하는 소스입니다. 머리말부터
            버튼 줄까지 화면 하나를 그대로 담고, 업무 화면의 규칙을 모두
            지킵니다.
          </li>
          <li>
            예제 파일명은 <code>Template</code> + 화면 종류 + 내용 +{" "}
            <code>Example</code>입니다. (
            <code>TemplateListBasicExample.tsx</code>) 공통 컴포넌트의 예제(
            <code>FormBasicExample.tsx</code>)와 이름이 겹치지 않게 하기
            위해서입니다.
          </li>
          <li>
            예제는 업무 폴더를 가져올 수 없으므로 데이터는{" "}
            <code>temp/data/</code>의 목업 함수로 받고, 타입은 예제 안에
            선언합니다.
          </li>
          <li>
            공통 컴포넌트, 화면 틀, 업무 화면의 규칙을 바꾸면 화면 템플릿의
            예제도 함께 고칩니다.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="예제 파일 쓰는 법">
        <GuideDescription>
          예제 파일은 실제로 돌아가는 컴포넌트 하나입니다. 예제 카드가 이 파일을
          실행해 결과를 보여주고, 원문에서 고른 부분을 코드로 보여줍니다.
          개발자가 그 코드를 복사해 쓰므로 예제 코드도 지침을 그대로 지킵니다.
        </GuideDescription>

        <GuideHeading>예제 파일의 위치와 이름</GuideHeading>
        <GuideCode lang="text" title="예제 폴더">
          {EXAMPLE_FOLDER_CODE}
        </GuideCode>
        <ul className={LIST_CLASS}>
          <li>
            예제는 한 파일에 모으지 않고 예제마다 파일 하나로 둡니다. 화면
            파일은 예제를 import하지 않습니다. 예제 카드가 <code>file</code>에
            적은 이름으로 화면의 예제 폴더에서 찾습니다.
          </li>
          <li>
            파일 이름은 대상(컴포넌트, 함수) + 내용 + <code>Example</code>
            입니다. (<code>ButtonSizeExample.tsx</code>,{" "}
            <code>AddMonthsExample.tsx</code>)
          </li>
        </ul>

        <GuideHeading>예제 파일의 모양</GuideHeading>
        <GuideCode title="example/badge/BadgeDotExample.tsx">
          {EXAMPLE_FILE_CODE}
        </GuideCode>
        <ul className={LIST_CLASS}>
          <li>
            컴포넌트 하나를 이름 붙여 내보냅니다. 함수 이름은 파일 이름과
            같습니다.
          </li>
          <li>
            파일 주석과 함수 주석은 다른 소스와 같이 답니다. 이 주석은 화면의
            코드에 보이지 않습니다.
          </li>
        </ul>

        <GuideHeading>보여줄 부분 고르기</GuideHeading>
        <p className="text-sm leading-relaxed text-text-muted">
          화면의 코드에는 <code>// @guide-start</code>와{" "}
          <code>// @guide-end</code> 사이만 보입니다. 여러 군데를 고르면 사이에
          빈 줄 하나를 두고 이어 보여줍니다. JSX 안에서는 같은 글을 JSX 주석으로
          씁니다. 결과를 확인하려고만 그린 부분(값 출력 등)은 고르지 않습니다.
        </p>
        <GuideCode title="JSX 안에서 고르기">{JSX_MARK_CODE}</GuideCode>

        <GuideHeading>상위 컴포넌트와 강조</GuideHeading>
        <p className="text-sm leading-relaxed text-text-muted">
          다른 컴포넌트 안에 두는 컴포넌트(표의 행, 카드 안의 도움말 등)의
          예제는 상위 컴포넌트를 구역까지 함께 보여줍니다. 화면의 틀(
          <code>GuideComponentPage</code> 등)은 보여주지 않습니다. 예제 카드의{" "}
          <code>focus</code>에 그 컴포넌트 이름을 적으면 코드에서 그 태그의 줄을
          칠하고 이름 꼬리표를 붙입니다. 어디에 넣는지 코드만 보고 알 수 있게
          하기 위해서입니다.
        </p>

        <GuideHeading>가져올 수 있는 파일</GuideHeading>
        <p className="text-sm leading-relaxed text-text-muted">
          개발자가 코드를 고쳐 실행하면 브라우저에서 변환해 실행합니다. 이때
          예제가 가져올 수 있는 파일은 <code>components/</code>,{" "}
          <code>utils/</code>, <code>constants/</code>, <code>temp/data/</code>{" "}
          아래 파일, 가이드 컴포넌트(<code>features/guide/</code> 바로 아래
          파일), <code>react</code>뿐입니다. 업무 화면이나 다른 라이브러리를
          가져오면 처음에는 보여도 고쳐 실행할 때 오류가 납니다.
        </p>

        <GuideHeading>값마다 모양이 다른 prop</GuideHeading>
        <p className="text-sm leading-relaxed text-text-muted">
          값을 골라 쓰는 prop(<code>size</code>, <code>variant</code>,{" "}
          <code>color</code> 등)이 값마다 모양이 다르면, 그 prop이 가리키는
          예제에서 모든 값을 나란히 보여줍니다. 기본값도 생략하지 않고 씁니다.
          개발자가 값마다 어떻게 보이는지 비교해 고르기 때문입니다. 동작만 다른
          값(<code>trigger</code>, 버튼의 <code>type</code> 등)은 예외입니다.
        </p>

        <GuideHeading>PC와 모바일</GuideHeading>
        <GuideTable title="PC와 모바일 예제">
          <thead>
            <tr>
              <th scope="col">경우</th>
              <th scope="col">파일</th>
              <th scope="col">예제 카드</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">PC·모바일 공통</th>
              <td>
                <code>BadgeDotExample.tsx</code>
              </td>
              <td>
                <>
                  <code>file=&quot;BadgeDotExample&quot;</code>. 결과 위에서
                  기기를 골라 봅니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">기기마다 소스가 다름</th>
              <td>
                <>
                  이름 끝에 <code>PC</code> / <code>MO</code>를 붙인 파일 두 개
                </>
              </td>
              <td>
                <>
                  <code>file</code>에는 붙이기 전 이름을 적습니다. 기기를 고르면
                  코드도 바뀝니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">한 기기 전용</th>
              <td>파일 하나</td>
              <td>
                <>
                  <code>device=&quot;pc&quot;</code> 또는{" "}
                  <code>device=&quot;mobile&quot;</code>을 줍니다.
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>

      <GuideSection title="이미 있는 가이드를 고칠 때">
        <GuideDescription>
          컴포넌트나 유틸을 고치면 같은 작업에서 가이드 화면도 고칩니다.
          가이드와 코드가 다르면 개발자는 어느 쪽이 맞는지 알 수 없습니다.
        </GuideDescription>

        <GuideTable title="함께 고칠 곳">
          <thead>
            <tr>
              <th scope="col">바꾼 것</th>
              <th scope="col">함께 고칠 곳</th>
              <th scope="col">화면이 알려 주는지</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">prop 추가</th>
              <td>
                <>
                  <code>GuideProp</code> 행과 그 prop을 쓰는 예제
                </>
              </td>
              <td>알려 주지 않음</td>
            </tr>
            <tr>
              <th scope="row">prop의 이름·타입·기본값</th>
              <td>
                <>
                  <code>GuideProp</code> 행, 그 prop을 쓰는 예제 파일, 이렇게
                  쓰세요의 코드
                </>
              </td>
              <td>예제 파일만 빌드가 잡음</td>
            </tr>
            <tr>
              <th scope="row">컴포넌트의 모양·동작</th>
              <td>예제 결과와 설명, 이렇게 쓰세요</td>
              <td>알려 주지 않음</td>
            </tr>
            <tr>
              <th scope="row">컴포넌트 파일의 위치·이름</th>
              <td>
                <>
                  <code>path</code>, 예제 파일의 import
                </>
              </td>
              <td>빨간 표시, 빌드</td>
            </tr>
            <tr>
              <th scope="row">유틸 함수 추가·삭제·이름</th>
              <td>
                <>
                  <code>GuideFunction</code> 행과 그 함수를 쓰는 예제
                </>
              </td>
              <td>빨간 표시</td>
            </tr>
            <tr>
              <th scope="row">파라미터·반환값</th>
              <td>
                <>
                  <code>GuideParam</code>, <code>GuideReturn</code>
                </>
              </td>
              <td>알려 주지 않음</td>
            </tr>
            <tr>
              <th scope="row">함수의 결과</th>
              <td>
                <>
                  <code>GuideCase</code>의 <code>result</code>. 다시 실행해 확인
                </>
              </td>
              <td>알려 주지 않음</td>
            </tr>
            <tr>
              <th scope="row">front/CLAUDE.md의 규칙</th>
              <td>
                <>
                  그 지침의 &quot;가이드&quot; 절 표에서 그 규칙을 보여주는 화면
                </>
              </td>
              <td>알려 주지 않음</td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideNote type="warn">
          알려 주지 않는 것이 더 많습니다. 컴포넌트나 유틸 파일을 고쳤으면
          가이드 화면을 열어 표와 예제를 하나씩 대조합니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="작업을 마치기 전에">
        <GuideDescription>
          빌드는 가이드 화면의 잘못을 거의 잡지 못합니다. 화면을 직접 열어
          확인합니다.
        </GuideDescription>

        <ul className={LIST_CLASS}>
          <li>
            화면에 빨간 상자나 빨간 글자(예제 없음, 없는 함수, 영역 없음 등)가
            없는지 봅니다.
          </li>
          <li>
            예제 카드마다 결과가 나오고, 코드 펼치기에서 필요한 부분만 보이는지
            봅니다. 코드를 조금 고쳐 실행해 봅니다.
          </li>
          <li>
            표의 예제 칸과 카드의 prop·함수 버튼을 눌러 맞는 곳으로 가는지
            봅니다.
          </li>
          <li>
            Header의 기기 미리보기나 좁은 창으로 모바일에서도 봅니다. 표는
            카드로 바뀝니다.
          </li>
          <li>
            <code>front/</code> 폴더에서 아래 명령을 차례로 돌려 모두
            통과시킵니다. 결과를 읽는 법은 소스 검사 화면에 있습니다.
          </li>
        </ul>
        <GuideCode lang="text" title="PowerShell — front 폴더에서">
          {FINISH_COMMAND_CODE}
        </GuideCode>
      </GuideSection>

      <GuideSection title="자주 겪는 문제">
        <GuideDescription>
          가이드 컴포넌트를 잘못 쓰면 그 자리에 빨간 상자나 빨간 글자로
          알립니다. 화면에 보이는 문구로 찾습니다.
        </GuideDescription>

        <GuideTable title="자주 겪는 문제">
          <thead>
            <tr>
              <th scope="col">화면에 보이는 문구</th>
              <th scope="col">원인과 해결</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                컴포넌트 파일이 없습니다 / 유틸 파일이 없습니다
              </th>
              <td>
                <>
                  <code>path</code>가 틀렸습니다. <code>src/</code> 아래 경로를
                  확장자 없이 적습니다. (<code>components/common/Badge</code>)
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">예제 파일이 없습니다</th>
              <td>
                <>
                  <code>file</code>의 이름이나 예제 폴더가 틀렸거나, 예제 파일이
                  컴포넌트를 내보내지 않습니다. 상자에 찾은 경로가 보입니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">예제 없음: XxxExample</th>
              <td>
                <>
                  표의 행이 가리키는 예제 카드가 화면에 없습니다. 행의{" "}
                  <code>example</code>을 고치거나 카드를 추가합니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">표에 없는 함수가 있습니다</th>
              <td>
                <>
                  유틸 파일이 내보내는 함수 중 행이 없는 것이 있습니다.{" "}
                  <code>GuideFunction</code>을 추가합니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">xxxUtil에 없는 함수가 있습니다</th>
              <td>
                <>
                  행의 <code>name</code>이 틀렸거나 유틸에서 지운 함수입니다.
                  이름을 고치거나 행을 지웁니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">없는 함수: xxx</th>
              <td>
                <>
                  <code>GuideSee</code>의 함수 이름이 같은 화면의 함수 표에
                  없습니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">GuideXxx는 GuideYyy 안에 둡니다</th>
              <td>
                <GuideLink target="가이드 화면 구성">
                  가이드 화면 구성
                </GuideLink>
                의 표에서 놓는 자리를 확인하고 옮깁니다.
              </td>
            </tr>
            <tr>
              <th scope="row">
                GuideDescription은 제목이 있는 가이드 컴포넌트의 첫 번째
                자식으로 둡니다
              </th>
              <td>
                <>
                  <code>GuideDescription</code>을 구역이나 표의 맨 앞으로
                  옮깁니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">같은 제목이 두 번 이상 있습니다</th>
              <td>
                구역·소제목의 제목이 겹치거나, 같은 예제 파일로 카드를 두 번
                만들었습니다. 제목을 다르게 하거나 카드를 하나로 합칩니다.
              </td>
            </tr>
            <tr>
              <th scope="row">
                GuidePropsTable에 component를 적거나 GuideComponentSection 안에
                둡니다
              </th>
              <td>
                <>
                  <code>GuidePropsTable</code>에 <code>component</code>를
                  적습니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">영역 없음: n / 행 없음: n</th>
              <td>
                <>
                  그림의 <code>GuideArea</code>와 표의 행(<code>rowList</code>
                  )의 번호가 맞지 않습니다. 같은 영역에 같은 <code>no</code>를
                  줍니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">가져올 수 없는 파일입니다: …</th>
              <td>
                <>
                  고친 예제가 가져올 수 없는 파일을 가져옵니다.{" "}
                  <GuideLink target="가져올 수 있는 파일">
                    가져올 수 있는 파일
                  </GuideLink>
                  만 씁니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">메뉴를 눌러도 404</th>
              <td>
                <>
                  메뉴의 <code>url</code>이 틀렸거나 메뉴를 넣지 않았습니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">화면을 준비하고 있어요</th>
              <td>
                메뉴는 있는데 URL에서 찾은 화면 파일이 없습니다. 로컬·개발에서는
                찾은 파일 경로가 보이므로 파일 이름이나 위치를 맞춥니다.
              </td>
            </tr>
            <tr>
              <th scope="row">빌드: Property &apos;example&apos; is missing</th>
              <td>
                <>
                  <code>GuideProp</code>이나 <code>GuideFunction</code>에{" "}
                  <code>example</code>을 빠뜨렸습니다. 모든 행에 예제가 있어야
                  합니다.
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>
    </GuidePage>
  );
}

/**
 * 가이드 화면 구성 표의 행 하나를 `GuideAreaView`의 행으로 바꾼다.
 *
 * @param area 가이드 화면 구성 표의 행
 * @param device 표를 보여줄 기기. 모바일이면 모바일에서 하는 일을 씀
 * @returns 번호와 칸들
 * - `no`: 영역 번호
 * - `cellList`: 가이드 컴포넌트, 놓는 자리, 하는 일
 */
function toGuideAreaRow(
  area: WritingAreaType,
  device: GuideDeviceType,
): GuideAreaRowType {
  // 모바일에서 다르게 보이는 영역만 모바일 설명이 있음
  const description =
    device === "mobile"
      ? (area.moDescription ?? area.description)
      : area.description;

  return {
    no: area.no,
    cellList: [
      <span key="name" className="whitespace-nowrap">
        {area.name}
      </span>,
      area.place,
      description,
    ],
  };
}

/** `TocTitle`의 props */
type TocTitleProps = {
  /** 영역 번호 */
  no: number;

  /** 목차 순번 */
  tocNo: string;

  /** 구역의 제목(1단계)인지 여부. 아니면 구역 안의 제목(2단계) */
  section?: boolean;

  /** 이 제목을 만드는 가이드 컴포넌트 이름 */
  component: string;

  /** 값이 제목이 되는 prop 이름. 없으면 가이드 컴포넌트가 정해진 이름으로 만듦 */
  attr?: string;

  /** 제목 */
  children: string;
};

/**
 * 목차 그림의 본문 제목을 영역으로 그린다. 번호를 누르면 표의 그 행으로 간다.
 *
 * 오른쪽에 이 제목을 만드는 가이드 컴포넌트와, 값이 제목이 되는 prop을 코드 모양으로 보여준다.
 *
 * @param props 제목 속성
 * @param props.no 영역 번호
 * @param props.tocNo 목차 순번
 * @param props.section 구역의 제목인지 여부
 * @param props.component 이 제목을 만드는 가이드 컴포넌트 이름
 * @param props.attr 값이 제목이 되는 prop 이름
 * @param props.children 제목
 */
function TocTitle({
  no,
  tocNo,
  section = false,
  component,
  attr,
  children,
}: TocTitleProps) {
  return (
    <GuideArea
      no={no}
      className="flex flex-wrap items-center gap-2 rounded-md border px-2 py-1"
    >
      <GuideAreaNo no={no} to="row" />
      <b className={section ? "text-sm text-text" : "text-xs text-text"}>
        <span className="mr-1.5 text-primary">{tocNo}</span>
        {children}
      </b>

      {/* 제목이 어느 가이드 컴포넌트의 어느 값에서 오는지. 값이 없으면 정해진 이름 */}
      <span className="ml-auto rounded bg-surface-strong px-1.5 py-0.5 font-mono text-xs text-text-muted">
        <span className="font-semibold text-primary-ink">{component}</span>
        {attr ? (
          <>
            {" "}
            <span className="text-violet-ink">{attr}</span>=
            <span className="rounded bg-warning-soft px-0.5 font-semibold text-text">
              &quot;{children}&quot;
            </span>
          </>
        ) : (
          <span className="font-sans"> · 정해진 이름</span>
        )}
      </span>
    </GuideArea>
  );
}

/** `TocItem`의 props */
type TocItemProps = {
  /** 영역 번호. 본문 제목과 같은 번호 */
  no: number;

  /** 목차 순번 */
  tocNo: string;

  /** 지금 보는 항목인지 여부 */
  current?: boolean;

  /** 제목 */
  children: string;
};

/**
 * 목차 그림의 목차 항목을 영역으로 그린다. 본문 제목과 같은 번호의 두 번째 자리다.
 *
 * @param props 항목 속성
 * @param props.no 영역 번호
 * @param props.tocNo 목차 순번
 * @param props.current 지금 보는 항목인지 여부
 * @param props.children 제목
 */
function TocItem({ no, tocNo, current = false, children }: TocItemProps) {
  // 2단계 항목은 들여 씀
  const indentClass = tocNo.includes(".") ? "ml-3" : "";

  return (
    <GuideArea
      no={no}
      mirror
      className={`flex items-center gap-1.5 rounded border px-1.5 py-0.5 text-xs ${indentClass}`}
    >
      <GuideAreaNo no={no} to="row" />
      <span
        className={`truncate ${current ? "font-semibold text-primary" : "text-text-muted"}`}
      >
        {tocNo} {children}
      </span>
    </GuideArea>
  );
}

/**
 * 목차 그림의 본문(Badge 화면의 제목과 내용)을 그린다. PC·모바일 그림이 함께 쓴다.
 */
function TocBody() {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2.5">
      <TocTitle no={1} tocNo="1" section component="GuideComponentPage">
        가져오기
      </TocTitle>
      <GuideMockCode>
        <span className="text-code-keyword">import</span> {"{ Badge }"}{" "}
        <span className="text-code-keyword">from</span>{" "}
        <span className="text-code-string">
          &quot;@/components/common/Badge&quot;
        </span>
        ;
      </GuideMockCode>

      <TocTitle no={2} tocNo="2" section component="GuidePropsSection">
        Props
      </TocTitle>
      <TocTitle no={3} tocNo="2.1" component="GuidePropsTable" attr="component">
        Badge
      </TocTitle>
      <div className="flex flex-col gap-1.5 rounded-md border border-border p-2">
        <GuideBar className="w-4/5" />
        <GuideBar className="w-3/5" />
      </div>

      <TocTitle no={4} tocNo="3" section component="GuideExampleSection">
        예제
      </TocTitle>
      <div className="flex flex-col gap-2 rounded-md border border-border p-2">
        <TocTitle no={5} tocNo="3.1" component="GuideExample" attr="title">
          색
        </TocTitle>
        <div className="flex flex-wrap gap-1.5">
          <Badge color="primary">primary</Badge>
          <Badge color="success">success</Badge>
        </div>
      </div>

      <TocTitle no={6} tocNo="4" section component="GuideUsageSection">
        이렇게 쓰세요
      </TocTitle>
      <div className="grid grid-cols-2 gap-2">
        <GuideMockCode>&lt;Badge color=&quot;danger&quot;&gt;</GuideMockCode>
        <GuideMockCode>&lt;Badge className=&quot;…&quot;&gt;</GuideMockCode>
      </div>
    </div>
  );
}

/**
 * 목차 그림의 목차 항목 목록을 그린다. PC의 오른쪽 목차와 모바일의 펼친 목차가 함께 쓴다.
 */
function TocItemList() {
  return (
    <div className="flex flex-col gap-1">
      <TocItem no={1} tocNo="1" current>
        가져오기
      </TocItem>
      <TocItem no={2} tocNo="2">
        Props
      </TocItem>
      <TocItem no={3} tocNo="2.1">
        Badge
      </TocItem>
      <TocItem no={4} tocNo="3">
        예제
      </TocItem>
      <TocItem no={5} tocNo="3.1">
        색
      </TocItem>
      <TocItem no={6} tocNo="4">
        이렇게 쓰세요
      </TocItem>
    </div>
  );
}

/**
 * Badge 화면의 목차와 본문을 PC 배치로 작게 그린다. 목차는 오른쪽에 있다.
 */
function TocPCScreen() {
  return (
    <div className="flex w-full max-w-225 gap-4 rounded-2xl border-2 border-border-strong bg-surface p-4 shadow-layer">
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div>
          <b className="block text-lg text-text">Badge</b>
          <span className="text-xs text-text-subtle">
            배지의 props와 예제를 보여줘요.
          </span>
        </div>
        <TocBody />
      </div>
      <div className="flex w-44 shrink-0 flex-col gap-1.5 border-l border-border pl-3">
        <span className="text-xs font-bold text-text-subtle">
          이 화면의 목차
        </span>
        <TocItemList />
      </div>
    </div>
  );
}

/**
 * Badge 화면의 목차와 본문을 모바일 배치로 작게 그린다. 본문 위의 목차 줄을 누르면 목차가 펼쳐진다.
 */
function TocMOScreen() {
  return (
    <GuidePhone className="h-auto">
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-border px-3">
        <Logo markOnly />
        <b className="text-sm text-text">Badge</b>
      </div>
      <div className="flex flex-col gap-2.5 p-3">
        <div>
          <b className="block text-base text-text">Badge</b>
          <span className="text-xs text-text-subtle">
            배지의 props와 예제를 보여줘요.
          </span>
        </div>
        <GuideMockTocBar>1 가져오기</GuideMockTocBar>
        <div className="flex flex-col gap-1.5 rounded-lg border border-border bg-surface p-2 shadow-layer">
          <span className="text-xs text-text-subtle">목차 줄을 누르면</span>
          <TocItemList />
        </div>
        <TocBody />
      </div>
    </GuidePhone>
  );
}
