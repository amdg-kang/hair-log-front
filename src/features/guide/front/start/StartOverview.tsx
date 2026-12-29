/**
 * 프론트 가이드의 개요 화면(`/guide/front/start/overview`)을 정의한다.
 *
 * 가이드의 목적, 읽는 순서, 저장소와 환경, 기술 구성, 화면이 그려지는 흐름, 소스 구조,
 * 공통 컴포넌트 목록, 꼭 지킬 규칙, 더 자세한 문서를 한 화면에 보여준다.
 */
import { useState } from "react";
import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { Badge } from "@/components/common/Badge";
import type { BadgeColorType } from "@/components/common/Badge";
import { Icon } from "@/components/common/Icon";
import { Tab, TabGroup } from "@/components/common/Tab";
import { GuideCode } from "@/features/guide/GuideCode";
import {
  GuideDescription,
  GuideHeading,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
import { GuideNote, GuideTable } from "@/features/guide/GuideTable";

/** 가이드의 목표 하나 */
type GoalType = {
  /** Lucide 아이콘 이름 */
  icon: string;

  /** 목표 이름 */
  title: string;

  /** 설명 */
  description: string;
};

/** 처음 읽는 순서의 단계 하나 */
type StepType = {
  /** 단계 이름 */
  title: string;

  /** 이 단계에서 보는 것 */
  description: ReactNode;

  /** 오른쪽 아래 꼬리표 (읽는 데 걸리는 시간 등) */
  tag: string;

  /** 꼬리표 색 */
  tagColor: BadgeColorType;

  /** 누르면 갈 가이드 화면의 URL */
  url: string;
};

/** 저장소 구성도의 저장소 하나 */
type RepoType = {
  /** 저장소 이름 */
  name: string;

  /** 워크스페이스 안의 위치 */
  location: string;

  /** 담는 것 */
  description: string;

  /** 모양. `main`은 강조, `wait`는 아직 없는 저장소 */
  kind: "normal" | "main" | "wait";
};

/** 기술 구성의 기술 하나 */
type TechType = {
  /** 쓰는 곳 */
  area: string;

  /** 기술 이름과 버전 */
  name: string;

  /** 이 프로젝트에서 맡는 일 */
  description: ReactNode;
};

/** 화면이 그려지는 흐름의 단계 하나 */
type FlowType = {
  /** 단계 이름 */
  title: string;

  /** 대표 파일이나 값 */
  file: string;

  /** 설명 */
  description: ReactNode;
};

/** 공통 컴포넌트 목록의 종류. `tag`는 태그로 쓰는 컴포넌트, `call`은 함수로 호출하는 컴포넌트 */
type ComponentKindType = "tag" | "call";

/** 공통 컴포넌트 목록의 거르기 값. `all`은 전체 */
type ComponentFilterType = "all" | ComponentKindType;

/** 공통 컴포넌트 하나 */
type ComponentItemType = {
  /** 컴포넌트나 함수 이름 */
  name: string;

  /** 설명 */
  description: ReactNode;

  /** 가이드 화면의 URL */
  url: string;
};

/** 공통 컴포넌트 묶음 하나 */
type ComponentGroupType = {
  /** 종류 */
  kind: ComponentKindType;

  /** 묶음 이름 */
  title: string;

  /** 묶음 이름 옆의 설명 */
  description: ReactNode;

  /** 컴포넌트 목록 */
  itemList: ComponentItemType[];
};

/** 꼭 지킬 규칙 하나 */
type RuleType = {
  /** 규칙 이름 */
  title: ReactNode;

  /** 설명 */
  description: ReactNode;

  /** 린트가 에러로 검사하는지 여부 */
  hasLint: boolean;

  /** 틀린 예 */
  bad?: string;

  /** 맞는 예 */
  good?: string;
};

/** 더 자세한 문서 하나 */
type DocType = {
  /** Lucide 아이콘 이름 */
  icon: string;

  /** 워크스페이스 루트에서의 파일 경로 */
  file: string;

  /** 담는 것 */
  description: string;
};

/** 가이드의 목표 목록 */
const GOAL_LIST: GoalType[] = [
  {
    icon: "map",
    title: "환경 이해",
    description: "저장소, 환경(로컬·개발·운영), 화면이 그려지는 흐름",
  },
  {
    icon: "blocks",
    title: "컴포넌트 가져다 쓰기",
    description: "props 표, 실행되는 예제, 복사할 수 있는 코드",
  },
  {
    icon: "ruler",
    title: "같은 방식으로 만들기",
    description: "폴더·네이밍·코드 규칙. 하나를 읽으면 나머지를 예측할 수 있게",
  },
];

/** 처음 읽는 순서 */
const STEP_LIST: StepType[] = [
  {
    title: "개발 환경",
    description: "설치할 프로그램, 버전, VS Code 확장",
    tag: "10분",
    tagColor: "gray",
    url: "/guide/front/start/environment",
  },
  {
    title: "로컬 세팅",
    description: (
      <>
        저장소 받기, <code>setup-aws.ps1</code>, 실행
      </>
    ),
    tag: "20분",
    tagColor: "gray",
    url: "/guide/front/start/setup",
  },
  {
    title: "폴더·네이밍·코드 규칙",
    description: "파일을 어디에, 어떤 이름으로, 어떻게 쓰는지",
    tag: "20분",
    tagColor: "gray",
    url: "/guide/front/start/folder",
  },
  {
    title: "공통 컴포넌트",
    description: "필요할 때 찾아보기. 예제를 고쳐 실행",
    tag: "찾아보기",
    tagColor: "primary",
    url: "/guide/front/component/button",
  },
  {
    title: "API 호출",
    description: (
      <>
        <code>xxxApi.ts</code> → <code>axios</code>, 공통 에러 처리
      </>
    ),
    tag: "15분",
    tagColor: "gray",
    url: "/guide/front/start/api",
  },
];

/** 저장소 구성도의 저장소 목록. 사이의 화살표 이름은 `REPO_LINK_LIST` */
const REPO_LIST: RepoType[] = [
  {
    name: "aws",
    location: "워크스페이스 (루트)",
    description: "스크립트 · 지침 · 편집기 설정",
    kind: "normal",
  },
  {
    name: "aws-front",
    location: "front/",
    description: "React + Vite + TypeScript",
    kind: "main",
  },
  {
    name: "aws-back",
    location: "back/",
    description: "아직 없음",
    kind: "wait",
  },
];

/** 저장소 사이 화살표의 이름. `REPO_LIST`의 이웃한 두 저장소 사이에 차례로 놓음 */
const REPO_LINK_LIST = ["서브모듈", "/api 호출"];

/** 저장소 모양별 클래스 */
const REPO_KIND_CLASS: Record<RepoType["kind"], string> = {
  normal: "border-border bg-surface-soft",
  main: "border-primary bg-primary-soft",
  wait: "border-dashed border-border-strong bg-surface-soft",
};

/** 기술 구성 */
const TECH_LIST: TechType[] = [
  { area: "화면", name: "React 19", description: "컴포넌트와 상태" },
  { area: "언어", name: "TypeScript 7", description: "props·API 타입 검사" },
  {
    area: "개발 서버·빌드",
    name: "Vite 8",
    description: "로컬 HTTPS, 환경별 빌드",
  },
  {
    area: "스타일",
    name: "Tailwind CSS 4",
    description: (
      <>
        색은 <code>theme.css</code> 토큰
      </>
    ),
  },
  {
    area: "라우팅",
    name: "react-router 7",
    description: "메뉴 데이터로 자동 생성",
  },
  {
    area: "공유 상태",
    name: "Zustand",
    description: "여러 화면이 함께 쓸 때만",
  },
  {
    area: "팝업·펼침 목록",
    name: "Radix UI",
    description: "업무 팝업, 입력 안의 목록·달력",
  },
  {
    area: "검사·포맷",
    name: "oxlint · Prettier",
    description: "저장할 때 자동 포맷",
  },
];

/** 화면 하나가 그려지는 흐름 */
const FLOW_LIST: FlowType[] = [
  {
    title: "메뉴 데이터",
    file: "/system/user/list",
    description: (
      <>
        DB(지금은 목업 <code>temp/data/menu.ts</code>)에 메뉴와 화면 URL
      </>
    ),
  },
  {
    title: "자동 라우터",
    file: "router/AutoRouter.tsx",
    description: "URL에서 화면 파일 위치를 찾아 라우트를 만듦",
  },
  {
    title: "화면 파일",
    file: "features/system/user/UserList.tsx",
    description: (
      <>
        <code>Page</code>로 감싸고, 공통 컴포넌트로 화면 구성
      </>
    ),
  },
  {
    title: "API 함수",
    file: "userApi.ts",
    description: (
      <>
        화면은 <code>axios</code>를 직접 부르지 않고 이 함수를 부름
      </>
    ),
  },
  {
    title: "공통 axios",
    file: "api/axios.ts",
    description: "로딩 표시, 에러 알림, 페이징을 공통으로 처리",
  },
];

/** `src/` 폴더 구조 */
const FOLDER_TREE = `front/src/
├─ features/          업무 화면 (폴더 = URL)
│  └─ system/user/    /system/user/...
│     ├─ UserList.tsx     화면
│     ├─ UserDetail.tsx   화면
│     ├─ userApi.ts       API 함수
│     └─ userType.ts      타입
├─ components/
│  ├─ common/         공통 컴포넌트
│  └─ layout/         화면 틀, 메뉴
├─ api/axios.ts       API 공통 설정
├─ router/            자동 라우터
├─ utils/             dateUtil, formatUtil, stringUtil, dataUtil
├─ styles/            theme.css (디자인 토큰)
└─ temp/data/         백엔드 전 임시 데이터`;

/** 공통 컴포넌트 묶음 목록 */
const COMPONENT_GROUP_LIST: ComponentGroupType[] = [
  {
    kind: "tag",
    title: "버튼 · 표시",
    description: (
      <>
        화면의 JSX에 <code>&lt;Button /&gt;</code>처럼 태그로 씀
      </>
    ),
    itemList: [
      {
        name: "Button",
        description: (
          <>
            버튼과 버튼 묶음(<code>ButtonGroup</code>)
          </>
        ),
        url: "/guide/front/component/button",
      },
      {
        name: "Icon",
        description: "Lucide 아이콘을 이름으로",
        url: "/guide/front/component/icon",
      },
      {
        name: "Badge",
        description: "상태·등급 꼬리표",
        url: "/guide/front/component/badge",
      },
      {
        name: "Tooltip",
        description: "마우스를 올리면 설명",
        url: "/guide/front/component/tooltip",
      },
      {
        name: "TabGroup",
        description: "화면 안의 탭",
        url: "/guide/front/component/tab",
      },
      {
        name: "Grid",
        description: "목록 표. 행 상태, 순서 바꾸기, 모바일 카드",
        url: "/guide/front/component/grid",
      },
      {
        name: "Paging",
        description: "페이지 번호. Grid에 붙여 씀",
        url: "/guide/front/component/grid",
      },
      {
        name: "SearchPanel",
        description: "목록의 조회 조건. 기본·상세 조건, 줄과 칸",
        url: "/guide/front/component/search-panel",
      },
    ],
  },
  {
    kind: "tag",
    title: "폼 입력",
    description: (
      <>
        <code>@/components/common/form/Form</code>에서 가져옴
      </>
    ),
    itemList: [
      {
        name: "Form",
        description: "폼 입력을 감싸고 바뀐 값을 onChange로 알림",
        url: "/guide/front/component/form",
      },
      {
        name: "Input",
        description:
          "Input · InputNumber · InputPhone · InputPassword · Textarea",
        url: "/guide/front/component/form",
      },
      {
        name: "Select",
        description: "한 개 / 여러 개 선택",
        url: "/guide/front/component/form",
      },
      {
        name: "Checkbox",
        description: "Checkbox · Radio · Switch",
        url: "/guide/front/component/form",
      },
      {
        name: "DatePicker",
        description: (
          <>
            날짜 · 기간(<code>DateRangePicker</code>)
          </>
        ),
        url: "/guide/front/component/date",
      },
      {
        name: "FormRow",
        description: "폼 입력을 한 줄에 칸으로 나눠 놓음",
        url: "/guide/front/component/form",
      },
      {
        name: "Field",
        description: "입력 여러 개를 라벨 하나로",
        url: "/guide/front/component/form",
      },
    ],
  },
  {
    kind: "call",
    title: "함수로 호출하는 컴포넌트",
    description: (
      <>
        <code>toast("저장했습니다")</code>처럼 호출해 띄움
      </>
    ),
    itemList: [
      {
        name: "alertLayer()",
        description: (
          <>
            알림창 · 확인창(<code>confirmLayer()</code>)
          </>
        ),
        url: "/guide/front/component/layer",
      },
      {
        name: "popupLayer()",
        description: "업무 팝업",
        url: "/guide/front/component/layer",
      },
      {
        name: "toast()",
        description: "잠깐 떴다 사라지는 알림",
        url: "/guide/front/component/toast",
      },
      {
        name: "loadingbar()",
        description: "화면을 잠그는 로딩 표시",
        url: "/guide/front/component/toast",
      },
    ],
  },
];

/** 꼭 지킬 규칙 목록 */
const RULE_LIST: RuleType[] = [
  {
    title: (
      <>
        import는 <code>@/</code> 별칭
      </>
    ),
    description: (
      <>
        상대 경로(<code>./</code>, <code>../</code>)를 쓰지 않습니다.
      </>
    ),
    hasLint: true,
    bad: "../../components/common/Button",
    good: "@/components/common/Button",
  },
  {
    title: "폴더로 된 공통 컴포넌트는 진입 파일에서",
    description:
      "store·타입 파일과 폴더 안의 다른 파일을 직접 가져오지 않습니다.",
    hasLint: true,
    bad: "form/Select",
    good: "form/Form",
  },
  {
    title: (
      <>
        이름 있는 함수는 <code>function</code>으로
      </>
    ),
    description: "화살표 함수는 다른 함수에 바로 넘기는 콜백에만 씁니다.",
    hasLint: true,
  },
  {
    title: (
      <>
        API는 <code>xxxApi.ts</code> → <code>axios</code>
      </>
    ),
    description: (
      <>
        화면에서 axios·fetch를 직접 부르지 않고, <code>try/catch</code>로 감싸지
        않습니다.
      </>
    ),
    hasLint: true,
  },
  {
    title: (
      <>
        <code>className</code>은 배치에만
      </>
    ),
    description: (
      <>
        여백·너비·정렬만 넘기고, 크기와 색은 <code>variant</code>·
        <code>size</code>로 고릅니다.
      </>
    ),
    hasLint: false,
    bad: 'className="bg-red-500 h-12"',
    good: 'action="delete" size="lg"',
  },
  {
    title: "색은 디자인 토큰으로",
    description: (
      <>
        <code>theme.css</code>의 토큰만 씁니다. 필요한 색이 없으면 토큰을
        추가합니다.
      </>
    ),
    hasLint: false,
    bad: "bg-[#2563eb]",
    good: "bg-primary",
  },
  {
    title: "컬럼 이름 그대로",
    description: "컬럼명을 camelCase로 바꿔 폼·타입·API에 같은 이름을 씁니다.",
    hasLint: false,
    bad: "isUsed",
    good: "useYn",
  },
  {
    title: (
      <>
        값은 URL이 아니라 <code>state</code>로
      </>
    ),
    description: (
      <>
        번호를 경로나 쿼리에 넣지 않고{" "}
        <code>navigate(url, &#123; state &#125;)</code>로 넘깁니다.
      </>
    ),
    hasLint: false,
    bad: "?userNo=15",
    good: "{ state: { userNo } }",
  },
];

/** 더 자세한 문서 목록 */
const DOC_LIST: DocType[] = [
  {
    icon: "file-text",
    file: "README.md",
    description: "처음 받은 사람의 설치·실행 순서, 자주 겪는 문제",
  },
  {
    icon: "file-text",
    file: "front/README.md",
    description: "프론트 명령과 규칙 요약",
  },
  {
    icon: "scale",
    file: "front/CLAUDE.md",
    description: "프론트 규칙의 원본. 사람과 AI가 함께 따름",
  },
];

/** 누를 수 있는 카드의 클래스 */
const CLICKABLE_CARD_CLASS =
  "flex flex-col gap-1.5 rounded-2xl border border-border bg-surface p-4 text-left transition duration-150 hover:border-primary hover:shadow-md";

/** 글 상자 카드의 클래스 */
const CARD_CLASS = "rounded-2xl border border-border bg-surface p-4";

/** 틀린 예·맞는 예의 클래스. 설명 글의 `<code>` 바탕색을 덮어쓰지 않도록 `<span>`으로 그림 */
const EXAMPLE_CODE_CLASS = "rounded px-1.5 py-0.5 font-mono text-xs";

/**
 * 개요 가이드 화면을 그린다.
 */
export default function StartOverview() {
  const navigate = useNavigate();
  const [componentFilter, setComponentFilter] =
    useState<ComponentFilterType>("all");

  // 고른 종류의 묶음만 보여줌. 전체면 모두
  const visibleComponentGroupList = COMPONENT_GROUP_LIST.filter(
    (group) => componentFilter === "all" || group.kind === componentFilter,
  );

  return (
    <GuidePage>
      <GuideSection title="이 가이드는">
        <div className="rounded-card border border-border bg-linear-to-br from-surface to-primary-soft px-8 py-7">
          <h3 className="text-xl font-extrabold tracking-tight text-text">
            처음 합류한 개발자가 하루 안에 화면을 만들 수 있게
          </h3>
          <p className="mt-2 max-w-160 text-sm leading-relaxed text-text-muted">
            AWS 관리자 프론트는 React + TypeScript로 만든 관리자 화면입니다. 이
            가이드는 개발 환경과 구조를 설명하고, 공통 컴포넌트를 예제와 함께
            보여줍니다. 예제 코드는 이 화면에서 바로 고쳐 실행해 볼 수 있습니다.
          </p>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {GOAL_LIST.map((goal) => (
              <div
                key={goal.title}
                className="rounded-2xl border border-border bg-surface/80 px-4.5 py-4"
              >
                <b className="mb-1 flex items-center gap-2 text-sm text-text">
                  <Icon name={goal.icon} className="text-primary" />
                  {goal.title}
                </b>
                <span className="text-xs leading-relaxed text-text-muted">
                  {goal.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </GuideSection>

      <GuideSection title="처음이라면 이 순서로">
        <GuideDescription>
          위에서부터 차례로 읽으면 로컬에서 띄우고 첫 화면을 만들 수 있습니다.
        </GuideDescription>

        <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-5">
          {STEP_LIST.map((step, i) => (
            <button
              key={step.title}
              type="button"
              onClick={() => navigate(step.url)}
              className={CLICKABLE_CARD_CLASS}
            >
              <span className="text-xs font-extrabold text-primary">
                STEP {i + 1}
              </span>
              <b className="text-sm text-text">{step.title}</b>
              <span className="text-xs leading-relaxed text-text-muted">
                {step.description}
              </span>
              <Badge color={step.tagColor} className="mt-auto">
                {step.tag}
              </Badge>
            </button>
          ))}
        </div>
      </GuideSection>

      <GuideSection title="전체 구성">
        <GuideDescription>
          저장소는 세 개입니다. 프론트와 백엔드를 따로 배포하고, 권한도 따로
          주기 위해 나눴습니다.
        </GuideDescription>

        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          {/* 저장소 구성도. 좁은 화면에서는 세로로 쌓음 */}
          <div className="flex flex-col items-stretch gap-2.5 px-6 py-6.5 md:flex-row md:items-center">
            {REPO_LIST.map((repo, i) => (
              <RepoNode
                key={repo.name}
                repo={repo}
                link={REPO_LINK_LIST[i - 1]}
              />
            ))}
          </div>

          <div className="grid border-t border-border md:grid-cols-3 md:divide-x md:divide-border">
            <div className="px-5 py-3.5 text-sm text-text-muted">
              <b className="block text-text">front/를 고쳤다면 커밋 두 번</b>
              front에서 커밋·push → 루트에서 <code>git add front</code> 커밋
            </div>
            <div className="px-5 py-3.5 text-sm text-text-muted">
              <b className="block text-text">순서는 서브모듈 먼저</b>
              반대로 하면 다른 PC가 받을 수 없는 커밋을 가리킴
            </div>
            <div className="px-5 py-3.5 text-sm text-text-muted">
              <b className="block text-text">받을 때</b>
              <code>git pull --recurse-submodules</code>
            </div>
          </div>
        </div>

        <GuideHeading>환경</GuideHeading>

        <GuideTable title="실행 환경">
          <thead>
            <tr>
              <th scope="col">환경</th>
              <th scope="col">주소</th>
              <th scope="col">
                <code>VITE_APP_ENV</code>
              </th>
              <th scope="col">
                <>
                  명령 (<code>front/</code>에서)
                </>
              </th>
              <th scope="col">설정 파일</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <Badge color="success">로컬</Badge>
              </td>
              <td>https://local.aws.amdg.kr</td>
              <td>
                <code>local</code>
              </td>
              <td>
                <code>npm run dev</code>
              </td>
              <td>
                <code>.env.localhost</code>
              </td>
            </tr>
            <tr>
              <td>
                <Badge color="warning">개발</Badge>
              </td>
              <td>https://dev.aws.amdg.kr</td>
              <td>
                <code>dev</code>
              </td>
              <td>
                <code>npm run build:dev</code>
              </td>
              <td>
                <code>.env.dev</code>
              </td>
            </tr>
            <tr>
              <td>
                <Badge color="danger">운영</Badge>
              </td>
              <td>https://aws.amdg.kr</td>
              <td>
                <code>prod</code>
              </td>
              <td>
                <code>npm run build:prod</code>
              </td>
              <td>
                <code>.env.prod</code>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideNote type="warn">
          <code>.env.local</code>은 로컬 환경 파일이 아닙니다. 모든 환경(운영
          빌드 포함)에서 읽히는 개인 덮어쓰기 파일이라 팀이 공유할 값을 넣지
          않습니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="기술 구성">
        <GuideDescription>
          버전과 설치 방법은 "개발 환경"에 있습니다.
        </GuideDescription>

        <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
          {TECH_LIST.map((tech) => (
            <div key={tech.name} className={CARD_CLASS}>
              <small className="block text-xs font-bold text-text-subtle">
                {tech.area}
              </small>
              <b className="my-0.5 block text-sm text-text">{tech.name}</b>
              <span className="text-xs text-text-muted">
                {tech.description}
              </span>
            </div>
          ))}
        </div>
      </GuideSection>

      <GuideSection title="화면이 그려지는 흐름">
        <GuideDescription>
          라우트를 직접 등록하지 않습니다. 메뉴 데이터에 화면을 넣고 URL과 같은
          위치에 파일을 만들면 연결됩니다.
        </GuideDescription>

        <ol className="grid overflow-hidden rounded-2xl border border-border bg-surface md:grid-cols-5 md:divide-x md:divide-border max-md:divide-y max-md:divide-border">
          {FLOW_LIST.map((flow, i) => (
            <li key={flow.title} className="min-w-0 p-4">
              <span className="text-xs font-extrabold text-primary">
                {i + 1}
              </span>
              <b className="mt-0.5 mb-1.5 block text-sm text-text">
                {flow.title}
              </b>
              <code className="mb-1.5 inline-block break-all">{flow.file}</code>
              <span className="block text-xs leading-relaxed text-text-muted">
                {flow.description}
              </span>
            </li>
          ))}
        </ol>
      </GuideSection>

      <GuideSection title="소스 구조">
        <GuideDescription>
          업무 하나의 파일은 업무 폴더 한 곳에 둡니다. 폴더 구조는 URL과
          같습니다.{" "}
          <button
            type="button"
            onClick={() => navigate("/guide/front/start/folder")}
            className="font-semibold text-primary hover:underline"
          >
            폴더 규칙 →
          </button>{" "}
          <button
            type="button"
            onClick={() => navigate("/guide/front/start/naming")}
            className="font-semibold text-primary hover:underline"
          >
            네이밍 규칙 →
          </button>
        </GuideDescription>

        <div className="grid gap-3.5 lg:grid-cols-2">
          <GuideCode title="front/src/" lang="text">
            {FOLDER_TREE}
          </GuideCode>
          <GuideTable title="파일 이름 규칙">
            <thead>
              <tr>
                <th scope="col">종류</th>
                <th scope="col">예</th>
                <th scope="col">규칙</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">화면</th>
                <td>
                  <code>UserList.tsx</code>
                </td>
                <td>업무 + 화면</td>
              </tr>
              <tr>
                <th scope="row">컴포넌트</th>
                <td>
                  <code>UserSearchForm.tsx</code>
                </td>
                <td>업무 + 이름</td>
              </tr>
              <tr>
                <th scope="row">팝업</th>
                <td>
                  <code>UserSelectPopup.tsx</code>
                </td>
                <td>
                  <>
                    …<code>Popup</code>
                  </>
                </td>
              </tr>
              <tr>
                <th scope="row">API</th>
                <td>
                  <code>userApi.ts</code>
                </td>
                <td>
                  <>
                    …<code>Api</code>
                  </>
                </td>
              </tr>
              <tr>
                <th scope="row">타입</th>
                <td>
                  <code>userType.ts</code>
                </td>
                <td>
                  <>
                    …<code>Type</code>
                  </>
                </td>
              </tr>
              <tr>
                <th scope="row">스토어</th>
                <td>
                  <code>menuStore.ts</code>
                </td>
                <td>
                  <>
                    …<code>Store</code>
                  </>
                </td>
              </tr>
              <tr>
                <th scope="row">유틸</th>
                <td>
                  <code>dateUtil.ts</code>
                </td>
                <td>
                  <>
                    …<code>Util</code>
                  </>
                </td>
              </tr>
              <tr>
                <th scope="row">훅</th>
                <td>
                  <code>useCurrentMenu.ts</code>
                </td>
                <td>
                  <>
                    <code>use</code>…
                  </>
                </td>
              </tr>
            </tbody>
          </GuideTable>
        </div>
      </GuideSection>

      <GuideSection title="공통 컴포넌트 한눈에">
        <GuideDescription>
          화면에서 <code>&lt;button&gt;</code>, <code>&lt;input&gt;</code>을
          직접 쓰지 않고 아래 컴포넌트를 씁니다. 눌러서 props와 예제를 봅니다.
        </GuideDescription>

        <TabGroup
          variant="chip"
          size="sm"
          value={componentFilter}
          onChange={(value) => setComponentFilter(value as ComponentFilterType)}
        >
          <Tab value="all" label="전체" />
          <Tab value="tag" label="태그로 쓰는 컴포넌트" />
          <Tab value="call" label="함수로 호출하는 컴포넌트" />
        </TabGroup>

        {visibleComponentGroupList.map((group) => (
          <div key={group.title}>
            <h4 className="mb-2 flex flex-wrap items-baseline gap-2 text-sm font-bold text-text-muted">
              {group.title}
              <small className="text-xs font-medium text-text-subtle">
                {group.description}
              </small>
            </h4>
            <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
              {group.itemList.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => navigate(item.url)}
                  className={CLICKABLE_CARD_CLASS}
                >
                  <b className="font-mono text-sm text-text">{item.name}</b>
                  <span className="text-xs leading-relaxed text-text-muted">
                    {item.description}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </GuideSection>

      <GuideSection title="꼭 지킬 규칙">
        <GuideDescription>
          <Badge color="violet">린트</Badge> 표시는 지키지 않으면{" "}
          <code>npm run lint</code>가 에러로 알려줍니다. 나머지는 리뷰에서
          봅니다.
        </GuideDescription>

        <ol className="grid gap-2.5 lg:grid-cols-2">
          {RULE_LIST.map((rule, i) => (
            <li key={i} className={`flex gap-2.5 ${CARD_CLASS}`}>
              <span className="grid size-6.5 shrink-0 place-items-center rounded-lg bg-surface-strong text-xs font-extrabold text-text-muted">
                {i + 1}
              </span>
              <div className="min-w-0">
                <b className="flex flex-wrap items-center gap-1.5 text-sm text-text">
                  {rule.title}
                  {rule.hasLint && <Badge color="violet">린트</Badge>}
                </b>
                <span className="mt-0.5 block text-xs text-text-muted">
                  {rule.description}
                </span>

                {/* 예가 있는 규칙만 틀린 예와 맞는 예를 나란히 */}
                {rule.bad && rule.good && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span
                      className={`${EXAMPLE_CODE_CLASS} bg-danger-soft text-danger-ink line-through`}
                    >
                      {rule.bad}
                    </span>
                    <span
                      className={`${EXAMPLE_CODE_CLASS} bg-success-soft text-success-ink`}
                    >
                      {rule.good}
                    </span>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </GuideSection>

      <GuideSection title="더 자세한 문서">
        <GuideDescription>
          이 가이드는 요약입니다. 규칙이 서로 다르면 아래 문서가 기준입니다.
        </GuideDescription>

        <div className="grid gap-2.5 md:grid-cols-3">
          {DOC_LIST.map((doc) => (
            <div key={doc.file} className={`flex gap-3 ${CARD_CLASS}`}>
              <span className="grid size-8.5 shrink-0 place-items-center rounded-xl bg-surface-strong text-text-muted">
                <Icon name={doc.icon} />
              </span>
              <div className="min-w-0">
                <b className="block font-mono text-sm text-text">{doc.file}</b>
                <span className="text-xs text-text-muted">
                  {doc.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </GuideSection>
    </GuidePage>
  );
}

/** `RepoNode`의 props */
type RepoNodeProps = {
  /** 그릴 저장소 */
  repo: RepoType;

  /** 앞 저장소에서 이어지는 화살표의 이름. 첫 저장소는 없음 */
  link?: string;
};

/**
 * 저장소 구성도의 저장소 상자 하나를 그린다. 앞 저장소가 있으면 이어지는 화살표를 앞에 둔다.
 *
 * @param props 저장소 상자 속성
 * @param props.repo 그릴 저장소
 * @param props.repo.name 저장소 이름
 * @param props.repo.location 워크스페이스 안의 위치
 * @param props.repo.description 담는 것
 * @param props.repo.kind 모양
 * @param props.link 앞 저장소에서 이어지는 화살표의 이름
 */
function RepoNode({ repo, link }: RepoNodeProps) {
  const isMain = repo.kind === "main";

  return (
    <>
      {/* 첫 저장소가 아니면 앞 저장소와 화살표로 이음 */}
      {link && (
        <div className="flex shrink-0 flex-col items-center gap-1 text-xs text-text-subtle">
          {link}
          <Icon name="arrow-right" className="max-md:rotate-90" />
        </div>
      )}

      <div
        className={`flex-1 rounded-2xl border px-4 py-3.5 text-center ${REPO_KIND_CLASS[repo.kind]}`}
      >
        <b
          className={`block text-sm ${isMain ? "text-primary-ink" : "text-text"}`}
        >
          {repo.name}
        </b>
        <small className="block text-xs text-text-subtle">
          {repo.location}
        </small>
        <small className="block text-xs text-text-subtle">
          {repo.description}
        </small>
      </div>
    </>
  );
}
