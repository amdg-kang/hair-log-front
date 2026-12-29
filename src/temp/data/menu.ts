/**
 * 백엔드가 생기기 전에 쓰는 목업 메뉴 트리를 제공한다. 백엔드가 연결되면 지운다.
 *
 * 화면을 새로 만들면 여기에 메뉴와 화면을 넣는다. 화면 파일이 아직 없는 메뉴를 열면 화면 파일 없음 안내가 나온다.
 * id는 DB가 만드는 값(UUID)과 같은 모양으로 둔다. 코드에 id를 적는 실수가 바로 드러나게 하기 위해서다.
 */
import type { MenuType } from "@/features/system/menu/menuType";
import { TIMER_LIST } from "@/temp/data/timer";

/** 목업 메뉴 트리. 1단계는 그룹 제목, 2단계는 아이콘 메뉴 */
export const MENU_LIST: MenuType[] = [
  {
    id: "0f316e08-f150-4602-b096-644e4e0dd281",
    label: "WORKSPACE",
    homeYn: "Y",
    children: [
      {
        id: "eae04b01-0787-4af3-aaf3-edab60b2d2e8",
        label: "예약 캘린더",
        labelMO: "예약",
        icon: "calendar",
        screens: [
          {
            id: "a0ecaae5-7b41-4397-aee3-994204fe49e7",
            title: "예약 캘린더",
            description: "",
            primary: "Y",
            url: "/salon/reservation/calendar",
          },
        ],
      },
      {
        id: "3cba3fab-a424-43f5-8b35-edac7b69ddd3",
        label: "고객 상담",
        labelMO: "상담",
        icon: "users-round",
        screens: [
          {
            id: "37a860b6-944f-4595-9f87-79e5942a1a27",
            title: "고객 상담",
            description: "",
            primary: "Y",
            url: "/salon/consult/detail",
          },
          {
            id: "9bb4ffff-bbc8-4b18-8570-cf78c35b14ff",
            title: "컬러 레시피",
            description: "",
            primary: "N",
            url: "/salon/consult/recipe",
          },
          {
            id: "4d042ef2-a163-4151-8fb7-a576551b7d89",
            title: "시술 설정",
            description: "",
            primary: "N",
            url: "/salon/consult/setting",
          },
          {
            id: "d700cd01-5f92-477f-b1da-777c51db28d1",
            title: "홈케어 카드",
            description: "",
            primary: "N",
            url: "/salon/consult/homecare",
          },
        ],
      },
      {
        id: "9a0a4898-899b-4fe7-8f97-6880bfd751eb",
        label: "시술 타이머",
        labelMO: "타이머",

        // 타이머를 추가하거나 끝내면 바뀌므로 메뉴를 받을 때마다 다시 셈
        get count() {
          return TIMER_LIST.length;
        },

        icon: "timer",
        screens: [
          {
            id: "59873121-023b-409a-b7a4-5430973e2ffe",
            title: "시술 타이머",
            description: "",
            primary: "Y",
            url: "/salon/timer/list",
          },
        ],
      },
      {
        id: "935b6ef2-c704-4d1e-ac8c-9938e280ecc2",
        label: "포트폴리오",
        labelMO: "포트폴리오",
        icon: "image",
        screens: [
          {
            id: "018872e1-302f-4845-b1aa-df7010cf06ed",
            title: "포트폴리오",
            description: "",
            primary: "Y",
            url: "/salon/portfolio/edit",
          },
        ],
      },
      {
        id: "4e8c0d50-f4be-4a93-ab93-5ff43050e88c",
        label: "개인 정산",
        icon: "trending-up",
        screens: [
          {
            id: "95e88691-55a8-4d08-831a-05530a219466",
            title: "개인 정산",
            description: "",
            primary: "Y",
            url: "/salon/settlement/detail",
          },
        ],
      },
    ],
  },
  {
    id: "5fb354da-731c-4947-9c24-1bdf328c48e5",
    label: "MANAGEMENT",
    children: [
      {
        id: "1ed463da-706c-45be-8e05-2601aa236e05",
        label: "매장 관리",
        labelMO: "매장",
        icon: "store",
        screens: [
          {
            id: "511a6234-4303-4c08-90ad-a0b52e399cac",
            title: "매장 관리",
            description: "",
            primary: "Y",
            url: "/management/store/detail",
          },
        ],
      },
      {
        id: "e1e9839b-6c5c-4b81-aa23-db6d86029b18",
        label: "가맹점 관리",
        labelMO: "본사",
        headerTitle: "HAIR LOG 파트너센터",
        icon: "trending-up",
        screens: [
          {
            id: "35491d93-d356-4e88-a707-dd1a21913ee8",
            title: "가맹점 관리",
            description: "",
            primary: "Y",
            url: "/management/franchise/detail",
          },
        ],
      },
    ],
  },
];
