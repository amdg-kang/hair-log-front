/**
 * 프론트 가이드의 화면 구성 화면(`/guide/front/start/layout`)을 정의한다.
 *
 * 화면 틀의 영역과 파일을 PC·모바일 그림으로 보여주고, 업무 개발을 하는 화면 파일과
 * 그 소스가 그리는 화면, 화면 파일에서 읽을 수 있는 화면 틀의 상태, PC·모바일을 나누는 방법을 정리한다.
 * 그림의 영역과 표의 행은 마우스를 올리면 서로 같은 영역을 표시하고, 번호를 누르면 서로 옮겨 간다.
 */
import { useState } from "react";
import { Badge } from "@/components/common/Badge";
import type { BadgeColorType } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { Logo } from "@/components/layout/Logo";
import {
  GuideArea,
  GuideAreaLabel,
  GuideAreaNo,
  GuideAreaView,
  GuideBar,
  GuideDeviceHead,
  GuidePhone,
} from "@/features/guide/GuideArea";
import type { GuideAreaRowType } from "@/features/guide/GuideArea";
import type { GuideDeviceType } from "@/features/guide/GuideExample";
import { GuideCode } from "@/features/guide/GuideCode";
import {
  GuideDescription,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
import { GuideNote, GuideTable } from "@/features/guide/GuideTable";
import type { UserStatusCdType } from "@/features/system/user/userType";
import { USER_LIST } from "@/temp/data/user";

/**
 * 개발할 때 그 영역을 어떻게 다루는지.
 *
 * - `keep`: 고치지 않음
 * - `make`: 화면 파일을 만듦
 * - `put`: 화면 파일에 넣음
 */
type AreaRoleType = "keep" | "make" | "put";

/** 영역 표의 행 하나 */
type AreaRowType = {
  /** 그림과 표의 번호. PC와 모바일에서 같은 파일이면 같은 번호 */
  no: number;

  /** 영역 이름 */
  label: string;

  /** 이 영역을 그리는 파일 목록 */
  fileList: string[];

  /** 보여주는 것 */
  description: string;

  /** 개발할 때 다루는 방법 */
  role: AreaRoleType;
};

/** 개발할 때 다루는 방법 하나를 보여줄 꼬리표 */
type AreaRoleInfoType = {
  /** 꼬리표 글자 */
  label: string;

  /** 꼬리표 색 */
  color: BadgeColorType;
};

/** 사용자 상태 하나를 보여줄 방법 */
type UserStatusInfoType = {
  /** 상태 이름 */
  label: string;

  /** 배지 색 */
  color: BadgeColorType;
};

/** 개발할 때 다루는 방법별 꼬리표 */
const AREA_ROLE: Record<AreaRoleType, AreaRoleInfoType> = {
  keep: { label: "고치지 않음", color: "gray" },
  make: { label: "만든다", color: "primary" },
  put: { label: "화면에 넣는다", color: "primary" },
};

/** 화면 틀 그림의 이름. 그림의 영역과 표의 행을 잇는 바로가기 대상 이름에 씀 */
const AREA_GROUP = "frame";

/** 업무 개발을 하는 화면 파일의 예 */
const SCREEN_FILE = "features/system/user/UserList.tsx";

/** PC 화면 틀의 영역 표 */
const PC_AREA_ROW_LIST: AreaRowType[] = [
  {
    no: 1,
    label: "왼쪽 메뉴",
    fileList: ["LeftPC.tsx", "Logo.tsx"],
    description: "로고, 접기 버튼, 메뉴 찾기 칸, 메뉴, 내 정보",
    role: "keep",
  },
  {
    no: 2,
    label: "메뉴 트리",
    fileList: ["MenuTreePC.tsx"],
    description: "메뉴 데이터의 1~5단계 메뉴. 접으면 아이콘 레일과 옆 패널",
    role: "keep",
  },
  {
    no: 3,
    label: "상단 막대",
    fileList: ["Header.tsx"],
    description:
      "경로 표시, 환경 표시(운영 제외), 알림. 로컬·개발은 기기 미리보기 버튼",
    role: "keep",
  },
  {
    no: 4,
    label: "열린 메뉴 탭",
    fileList: ["MenuTabPC.tsx"],
    description: "연 메뉴마다 탭 하나. 대시보드 탭은 맨 앞에 고정",
    role: "keep",
  },
  {
    no: 5,
    label: "화면",
    fileList: ["features/…/XxxYyy.tsx"],
    description: "메뉴 URL에 맞는 화면 파일",
    role: "make",
  },
  {
    no: 6,
    label: "업무 화면 틀",
    fileList: ["Page.tsx", "PageHeader.tsx"],
    description:
      "화면 내용 전체를 감쌈. 머리말(메뉴 데이터의 제목, 설명은 제목 옆 도움말 툴팁, 오른쪽 버튼), 영역 사이 간격, 아래 고정 버튼",
    role: "put",
  },
];

/** 모바일 화면 틀의 영역 표 */
const MO_AREA_ROW_LIST: AreaRowType[] = [
  {
    no: 3,
    label: "상단 막대",
    fileList: ["Header.tsx"],
    description: "로고·화면 제목, 빠른 이동, 알림",
    role: "keep",
  },
  {
    no: 5,
    label: "화면",
    fileList: ["features/…/XxxYyy.tsx"],
    description: "PC와 같은 화면 파일",
    role: "make",
  },
  {
    no: 6,
    label: "업무 화면 틀",
    fileList: ["Page.tsx", "PageHeader.tsx"],
    description:
      "화면 내용 전체를 감쌈. 머리말(메뉴 데이터의 제목, 설명은 제목 옆 도움말 툴팁, 오른쪽 버튼), 영역 사이 간격, 아래 고정 버튼",
    role: "put",
  },
  {
    no: 7,
    label: "하단 탭바",
    fileList: ["BottomMO.tsx"],
    description: "홈, 빠른 이동, 전체 메뉴. 화면 아래에 떠 있음",
    role: "keep",
  },
  {
    no: 8,
    label: "전체 메뉴",
    fileList: ["MenuMO.tsx"],
    description: "왼쪽에서 열리는 서랍. 메뉴를 한 단계씩 넘겨 들어감",
    role: "keep",
  },
  {
    no: 9,
    label: "맨 위로 버튼",
    fileList: ["ScrollTopMO.tsx"],
    description:
      "200px 넘게 내린 뒤 스크롤하는 동안 하단 탭바 위에 나타나고, 멈추고 2초 뒤 사라짐",
    role: "keep",
  },
];

/** 스크립트로 PC·모바일을 나누는 코드 */
const DEVICE_CODE = `import { useDevice } from "@/hooks/useDevice";

export default function UserList() {
  const { isPC } = useDevice();

  // PC는 한 번에 20건, 모바일은 스크롤로 이어 받으므로 10건씩 받음
  const pageSize = isPC ? 20 : 10;
  …
}`;

/** effect 안에서 화면 모드를 읽는 코드 */
const DEVICE_EFFECT_CODE = `const { isMobile } = useDevice();

// 화면 모드가 바뀔 때마다 effect가 다시 돌지 않도록 Effect Event로 읽음
const openCurrentMenuTab = useEffectEvent((tabId: string) => {
  openMenuTab(tabId, isMobile);
});

useLayoutEffect(() => {
  openCurrentMenuTab(findTabId(location.pathname));
}, [location]);`;

/** 화면 파일의 소스 */
const SCREEN_CODE = `export default function UserList() {
  return (
    <Page buttons={[{ id: "add", label: "등록", action: "add", onClick: handleAdd }]}>
      <Grid title="사용자 목록" rowList={userList}>…</Grid>
    </Page>
  );
}`;

/** 상태 코드별 이름과 배지 색 */
const USER_STATUS: Record<UserStatusCdType, UserStatusInfoType> = {
  ACTIVE: { label: "활성", color: "success" },
  DORMANT: { label: "휴면", color: "gray" },
  BANNED: { label: "정지", color: "danger" },
};

/** 그린 화면에 보여줄 사용자 목록 */
const SAMPLE_USER_LIST = USER_LIST.slice(0, 3);

/** 영역 표의 열 제목. 번호 열 뒤 */
const AREA_COLUMN_LIST = [
  "영역",
  <>
    파일 (<code>components/layout/</code>)
  </>,
  "보여주는 것",
  "개발할 때",
];

/** 결과 화면을 담는 판의 클래스 */
const BOARD_CLASS =
  "flex flex-wrap justify-center gap-7 rounded-2xl border border-border bg-surface-soft p-7";

/**
 * 화면 구성 가이드 화면을 그린다.
 */
export default function StartLayout() {
  const [frameDevice, setFrameDevice] = useState<GuideDeviceType>("pc");
  const [resultDevice, setResultDevice] = useState<GuideDeviceType>("pc");

  return (
    <GuidePage>
      <GuideSection title="화면 틀">
        <GuideDeviceHead device={frameDevice} onChangeDevice={setFrameDevice}>
          PC와 모바일은 틀이 다릅니다. 그림의 영역이나 표의 행에 마우스를 올리면
          서로 같은 영역이 표시되고, 번호를 누르면 서로 옮겨 갑니다.
        </GuideDeviceHead>

        {/* 고른 기기의 그림과 표만 그림 */}
        {frameDevice === "pc" ? (
          <GuideAreaView
            group={AREA_GROUP}
            title="화면 틀의 영역"
            columnList={AREA_COLUMN_LIST}
            rowList={PC_AREA_ROW_LIST.map(toGuideAreaRow)}
          >
            <PCFrame />
          </GuideAreaView>
        ) : (
          <GuideAreaView
            group={AREA_GROUP}
            title="화면 틀의 영역"
            columnList={AREA_COLUMN_LIST}
            rowList={MO_AREA_ROW_LIST.map(toGuideAreaRow)}
          >
            <MOFrame />
          </GuideAreaView>
        )}

        <GuideNote>
          번호가 같으면 PC와 모바일이 같은 파일입니다. 영역의 배치는{" "}
          <code>Layout.tsx</code>가 하고, 폭 1024px 이상이면 PC, 그보다 좁으면
          모바일로 그립니다. 메뉴 이름으로 찾아 가는 빠른 이동 창(
          <code>MenuSearch.tsx</code>)은 PC의 메뉴 찾기 칸이나{" "}
          <code>Ctrl K</code>, 모바일의 상단 막대·하단 탭바에서 엽니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="개발 영역: 화면 파일">
        <GuideDescription>
          업무 개발은 ⑤ 화면 파일만 만듭니다. 메뉴의 URL이 화면 파일을 정하므로
          라우터는 고치지 않습니다.
        </GuideDescription>

        <div className="flex flex-wrap items-center gap-2.5">
          <FlowStep title="메뉴 데이터" detail="url: /system/user/list" />
          <Icon name="arrow-right" className="text-text-subtle" />
          <FlowStep title="AutoRouter" detail="URL → 파일 경로" />
          <Icon name="arrow-right" className="text-text-subtle" />
          <FlowStep title="화면 파일" detail={SCREEN_FILE} dev />
        </div>

        <GuideCode title={`src/${SCREEN_FILE}`}>{SCREEN_CODE}</GuideCode>
        <p className="text-sm leading-relaxed text-text-muted">
          화면 전체를 <code>Page</code>로 감쌉니다. 제목과 설명은 메뉴
          데이터에서 오고, 설명은 제목 옆 도움말 아이콘을 누르면 툴팁으로
          보입니다. 그래서 오른쪽에 둘 버튼만 <code>buttons</code>로 넘기고,
          영역 사이 간격은 <code>Page</code>가 정합니다. 화면 종류별 구성은 화면
          템플릿(목록 화면, 입력 화면)에 있습니다.
        </p>

        <GuideDeviceHead
          device={resultDevice}
          onChangeDevice={setResultDevice}
          className="mt-4"
        >
          이 소스가 그리는 화면입니다. 같은 소스가 모바일에서는 표를 카드로 바꿔
          보여줍니다.
        </GuideDeviceHead>

        <div className={BOARD_CLASS}>
          {/* 고른 기기의 화면만 그림 */}
          {resultDevice === "pc" ? <PCResult /> : <MOResult />}
        </div>
      </GuideSection>

      <GuideSection title="화면 틀의 상태">
        <GuideDescription>
          화면 파일에서 읽거나 부를 일이 있는 것만 적었습니다.
        </GuideDescription>

        <GuideTable title="화면 틀의 상태">
          <thead>
            <tr>
              <th scope="col">
                <>
                  파일 (<code>components/layout/</code>)
                </>
              </th>
              <th scope="col">담는 것</th>
              <th scope="col">화면에서 쓰는 예</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>layoutStore.ts</code>
              </td>
              <td>
                PC·모바일 여부, 왼쪽 메뉴 접힘, 전체 메뉴·빠른 이동 창 열림
              </td>
              <td>
                <>
                  PC·모바일 여부는 직접 읽지 않고 <code>useDevice()</code>로
                  읽음. (아래 PC·모바일 나누기)
                </>
              </td>
            </tr>
            <tr>
              <td>
                <code>menuStore.ts</code>
              </td>
              <td>사용자가 쓸 수 있는 메뉴 트리 (최대 5단계)</td>
              <td>
                화면에서 직접 쓸 일은 거의 없음. 메뉴를 바꾼 화면은 저장한 뒤
                loadMenuList()를 다시 부름
              </td>
            </tr>
            <tr>
              <td>
                <code>menuTabStore.ts</code>
              </td>
              <td>열린 메뉴 탭 (PC). 탭마다 주소, state, 저장하지 않은 변경</td>
              <td>
                <>
                  입력 화면이 저장하지 않은 변경을 표시:{" "}
                  <code>setActiveMenuTabDirty(true)</code>
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>

      <GuideSection title="PC·모바일 나누기">
        <GuideDescription>
          폭 1024px 이상은 PC, 그보다 좁으면 모바일입니다. 태블릿도
          모바일입니다. 기준 폭은 <code>theme.css</code>의{" "}
          <code>--breakpoint-lg</code> 한 곳에 있고, <code>lg:</code> 클래스와{" "}
          <code>useDevice()</code>가 함께 씁니다.
        </GuideDescription>

        <GuideTable title="PC·모바일을 나누는 방법">
          <thead>
            <tr>
              <th scope="col">나눌 것</th>
              <th scope="col">방법</th>
              <th scope="col">예</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">모양 (보이기·숨기기, 배치)</th>
              <td>
                <>
                  <code>lg:</code> 클래스
                </>
              </td>
              <td>
                <code>hidden lg:block</code>
              </td>
            </tr>
            <tr>
              <th scope="row">스크립트의 동작·값</th>
              <td>
                <>
                  <code>useDevice()</code>의 <code>isPC</code>·
                  <code>isMobile</code>
                </>
              </td>
              <td>
                <code>{"const { isMobile } = useDevice();"}</code>
              </td>
            </tr>
            <tr>
              <th scope="row">effect 안</th>
              <td>
                <>
                  맨 위에서 <code>useDevice()</code>로 받고{" "}
                  <code>useEffectEvent</code>로 읽음
                </>
              </td>
              <td>
                <code>Layout.tsx</code>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideCode title="스크립트로 나누기">{DEVICE_CODE}</GuideCode>
        <GuideCode title="effect 안에서 읽기">{DEVICE_EFFECT_CODE}</GuideCode>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted">
          <li>
            모양만 다르면 클래스로 나눕니다. 스크립트로 나누면 처음 그릴 때
            깜빡일 수 있습니다.
          </li>
          <li>
            <code>useLayoutStore</code>의 <code>isMobile</code>을 직접 읽거나{" "}
            <code>matchMedia</code>를 쓰지 않습니다. 판단 기준을 바꿀 때{" "}
            <code>useDevice</code>만 고치게 하기 위해서입니다.
          </li>
          <li>
            <code>!isPC</code>, <code>!isMobile</code>처럼 부정형으로 쓰지 않고
            맞는 쪽 이름을 씁니다. 둘은 서로 반대 값입니다.
          </li>
          <li>
            가이드 예제의 모바일 미리보기는 PC 화면 안의 작은 상자라 창 폭으로는
            모바일인지 알 수 없습니다. <code>useDevice()</code>와 화면 폭
            클래스만 이 상자를 모바일로 봅니다.
          </li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

/**
 * 영역 표의 행 하나를 `GuideAreaView`의 행으로 바꾼다.
 *
 * @param row 영역 표의 행
 * @returns 번호와 칸들
 * - `no`: 영역 번호
 * - `dev`: 개발하는 영역인지 여부
 * - `cellList`: 영역 이름, 파일, 보여주는 것, 개발할 때
 */
function toGuideAreaRow(row: AreaRowType): GuideAreaRowType {
  const isDevRow = row.role !== "keep";
  const role = AREA_ROLE[row.role];

  return {
    no: row.no,
    dev: isDevRow,
    cellList: [
      <span
        key="label"
        className={`whitespace-nowrap text-text ${isDevRow ? "font-bold" : ""}`}
      >
        {row.label}
      </span>,
      <span key="file" className="font-mono text-xs whitespace-nowrap">
        {row.fileList.map((file) => (
          <span key={file} className="block">
            {file}
          </span>
        ))}
      </span>,
      row.description,
      <span key="role" className="whitespace-nowrap">
        <Badge color={role.color}>{role.label}</Badge>
      </span>,
    ],
  };
}

/**
 * 화면 안의 업무 화면 틀(`Page`)과 흉내 낸 머리말·내용을 그린다. PC·모바일 그림이 함께 쓴다.
 */
function ScreenBody() {
  return (
    <GuideArea
      no={6}
      tag="Page.tsx"
      className="flex flex-1 flex-col gap-2 rounded-lg border p-2.5"
    >
      <GuideAreaLabel no={6} name="Page" />

      {/* 머리말(PageHeader): 제목·설명 도움말 아이콘과 오른쪽 버튼 */}
      <div className="flex items-center gap-2.5">
        <div className="flex flex-1 items-center gap-1.5">
          <GuideBar className="w-1/3" />
          <Icon
            name="circle-question-mark"
            size="xs"
            className="text-text-subtle"
          />
        </div>
        <span className="rounded-md bg-primary px-2.5 py-1 text-xs font-bold text-white">
          등록
        </span>
      </div>

      <div className="grid gap-2 rounded-lg border border-border bg-surface/85 p-2.5">
        <GuideBar className="w-2/5" />
        <GuideBar className="w-2/3" />
      </div>
      <div className="grid flex-1 content-start gap-2 rounded-lg border border-border bg-surface/85 p-2.5">
        <GuideBar />
        <GuideBar className="w-9/10" />
        <GuideBar className="w-19/20" />
        <GuideBar className="w-4/5" />
      </div>
    </GuideArea>
  );
}

/**
 * PC 화면 틀 그림을 그린다.
 */
function PCFrame() {
  return (
    <div className="flex h-125 w-full max-w-225 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-layer">
      <GuideArea
        no={1}
        tag="LeftPC.tsx"
        className="flex w-52 shrink-0 flex-col gap-2.5 border-r-2 p-3"
      >
        <GuideAreaLabel no={1} name="LeftPC" />
        <span className="flex items-center gap-1.5 text-xs font-extrabold">
          <span className="grid size-4.5 place-items-center rounded bg-primary text-white">
            A
          </span>
          AWS admin
        </span>
        <div className="h-6 rounded-md bg-surface-strong" />
        <GuideArea
          no={2}
          tag="MenuTreePC.tsx"
          className="flex flex-1 flex-col gap-2 rounded-lg border p-2.5"
        >
          <GuideAreaLabel no={2} name="MenuTreePC" />
          <GuideBar className="w-7/10" />
          <GuideBar className="ml-3 w-11/20" />
          <GuideBar className="ml-3 w-3/5" />
          <GuideBar className="w-3/4" />
          <GuideBar className="ml-3 w-1/2" />
        </GuideArea>
        <div className="flex items-center gap-1.5">
          <span className="size-4.5 rounded-full bg-primary-soft-hover" />
          <GuideBar className="w-15" />
        </div>
      </GuideArea>

      <div className="flex min-w-0 flex-1 flex-col">
        <GuideArea
          no={3}
          tag="Header.tsx"
          className="flex h-13.5 shrink-0 items-center border-b-2 px-3.5"
        >
          <GuideAreaLabel no={3} name="Header" />
        </GuideArea>
        <GuideArea
          no={4}
          tag="MenuTabPC.tsx"
          className="flex h-11 shrink-0 items-center gap-2.5 border-b-2 px-3.5"
        >
          <GuideAreaLabel no={4} name="MenuTabPC" />
          <span className="rounded-md bg-surface-strong px-2.5 py-1 text-xs text-text-subtle">
            대시보드
          </span>
          <span className="rounded-md bg-primary-soft px-2.5 py-1 text-xs font-bold text-primary-ink">
            사용자
          </span>
        </GuideArea>
        <GuideArea
          no={5}
          tag="UserList.tsx"
          dev
          className="m-2.5 flex flex-1 flex-col gap-2.5 rounded-xl p-3"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <GuideAreaLabel no={5} name="화면" dev />
            <span className="font-mono text-xs text-primary-ink">
              {SCREEN_FILE}
            </span>
          </div>
          <ScreenBody />
        </GuideArea>
      </div>
    </div>
  );
}

/**
 * 모바일 화면 틀 그림을 그린다. 기본 화면과 전체 메뉴를 연 화면을 나란히 둔다.
 */
function MOFrame() {
  return (
    <>
      <figure>
        <GuidePhone>
          <GuideArea
            no={3}
            tag="Header.tsx"
            className="flex h-13 shrink-0 items-center border-b-2 px-3"
          >
            <GuideAreaLabel no={3} name="Header" />
          </GuideArea>
          <GuideArea
            no={5}
            tag="UserList.tsx"
            dev
            className="m-2 mb-20 flex flex-1 flex-col gap-2.5 rounded-xl p-2.5"
          >
            <GuideAreaLabel no={5} name="화면" dev />
            <span className="font-mono text-xs break-all text-primary-ink">
              {SCREEN_FILE}
            </span>
            <ScreenBody />
          </GuideArea>
          <GuideArea
            no={9}
            tag="ScrollTopMO.tsx"
            tagClassName="top-2 right-12"
            className="absolute right-4 bottom-22 grid size-9 place-items-center rounded-full border"
          >
            <span className="absolute -top-2 -left-2.5">
              <GuideAreaNo no={9} to="row" />
            </span>
            <Icon name="arrow-up" size="sm" />
          </GuideArea>
          <GuideArea
            no={7}
            tag="BottomMO.tsx"
            className="absolute inset-x-0 bottom-0 flex h-16 flex-col gap-1.5 border-t px-3 py-2"
          >
            <GuideAreaLabel no={7} name="BottomMO" />
            <div className="flex justify-around text-text-subtle">
              <Icon name="house" size="sm" />
              <Icon name="search" size="sm" />
              <Icon name="menu" size="sm" />
            </div>
          </GuideArea>
        </GuidePhone>
        <figcaption className="mt-2.5 text-center text-xs text-text-subtle">
          기본 화면
        </figcaption>
      </figure>

      <figure>
        <GuidePhone>
          <div className="h-13 shrink-0 border-b-2 border-border" />
          <div className="absolute inset-0 bg-scrim" />
          <GuideArea
            no={8}
            tag="MenuMO.tsx"
            className="absolute inset-y-0 left-0 flex w-4/5 flex-col gap-2.5 border-r-2 px-3 py-3.5"
          >
            <GuideAreaLabel no={8} name="MenuMO" />
            <span className="flex items-center gap-1.5 text-xs font-extrabold">
              <span className="grid size-4.5 place-items-center rounded bg-primary text-white">
                A
              </span>
              AWS admin
            </span>
            <GuideBar className="w-9/20" />
            <GuideBar className="w-7/10" />
            <GuideBar className="w-3/5" />
            <GuideBar className="mt-2 w-9/20" />
            <GuideBar className="w-3/4" />
          </GuideArea>
        </GuidePhone>
        <figcaption className="mt-2.5 text-center text-xs text-text-subtle">
          하단 탭바의 전체 메뉴를 누르면
        </figcaption>
      </figure>
    </>
  );
}

/** `FlowStep`의 props */
type FlowStepProps = {
  /** 단계 이름 */
  title: string;

  /** 이름 아래 작은 설명 */
  detail: string;

  /** 개발하는 단계인지 여부. 강조색 점선으로 그림 */
  dev?: boolean;
};

/**
 * 메뉴 데이터 → 라우터 → 화면 파일 흐름의 단계 하나를 그린다.
 *
 * @param props 단계 속성
 * @param props.title 단계 이름
 * @param props.detail 이름 아래 작은 설명
 * @param props.dev 개발하는 단계인지 여부
 */
function FlowStep({ title, detail, dev = false }: FlowStepProps) {
  // 개발하는 단계는 화면 틀 그림의 개발 영역과 같은 모양
  const shapeClass = dev
    ? "border-2 border-dashed border-primary bg-primary-soft"
    : "border border-border bg-surface";

  return (
    <div className={`rounded-xl px-3.5 py-2.5 text-sm text-text ${shapeClass}`}>
      {title}
      <small className="block text-xs text-text-subtle">{detail}</small>
    </div>
  );
}

/** `SourceMark`의 props */
type SourceMarkProps = {
  /** 배치 클래스 */
  className?: string;
};

/**
 * 소스가 그리는 영역의 점선 테두리와 꼬리표를 그린다. 감싸는 요소는 `relative`여야 한다.
 *
 * @param props 표시 속성
 * @param props.className 배치 클래스
 */
function SourceMark({ className = "" }: SourceMarkProps) {
  return (
    <>
      <div
        className={`pointer-events-none absolute inset-1.5 rounded-xl border-2 border-dashed border-primary ${className}`}
      />
      <span className="absolute top-3.5 left-4 inline-flex items-center gap-1 rounded-md bg-primary px-2 py-0.5 text-xs font-bold text-white">
        <Icon name="code-xml" size="xs" />
        개발 영역 · UserList.tsx
      </span>
    </>
  );
}

/**
 * 그린 화면의 머리말(제목, 설명 도움말 아이콘, 등록 버튼)을 그린다. 제목은 메뉴 데이터의 사용자 목록 화면과 같은 글이다.
 */
function ResultPageHeader() {
  return (
    <div className="mb-4 flex items-start justify-between gap-2.5">
      <div className="flex min-w-0 items-center gap-1">
        <b className="text-lg text-text">사용자 목록</b>
        <Icon
          name="circle-question-mark"
          size="sm"
          className="text-text-subtle"
        />
      </div>
      <Button action="add" size="sm">
        등록
      </Button>
    </div>
  );
}

/**
 * 그린 화면의 그리드 제목 줄(제목, 추가 버튼)을 그린다.
 */
function ResultGridHead() {
  return (
    <div className="flex items-center justify-between border-b border-border px-3 py-2.5">
      <b className="text-sm text-text">사용자 목록</b>
      <Button action="add" size="xs">
        추가
      </Button>
    </div>
  );
}

/**
 * 화면 파일이 PC에서 그리는 화면을 화면 틀까지 포함해 그린다.
 */
function PCResult() {
  return (
    <div className="flex w-full max-w-240 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-layer">
      <aside className="flex w-48 shrink-0 flex-col gap-1.5 border-r border-border px-2.5 py-3 text-xs">
        <span className="mx-1 mb-1.5">
          <Logo />
        </span>
        <div className="flex h-7 items-center gap-1.5 rounded-lg bg-surface-strong px-2 text-text-subtle">
          <Icon name="search" size="xs" />
          메뉴 찾기
        </div>
        <span className="mx-1.5 mt-2.5 mb-0.5 font-bold text-text-subtle">
          시스템 설정
        </span>
        <span className="flex h-7.5 items-center gap-1.5 px-2 font-bold text-text">
          <Icon name="user-cog" size="sm" />
          사용자
        </span>
        <span className="ml-5 flex h-7.5 items-center rounded-lg bg-primary-soft px-2 font-bold text-primary-ink">
          사용자 목록
        </span>
        <span className="mt-auto flex items-center gap-1.5 p-1.5 text-text-muted">
          <span className="size-5 rounded-full bg-primary-soft-hover" />
          홍길동
        </span>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-11.5 items-center gap-2.5 border-b border-border px-4 text-xs text-text-subtle">
          <span className="flex-1">
            시스템 설정 › <b className="text-text">사용자</b>
          </span>
          <Badge color="warning" dot>
            LOCAL
          </Badge>
          <Icon name="bell" size="sm" />
        </div>
        <div className="flex h-10 items-end gap-1 border-b border-border px-3 text-xs">
          <span className="px-3 py-2 text-text-subtle">대시보드</span>
          <span className="rounded-t-lg bg-surface-soft px-3 py-2 font-bold text-text">
            사용자
          </span>
        </div>

        <div className="relative min-w-0 bg-surface-soft px-4.5 pt-11 pb-4.5">
          <SourceMark />
          <ResultPageHeader />
          <div className="overflow-hidden rounded-xl border border-border bg-surface">
            <ResultGridHead />
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-surface-soft text-left text-text-subtle">
                  <th scope="col" className="px-3 py-2">
                    이름
                  </th>
                  <th scope="col" className="px-3 py-2">
                    부서
                  </th>
                  <th scope="col" className="px-3 py-2">
                    이메일
                  </th>
                  <th scope="col" className="px-3 py-2 text-center">
                    상태
                  </th>
                  <th scope="col" className="px-3 py-2 text-center">
                    가입일
                  </th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_USER_LIST.map((user) => {
                  const status = USER_STATUS[user.statusCd];

                  return (
                    <tr key={user.userNo} className="border-t border-border">
                      <td className="px-3 py-2.5 font-semibold text-text">
                        {user.userNm}
                      </td>
                      <td className="px-3 py-2.5">{user.deptNm}</td>
                      <td className="max-w-40 truncate px-3 py-2.5">
                        {user.email}
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        <Badge color={status.color} dot>
                          {status.label}
                        </Badge>
                      </td>
                      <td className="px-3 py-2.5 text-center">{user.regDt}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 화면 파일이 모바일에서 그리는 화면을 상단 막대, 하단 탭바와 함께 그린다. 표는 카드로 바뀐다.
 */
function MOResult() {
  return (
    <GuidePhone>
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3.5">
        <Logo markOnly />
        <b className="flex-1 text-sm text-text">사용자</b>
        <Icon name="search" size="sm" className="text-text-subtle" />
        <Icon name="bell" size="sm" className="text-text-subtle" />
      </div>

      <div className="relative flex-1 overflow-hidden bg-surface-soft px-4 pt-11 pb-3.5">
        <SourceMark />
        <ResultPageHeader />
        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          <ResultGridHead />
          <div className="grid gap-2 bg-surface-soft p-2">
            {SAMPLE_USER_LIST.map((user) => {
              const status = USER_STATUS[user.statusCd];

              return (
                <dl
                  key={user.userNo}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 rounded-lg border border-border bg-surface px-3 py-2.5 text-xs"
                >
                  <dt className="text-text-subtle">이름</dt>
                  <dd className="font-semibold text-text">{user.userNm}</dd>
                  <dt className="text-text-subtle">부서</dt>
                  <dd>{user.deptNm}</dd>
                  <dt className="text-text-subtle">이메일</dt>
                  <dd className="truncate">{user.email}</dd>
                  <dt className="text-text-subtle">상태</dt>
                  <dd>
                    <Badge color={status.color} dot>
                      {status.label}
                    </Badge>
                  </dd>
                </dl>
              );
            })}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex h-13 items-center justify-around border-t border-border bg-surface/95 text-text-subtle shadow-layer">
        <Icon name="house" size="sm" />
        <Icon name="search" size="sm" />
        <Icon name="menu" size="sm" />
      </div>
    </GuidePhone>
  );
}
