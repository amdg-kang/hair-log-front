/**
 * 백엔드가 생기기 전에 쓰는 목업 메뉴 트리를 제공한다. 백엔드가 연결되면 지운다.
 *
 * 화면 파일을 만든 메뉴만 둔다. 화면을 새로 만들면 여기에 메뉴와 화면을 넣는다.
 * id는 DB가 만드는 값(UUID)과 같은 모양으로 둔다. 코드에 id를 적는 실수가 바로 드러나게 하기 위해서다.
 */
import type { MenuType } from "@/features/system/menu/menuType";

/** 목업 메뉴 트리. 1단계는 그룹 제목, 2단계는 아이콘 메뉴. 프론트 가이드는 운영 DB에 넣지 않음 */
export const MENU_LIST: MenuType[] = [
  {
    id: "ed9b42ab-4347-4cb3-a1fc-fb4eb6fed12f",
    label: "시스템 설정",
    children: [
      {
        id: "c17e5496-75f3-40fb-9f39-1ffebbdcf366",
        label: "사용자",
        icon: "user-cog",
        screens: [
          {
            id: "486b2317-bf19-497f-90b1-aca13946ffc0",
            title: "사용자 목록",
            description: "시스템 사용자를 찾고 정보를 봐요.",
            primary: "Y",
            url: "/system/user/list",
          },
          {
            id: "592264ff-1ab2-44e8-8f5c-fc04e09f3fdc",
            title: "사용자 상세",
            description: "사용자 한 명의 정보를 봐요.",
            primary: "N",
            url: "/system/user/detail",
          },
        ],
      },
    ],
  },
  {
    id: "d2f95dad-f7a4-42fa-92d5-f2ecfed28d85",
    label: "프론트 가이드",
    children: [
      {
        id: "6c04a968-4b05-4b37-9847-2cae93726dc9",
        label: "시작하기",
        icon: "book-open",
        children: [
          {
            id: "685d93f8-7830-4ff3-9361-e2027364c99e",
            label: "개요",
            screens: [
              {
                id: "594c3d38-fdc2-42d7-a3c8-ba3baa3de34d",
                title: "개요",
                description:
                  "프론트 프로젝트가 어떻게 생겼고, 무엇부터 읽으면 되는지 안내해요.",
                primary: "Y",
                url: "/guide/front/start/overview",
              },
            ],
          },
          {
            id: "fd52271a-e0b3-4c4f-bce9-43818af65f9d",
            label: "개발 환경",
            screens: [
              {
                id: "5d70d243-6d32-4a1e-806d-3af269935494",
                title: "개발 환경",
                description:
                  "기술 구성, 실행 환경, 명령, 편집기 설정을 정리해요.",
                primary: "Y",
                url: "/guide/front/start/environment",
              },
            ],
          },
          {
            id: "a3111e5d-8ab0-48ff-ac2d-dd99091091e9",
            label: "로컬 세팅",
            screens: [
              {
                id: "10017029-f225-4e47-a5fa-68a6e8aac44e",
                title: "로컬 세팅",
                description:
                  "새 PC에서 프론트를 처음 띄우기까지의 순서를 안내해요.",
                primary: "Y",
                url: "/guide/front/start/setup",
              },
            ],
          },
          {
            id: "18b26224-5b84-4045-94b3-4e7fff9516d5",
            label: "화면 구성",
            screens: [
              {
                id: "986cc503-b67d-42af-82cd-009fc958bca9",
                title: "화면 구성",
                description:
                  "화면 틀의 영역과 파일, 업무 개발을 하는 곳을 보여줘요.",
                primary: "Y",
                url: "/guide/front/start/layout",
              },
            ],
          },
          {
            id: "c237014c-38fc-443f-a20e-3469d0bfeee6",
            label: "폴더 규칙",
            screens: [
              {
                id: "f254bcb0-0dcf-41f0-8895-540790c8e205",
                title: "폴더 규칙",
                description:
                  "파일을 두는 곳과 업무 폴더, 공통 컴포넌트의 구조를 정리해요.",
                primary: "Y",
                url: "/guide/front/start/folder",
              },
            ],
          },
          {
            id: "a0f494cd-7a9a-41e3-a080-b9ebbce636b0",
            label: "네이밍 규칙",
            screens: [
              {
                id: "706b3ca3-0eee-4232-a8b2-5b26661b477f",
                title: "네이밍 규칙",
                description: "파일·함수·변수·타입의 이름 규칙을 정리해요.",
                primary: "Y",
                url: "/guide/front/start/naming",
              },
            ],
          },
          {
            id: "d593dc35-15cf-44b9-a1fb-0617f4b1b48c",
            label: "코드 규칙",
            screens: [
              {
                id: "3c2d6660-f793-42e3-bea9-b8fbeef40d99",
                title: "코드 규칙",
                description: "코드를 쓰는 규칙과 주석 다는 법을 정리해요.",
                primary: "Y",
                url: "/guide/front/start/code",
              },
            ],
          },
          {
            id: "a837c1be-dd50-48ff-91a2-59efae50ab81",
            label: "소스 검사",
            screens: [
              {
                id: "51c003b0-e5bf-4386-8b90-417d08959438",
                title: "소스 검사",
                description:
                  "포맷, 린트, 타입 검사가 언제 돌고 결과가 어떻게 나오는지 안내해요.",
                primary: "Y",
                url: "/guide/front/start/check",
              },
            ],
          },
          {
            id: "46a475c4-5ba6-4ba5-84aa-d1364b6e9da3",
            label: "API 호출",
            screens: [
              {
                id: "161108ff-56dd-4209-b86c-1c44959ca02f",
                title: "API 호출",
                description:
                  "화면에서 서버를 부르는 방법과 공통 처리를 안내해요.",
                primary: "Y",
                url: "/guide/front/start/api",
              },
            ],
          },
        ],
      },
      {
        id: "033c3956-eaa3-49e6-aa6d-a0ed5289eec6",
        label: "공통 컴포넌트",
        icon: "blocks",
        children: [
          {
            id: "08b5f4e1-0747-438c-b8db-f1f5838be50b",
            label: "Button",
            screens: [
              {
                id: "2dbf4008-9cc6-4eaf-ad0d-693dc0c519ba",
                title: "Button",
                description: "버튼과 버튼 묶음의 props와 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/component/button",
              },
            ],
          },
          {
            id: "c66c5b5b-f188-4ee4-866e-7363f375758d",
            label: "Icon",
            screens: [
              {
                id: "7c067a91-996d-4050-a431-0b2c25e8c1d0",
                title: "Icon",
                description: "아이콘의 props와 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/component/icon",
              },
            ],
          },
          {
            id: "e4d80419-cd89-4bd8-84f9-60144fb56bab",
            label: "Badge",
            screens: [
              {
                id: "6290a72a-72d7-49f8-9163-284ca717e1e8",
                title: "Badge",
                description: "배지의 props와 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/component/badge",
              },
            ],
          },
          {
            id: "bf264f4d-c002-4cf3-bd1e-65b97605fcf7",
            label: "Tooltip",
            screens: [
              {
                id: "dcf81c0f-67dd-4a60-a6a4-b04d0b1ea4f2",
                title: "Tooltip",
                description: "툴팁의 props와 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/component/tooltip",
              },
            ],
          },
          {
            id: "1fbf010f-90f0-4022-ad7f-90915b768c97",
            label: "Tab",
            screens: [
              {
                id: "55508bf9-1abe-4135-909e-25582de85160",
                title: "Tab",
                description: "탭의 props와 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/component/tab",
              },
            ],
          },
          {
            id: "6295a064-dad9-4c62-8b5a-4ff3adc0ad77",
            label: "Grid · Paging",
            screens: [
              {
                id: "aacfa5a4-b717-4764-8f5f-5b3d0e025a57",
                title: "Grid · Paging",
                description: "목록 그리드와 페이징의 props와 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/component/grid",
              },
            ],
          },
          {
            id: "b4591df1-e049-4f99-9937-95d2bc80eb5e",
            label: "폼 입력",
            screens: [
              {
                id: "76201558-bec1-48fa-a237-7ad977c28edb",
                title: "폼 입력",
                description: "폼과 입력 컴포넌트의 props와 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/component/form",
              },
            ],
          },
          {
            id: "6c29bb3d-c51d-44bb-9b57-71ec48be40b7",
            label: "날짜 입력",
            screens: [
              {
                id: "094aeb4f-3757-4d56-8f7e-9722ef3bf329",
                title: "날짜 입력",
                description: "날짜·기간 입력의 props와 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/component/date",
              },
            ],
          },
          {
            id: "6bbda709-b186-4c23-86f6-4142e68db00a",
            label: "조회 조건",
            screens: [
              {
                id: "b8f1a558-92b5-479f-9b88-7a1da8321cd5",
                title: "조회 조건",
                description: "목록의 조회 조건 영역의 props와 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/component/search-panel",
              },
            ],
          },
          {
            id: "f840fdfd-dc89-4e75-a97e-93576d7aa450",
            label: "알림·확인창 · 팝업",
            screens: [
              {
                id: "2badd81b-eca6-461a-aa08-7e174d2d839d",
                title: "알림·확인창 · 팝업",
                description:
                  "알림창, 확인창, 업무 팝업을 띄우는 방법과 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/component/layer",
              },
            ],
          },
          {
            id: "22e3cde3-687d-4381-8cc7-fc80f6840091",
            label: "toast · loadingbar",
            screens: [
              {
                id: "8f4410c3-460f-4b74-bc88-9fe968c1d2c9",
                title: "toast · loadingbar",
                description:
                  "토스트와 로딩 표시를 띄우는 방법과 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/component/toast",
              },
            ],
          },
        ],
      },
      {
        id: "8118520e-7dc8-4e9b-96d4-051d3cf7c731",
        label: "유틸",
        icon: "wrench",
        children: [
          {
            id: "080c5653-d296-4860-a9be-9b9332cecc06",
            label: "날짜",
            screens: [
              {
                id: "dbe76622-0bd4-4cc1-b362-3ca44660f206",
                title: "날짜 (dateUtil)",
                description:
                  "날짜 계산과 서식 함수의 사용법과 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/util/date",
              },
            ],
          },
          {
            id: "5430217b-14b8-4da4-988e-a7daa52c98ab",
            label: "데이터",
            screens: [
              {
                id: "d931a7fb-359d-4462-a445-404c6601ef85",
                title: "데이터 (dataUtil)",
                description: "값 비교 함수의 사용법과 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/util/data",
              },
            ],
          },
          {
            id: "d71a0b2e-e83c-4310-b7a3-b1b494c789ff",
            label: "문자열",
            screens: [
              {
                id: "133ff831-3fbf-4562-802d-0a9cc5b907e9",
                title: "문자열 (stringUtil)",
                description: "조사를 고르는 함수의 사용법과 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/util/string",
              },
            ],
          },
          {
            id: "3f6b2c1e-8a4d-4e7b-9c2f-5d1a0e6b7c84",
            label: "형식",
            screens: [
              {
                id: "a9e4d7b2-1c5f-4a8e-b3d6-7f0c2e9a4b15",
                title: "형식 (formatUtil)",
                description:
                  "숫자·전화번호를 보여주고 이메일·URL 형식을 검사하는 함수의 사용법과 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/util/format",
              },
            ],
          },
        ],
      },
      {
        id: "19d928fc-ac26-4e0b-bbec-fdbe27b20973",
        label: "화면 템플릿",
        icon: "layout-template",
        children: [
          {
            id: "6a7301ef-2bf3-4fce-aff2-bf772bfdf9b1",
            label: "목록 화면",
            screens: [
              {
                id: "cefb637e-adc5-4e9b-b5cf-12d5b9db86b8",
                title: "목록 화면",
                description:
                  "조회 조건, 그리드, 페이징을 조합한 목록 화면의 구성과 소스를 보여줘요.",
                primary: "Y",
                url: "/guide/front/template/list",
              },
            ],
          },
          {
            id: "16e5f513-3d89-4265-88be-a2405e98365b",
            label: "입력 화면",
            screens: [
              {
                id: "7ce56df0-c597-4578-ae80-cb228ada4043",
                title: "입력 화면",
                description:
                  "폼 입력을 줄로 배치하고 아래에 저장 버튼을 고정한 입력 화면의 구성과 소스를 보여줘요.",
                primary: "Y",
                url: "/guide/front/template/form",
              },
            ],
          },
        ],
      },
      {
        id: "07a1e491-b8b4-454e-9309-5485103df213",
        label: "가이드 작성",
        icon: "notebook-pen",
        children: [
          {
            id: "bc5fe67a-e043-4ba7-a2d6-2ae1fbc087df",
            label: "가이드 작성법",
            screens: [
              {
                id: "e2fa7d26-a24f-4873-bdd1-3e762422ba6c",
                title: "가이드 작성법",
                description:
                  "시작하기·공통 컴포넌트·유틸·화면 템플릿 가이드 화면을 만들고 고치는 방법을 안내해요.",
                primary: "Y",
                url: "/guide/front/writing/method",
              },
            ],
          },
          {
            id: "01fa3d07-9c15-472e-b31a-0bb66285b999",
            label: "가이드 컴포넌트",
            screens: [
              {
                id: "3aeb1cae-8ffc-420f-b9d0-17ccc9f2948a",
                title: "가이드 컴포넌트",
                description:
                  "가이드 화면을 만드는 컴포넌트의 위치, props와 예제를 보여줘요.",
                primary: "Y",
                url: "/guide/front/writing/component",
              },
            ],
          },
        ],
      },
    ],
  },
];
