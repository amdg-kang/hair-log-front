/**
 * 프론트 가이드의 Icon 화면(`/guide/front/component/icon`)을 정의한다.
 *
 * `Icon`의 props, 고쳐서 실행할 수 있는 예제, 아이콘 목록, 맞는 쓰임과 틀린 쓰임을 보여준다.
 * 아이콘 목록의 데이터(`iconList.json`, 분류·태그·별칭·그림)는 `scripts/update-icon-list.ps1`이 Lucide 저장소에서 만든다.
 * 데이터가 커서 화면 파일에 넣지 않고, 아이콘 목록을 그릴 때 따로 받는다.
 */
import { createElement, useEffect, useRef, useState } from "react";
import { Input } from "@/components/common/form/Form";
import { Tab, TabGroup } from "@/components/common/Tab";
import { toast } from "@/components/common/toast/Toast";
import {
  GuideComponentPage,
  GuidePropsSection,
} from "@/features/guide/GuideComponentPage";
import {
  GuideExample,
  GuideExampleSection,
  GuideHint,
} from "@/features/guide/GuideExample";
import {
  GuideDescription,
  GuideHeading,
  GuideSection,
} from "@/features/guide/GuidePage";
import { GuideProp, GuidePropsTable } from "@/features/guide/GuidePropsTable";
import {
  GuideBad,
  GuideGood,
  GuideUsage,
  GuideUsageSection,
} from "@/features/guide/GuideUsage";
import { formatNumber } from "@/utils/formatUtil";

/** 아이콘 그림을 이루는 SVG 요소 하나 */
type LucideIconNodeType = {
  /** 요소 이름 (예: `path`, `circle`) */
  tag: string;

  /**
   * 요소의 속성. 키는 속성 이름(`d`, `cx`), 값은 속성 값.
   *
   * JSON에서 추론한 타입은 다른 요소에만 있는 속성을 `undefined`로 갖고 있어 값에 `undefined`를 허용함
   */
  attr: Record<string, string | undefined>;
};

/** Lucide 아이콘 하나의 정보. `iconList.json`의 항목 */
type LucideIconInfoType = {
  /** 아이콘 이름 (예: `trash`) */
  name: string;

  /** 속한 분류의 이름 목록 (예: `files`) */
  categoryList: string[];

  /** 검색용 영문 태그 목록 */
  tagList: string[];

  /** 같은 아이콘을 가리키는 예전 이름 목록 (예: `trash-2`) */
  aliasList: string[];

  /** 그림을 이루는 SVG 요소 목록 */
  nodeList: LucideIconNodeType[];
};

/** Lucide 분류 하나 */
type LucideCategoryType = {
  /** 분류 이름 (예: `arrows`) */
  name: string;

  /** 분류 제목 */
  title: string;
};

/** 아이콘 목록 데이터. `iconList.json`의 내용 */
type IconListDataType = {
  /** 데이터를 만든 Lucide 버전 */
  version: string;

  /** 분류 목록 */
  categoryList: LucideCategoryType[];

  /** 아이콘 목록 */
  iconList: LucideIconInfoType[];
};

/** 자주 쓰는 아이콘 하나 */
type CommonIconType = {
  /** 아이콘 이름 */
  name: string;

  /** 이 아이콘을 쓰는 뜻 */
  meaning: string;
};

/** 자주 쓰는 아이콘의 그룹 하나 */
type CommonIconGroupType = {
  /** 그룹 이름 */
  title: string;

  /** 그룹의 아이콘 목록 */
  iconList: CommonIconType[];
};

/** 아이콘 칸 하나(`IconTile`)의 props */
type IconTileProps = {
  /** 아이콘 이름. 누르면 이 이름을 복사함 */
  name: string;

  /** 그릴 아이콘의 정보. Lucide에 없는 이름이면 `undefined` */
  icon: LucideIconInfoType | undefined;

  /** 이름 아래에 보여줄 뜻. 자주 쓰는 아이콘에만 있음 */
  meaning?: string;

  /** 아이콘 크기(px) */
  iconSize: number;
};

/**
 * 분류 탭의 순서와 한글 이름. 관리자 화면에서 자주 고르는 분류를 앞에 둠.
 *
 * Lucide에 새 분류가 생기면 이 목록 뒤에 영문 이름 그대로 붙음
 */
const CATEGORY_TITLE_LIST = [
  { name: "arrows", title: "화살표" },
  { name: "layout", title: "레이아웃" },
  { name: "files", title: "파일" },
  { name: "text", title: "글자 서식" },
  { name: "account", title: "계정·권한" },
  { name: "security", title: "보안" },
  { name: "notifications", title: "알림" },
  { name: "communication", title: "소통" },
  { name: "mail", title: "메일" },
  { name: "time", title: "시간·달력" },
  { name: "charts", title: "차트" },
  { name: "finance", title: "금융" },
  { name: "navigation", title: "위치·장소" },
  { name: "development", title: "개발" },
  { name: "devices", title: "기기" },
  { name: "connectivity", title: "연결" },
  { name: "multimedia", title: "멀티미디어" },
  { name: "photography", title: "사진" },
  { name: "design", title: "디자인" },
  { name: "tools", title: "도구" },
  { name: "shapes", title: "도형" },
  { name: "cursors", title: "커서" },
  { name: "letters-digits", title: "글자·숫자" },
  { name: "math", title: "수학" },
  { name: "people", title: "사람" },
  { name: "social", title: "소셜" },
  { name: "shopping", title: "쇼핑" },
  { name: "logistics", title: "물류" },
  { name: "buildings", title: "건물" },
  { name: "home", title: "집" },
  { name: "accessibility", title: "접근성" },
  { name: "ai", title: "AI" },
  { name: "education", title: "교육" },
  { name: "medical", title: "의료" },
  { name: "science", title: "과학" },
  { name: "transportation", title: "교통" },
  { name: "travel", title: "여행" },
  { name: "weather", title: "날씨" },
  { name: "nature", title: "자연" },
  { name: "sustainability", title: "환경" },
  { name: "animals", title: "동물" },
  { name: "food-beverage", title: "음식·음료" },
  { name: "sports", title: "스포츠" },
  { name: "gaming", title: "게임" },
  { name: "emoji", title: "이모지" },
];

/** [전체] 탭의 값 */
const ALL_CATEGORY = "all";

/** 전체 아이콘을 한 번에 더 그리는 개수. 2천 개를 한꺼번에 그리면 화면이 멈추므로 스크롤하는 만큼 나눠 그림 */
const ICON_PAGE_SIZE = 240;

/** 아이콘 크기 단계와 크기(px). `Icon`의 `size`와 같음 */
const ICON_SIZE_LIST = [
  { value: "md", label: "md", px: 16 },
  { value: "lg", label: "lg", px: 20 },
  { value: "xl", label: "xl", px: 24 },
];

/** 자주 쓰는 아이콘. 같은 뜻에는 이 아이콘을 씀 */
const COMMON_ICON_GROUP_LIST: CommonIconGroupType[] = [
  {
    title: "동작",
    iconList: [
      { name: "plus", meaning: "추가" },
      { name: "pencil", meaning: "수정" },
      { name: "trash", meaning: "삭제" },
      { name: "save", meaning: "저장" },
      { name: "search", meaning: "조회·찾기" },
      { name: "funnel", meaning: "필터" },
      { name: "refresh-cw", meaning: "새로고침" },
      { name: "rotate-ccw", meaning: "되돌리기·초기화" },
      { name: "copy", meaning: "복사" },
      { name: "download", meaning: "내려받기" },
      { name: "upload", meaning: "올리기" },
      { name: "paperclip", meaning: "첨부" },
      { name: "printer", meaning: "인쇄" },
      { name: "send", meaning: "보내기" },
      { name: "share-2", meaning: "공유" },
      { name: "link", meaning: "링크" },
      { name: "external-link", meaning: "새 창으로 열기" },
      { name: "eye", meaning: "보기" },
      { name: "eye-off", meaning: "숨기기" },
      { name: "lock", meaning: "잠금" },
      { name: "lock-open", meaning: "잠금 해제" },
      { name: "play", meaning: "실행" },
      { name: "x", meaning: "닫기·지우기" },
      { name: "check", meaning: "확인·선택됨" },
      { name: "star", meaning: "즐겨찾기" },
      { name: "pin", meaning: "고정" },
      { name: "ellipsis", meaning: "더 보기" },
      { name: "ellipsis-vertical", meaning: "더 보기 (세로)" },
      { name: "grip-vertical", meaning: "끌어 옮기기" },
      { name: "arrow-up-down", meaning: "정렬" },
      { name: "sliders-horizontal", meaning: "조건 설정" },
    ],
  },
  {
    title: "화살표·이동",
    iconList: [
      { name: "chevron-left", meaning: "이전" },
      { name: "chevron-right", meaning: "다음·하위로" },
      { name: "chevron-up", meaning: "접기" },
      { name: "chevron-down", meaning: "펼치기" },
      { name: "chevrons-left", meaning: "처음" },
      { name: "chevrons-right", meaning: "마지막" },
      { name: "arrow-left", meaning: "뒤로" },
      { name: "arrow-right", meaning: "바로 가기" },
      { name: "arrow-up", meaning: "위로" },
      { name: "arrow-down", meaning: "아래로" },
      { name: "arrow-big-up-dash", meaning: "맨 위로" },
      { name: "corner-down-left", meaning: "Enter 키" },
    ],
  },
  {
    title: "상태·알림",
    iconList: [
      { name: "circle-check", meaning: "성공" },
      { name: "circle-exclamation-point", meaning: "오류" },
      { name: "triangle-exclamation-point", meaning: "경고" },
      { name: "info", meaning: "안내" },
      { name: "circle-question-mark", meaning: "도움말" },
      { name: "circle-x", meaning: "실패" },
      { name: "ban", meaning: "사용 안 함" },
      { name: "loader-circle", meaning: "불러오는 중" },
      { name: "bell", meaning: "알림" },
      { name: "lightbulb", meaning: "팁" },
      { name: "inbox", meaning: "빈 목록" },
      { name: "map-pin-off", meaning: "없는 화면" },
      { name: "hammer", meaning: "만드는 중" },
    ],
  },
  {
    title: "화면 틀·메뉴",
    iconList: [
      { name: "menu", meaning: "메뉴" },
      { name: "house", meaning: "홈" },
      { name: "layout-dashboard", meaning: "대시보드" },
      { name: "settings", meaning: "설정" },
      { name: "panel-left-close", meaning: "왼쪽 메뉴 접기" },
      { name: "panel-left-open", meaning: "왼쪽 메뉴 펼치기" },
      { name: "maximize-2", meaning: "크게 보기" },
      { name: "minimize-2", meaning: "작게 보기" },
      { name: "layout-list", meaning: "목록형" },
      { name: "layout-grid", meaning: "카드형" },
      { name: "table", meaning: "표" },
      { name: "log-in", meaning: "로그인" },
      { name: "log-out", meaning: "로그아웃" },
    ],
  },
  {
    title: "사용자·권한",
    iconList: [
      { name: "user", meaning: "사용자" },
      { name: "users", meaning: "사용자 여럿·그룹" },
      { name: "user-plus", meaning: "사용자 추가" },
      { name: "user-cog", meaning: "사용자 설정" },
      { name: "shield", meaning: "권한" },
      { name: "shield-check", meaning: "권한 있음" },
      { name: "shield-exclamation-point", meaning: "권한 없음" },
      { name: "key-round", meaning: "비밀번호" },
      { name: "crown", meaning: "관리자" },
      { name: "building-complex", meaning: "회사·조직" },
    ],
  },
  {
    title: "파일·데이터",
    iconList: [
      { name: "file", meaning: "파일" },
      { name: "file-text", meaning: "문서" },
      { name: "file-spreadsheet", meaning: "엑셀" },
      { name: "folder", meaning: "폴더" },
      { name: "folder-open", meaning: "열린 폴더" },
      { name: "image", meaning: "이미지" },
      { name: "database", meaning: "데이터" },
      { name: "clipboard-list", meaning: "목록·기록" },
      { name: "code-xml", meaning: "코드" },
    ],
  },
  {
    title: "날짜·시간",
    iconList: [
      { name: "calendar", meaning: "날짜" },
      { name: "calendar-days", meaning: "달력" },
      { name: "calendar-range", meaning: "기간" },
      { name: "clock", meaning: "시간" },
      { name: "rotate-ccw-clock", meaning: "이력" },
      { name: "timer", meaning: "남은 시간" },
    ],
  },
  {
    title: "연락",
    iconList: [
      { name: "mail", meaning: "메일" },
      { name: "message-square", meaning: "메시지" },
      { name: "phone", meaning: "전화" },
      { name: "smartphone", meaning: "휴대폰" },
    ],
  },
];

/**
 * 분류 탭 목록을 만든다. 한글 이름이 있는 분류를 정한 순서로 앞에 두고, 없는 분류는 영문 제목 그대로 뒤에 붙인다.
 *
 * @param categoryList Lucide 분류 목록
 * @param categoryList[].name 분류 이름
 * @param categoryList[].title 분류의 영문 제목
 * @returns 분류 탭 목록
 * - `name`: 분류 이름
 * - `title`: 탭에 보여줄 이름
 */
function buildCategoryTabList(categoryList: LucideCategoryType[]) {
  const untitledList = categoryList.filter(
    (category) =>
      !CATEGORY_TITLE_LIST.some((titled) => titled.name === category.name),
  );

  return [...CATEGORY_TITLE_LIST, ...untitledList];
}

/**
 * 아이콘 이름으로 아이콘 정보를 찾는다. 예전 이름(별칭)으로도 찾는다.
 *
 * @param iconList 아이콘 목록
 * @param name 아이콘 이름 (예: `trash`, `trash-2`)
 * @returns 아이콘 정보. Lucide에 없는 이름이면 `undefined`
 */
function findIconInfo(iconList: LucideIconInfoType[], name: string) {
  return iconList.find(
    (icon) => icon.name === name || icon.aliasList.includes(name),
  );
}

/**
 * 아이콘이 검색어에 맞는지 판단한다. 이름, 별칭, 태그 중 하나라도 검색어를 포함하면 맞다.
 *
 * @param icon 아이콘 정보
 * @param icon.name 아이콘 이름
 * @param icon.aliasList 별칭 목록
 * @param icon.tagList 태그 목록
 * @param keyword 소문자로 바꾼 검색어. 비었으면 항상 맞음
 * @returns 맞는지 여부
 */
function isMatchedIcon(icon: LucideIconInfoType, keyword: string) {
  const wordList = [icon.name, ...icon.aliasList, ...icon.tagList];

  return wordList.some((word) => word.toLowerCase().includes(keyword));
}

/**
 * 아이콘 이름을 클립보드에 복사한다.
 *
 * @param name 아이콘 이름
 */
async function copyIconName(name: string) {
  await navigator.clipboard.writeText(name);
  toast(`${name} 이름을 복사했습니다.`);
}

/**
 * 아이콘 하나를 칸으로 그린다. 누르면 이름을 복사한다.
 */
function IconTile({ name, icon, meaning, iconSize }: IconTileProps) {
  return (
    <button
      type="button"
      title={`${name} 복사`}
      className="flex min-w-0 flex-col items-center gap-2 rounded-lg border border-border bg-surface px-2 py-3 text-text hover:border-primary hover:text-primary"
      onClick={() => copyIconName(name)}
    >
      {/* Lucide 아이콘과 같은 SVG 틀에 그림 요소만 넣어 그림. Lucide에 없는 이름이면 빈 틀만 둠 */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {icon?.nodeList.map((node, i) =>
          createElement(node.tag, { key: i, ...node.attr }),
        )}
      </svg>

      <span className="w-full truncate text-center text-xs">{name}</span>

      {/* 자주 쓰는 아이콘만 뜻을 보여줌 */}
      {meaning && (
        <span className="w-full truncate text-center text-xs text-text-subtle">
          {meaning}
        </span>
      )}
    </button>
  );
}

/**
 * 아이콘 목록(자주 쓰는 아이콘, 전체 아이콘)을 그린다.
 */
function IconList() {
  const [iconListData, setIconListData] = useState<IconListDataType | null>(
    null,
  );
  const [iconSizeValue, setIconSizeValue] = useState("lg");
  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORY);
  const [visibleCnt, setVisibleCnt] = useState(ICON_PAGE_SIZE);
  const moreRef = useRef<HTMLDivElement>(null);

  // 아이콘 목록 데이터는 커서 화면 파일에 넣지 않고 처음 그릴 때 따로 받음
  useEffect(() => {
    import("@/features/guide/front/component/iconList.json").then((module) =>
      setIconListData(module.default),
    );
  }, []);

  const iconList = iconListData?.iconList ?? [];
  const categoryTabList = buildCategoryTabList(
    iconListData?.categoryList ?? [],
  );
  const lowerKeyword = keyword.trim().toLowerCase();
  const matchedIconList = iconList.filter((icon) =>
    isMatchedIcon(icon, lowerKeyword),
  );
  const shownIconList =
    selectedCategory === ALL_CATEGORY
      ? matchedIconList
      : matchedIconList.filter((icon) =>
          icon.categoryList.includes(selectedCategory),
        );
  const hasMore = visibleCnt < shownIconList.length;
  const iconSize =
    ICON_SIZE_LIST.find((size) => size.value === iconSizeValue)?.px ?? 20;

  // 목록 끝이 화면 가까이 오면 다음 묶음을 그림. 더 그린 뒤에도 끝이 보이면 다시 그리도록 그릴 때마다 새로 지켜봄
  useEffect(() => {
    const more = moreRef.current;

    // 다 그렸으면 지켜볼 것이 없음
    if (!hasMore || !more) return;

    const observer = new IntersectionObserver(
      (entryList) => {
        // 아직 끝이 멀면 기다림
        if (!entryList[0]?.isIntersecting) return;

        setVisibleCnt((cnt) => cnt + ICON_PAGE_SIZE);
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(more);

    return () => observer.disconnect();
  }, [hasMore, visibleCnt]);

  /**
   * 검색어가 바뀌면 처음 묶음부터 다시 그린다.
   *
   * @param value 바뀐 검색어
   */
  function handleChangeKeyword(value: string) {
    setKeyword(value);
    setVisibleCnt(ICON_PAGE_SIZE);
  }

  /**
   * 분류 탭을 바꾸면 처음 묶음부터 다시 그린다.
   *
   * @param value 고른 분류의 이름
   */
  function handleChangeCategory(value: string) {
    setSelectedCategory(value);
    setVisibleCnt(ICON_PAGE_SIZE);
  }

  // 데이터를 받기 전에는 안내만 보여줌
  if (!iconListData) {
    return (
      <p className="py-10 text-center text-sm text-text-muted">
        아이콘 목록을 불러오는 중입니다.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-10">
      {/* 두 목록의 아이콘 크기를 함께 바꿈 */}
      <TabGroup
        variant="seg"
        size="sm"
        value={iconSizeValue}
        onChange={setIconSizeValue}
      >
        {ICON_SIZE_LIST.map((size) => (
          <Tab
            key={size.value}
            value={size.value}
            label={`${size.label} ${size.px}px`}
          />
        ))}
      </TabGroup>

      <div className="flex flex-col gap-5">
        <div>
          <GuideHeading>자주 쓰는 아이콘</GuideHeading>
          <p className="mt-1 text-sm text-text-muted">
            같은 뜻에는 이 아이콘을 씁니다. 여기에 맞는 것이 없을 때만 전체
            아이콘에서 고릅니다.
          </p>
        </div>

        {COMMON_ICON_GROUP_LIST.map((group) => (
          <div key={group.title} className="flex flex-col gap-2">
            <h4 className="text-sm font-bold text-text-muted">{group.title}</h4>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-2">
              {group.iconList.map((icon) => (
                <IconTile
                  key={icon.name}
                  name={icon.name}
                  icon={findIconInfo(iconList, icon.name)}
                  meaning={icon.meaning}
                  iconSize={iconSize}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <div>
          <GuideHeading>전체 아이콘</GuideHeading>
          <p className="mt-1 text-sm text-text-muted">
            Lucide {iconListData.version}의 아이콘{" "}
            {formatNumber(iconList.length)}개입니다. 영문 이름과 태그로
            찾습니다. (예: <code>delete</code>로 찾으면 <code>trash</code>가
            나옴)
          </p>
        </div>

        <Input
          name="keyword"
          type="search"
          icon="search"
          value={keyword}
          onChange={handleChangeKeyword}
          placeholder="이름·태그로 찾기"
          width={320}
        />

        {/* 탭 옆의 개수는 검색 결과 중 그 분류에 속한 개수 */}
        <TabGroup
          variant="chip"
          wrap
          size="sm"
          value={selectedCategory}
          onChange={handleChangeCategory}
        >
          <Tab
            value={ALL_CATEGORY}
            label="전체"
            count={matchedIconList.length}
          />
          {categoryTabList.map((category) => (
            <Tab
              key={category.name}
              value={category.name}
              label={category.title}
              count={
                matchedIconList.filter((icon) =>
                  icon.categoryList.includes(category.name),
                ).length
              }
            />
          ))}
        </TabGroup>

        {/* 찾은 아이콘이 없으면 안내만 보여줌 */}
        {shownIconList.length === 0 ? (
          <p className="py-10 text-center text-sm text-text-muted">
            찾은 아이콘이 없습니다.
          </p>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-2">
            {shownIconList.slice(0, visibleCnt).map((icon) => (
              <IconTile
                key={icon.name}
                name={icon.name}
                icon={icon}
                iconSize={iconSize}
              />
            ))}
          </div>
        )}

        {/* 더 그릴 아이콘이 있을 때만 목록 끝 표시를 둠. 화면에 가까워지면 다음 묶음을 그림 */}
        {hasMore && <div ref={moreRef} className="h-px" />}
      </div>
    </div>
  );
}

/**
 * Icon 가이드 화면을 그린다.
 */
export default function ComponentIcon() {
  return (
    <GuideComponentPage path="components/common/Icon">
      <GuidePropsSection>
        <GuideDescription>
          표에 없는 SVG 속성(
          <code>aria-label</code>, <code>onClick</code> 등)도 그대로 받습니다.
          화면 낭독기가 읽지 않도록 <code>aria-hidden</code>이 붙어 있습니다.
        </GuideDescription>

        <GuidePropsTable component="Icon">
          <GuideProp
            name="name"
            type="string"
            example={["IconBasicExample", "IconFallbackExample"]}
          >
            Lucide 아이콘 이름. 소문자와 하이픈으로 씁니다 (<code>plus</code>,{" "}
            <code>trash</code>). 없거나 Lucide에 없는 이름이면{" "}
            <code>fallback</code>을 그립니다.
          </GuideProp>
          <GuideProp
            name="size"
            type='"xs" | "sm" | "md" | "lg" | "xl"'
            defaultValue='"md"'
            example="IconSizeExample"
          >
            크기 12 · 14 · 16 · 20 · 24px.
          </GuideProp>
          <GuideProp
            name="width"
            type="number | string"
            example="IconWidthExample"
          >
            너비. 숫자는 px. <code>size</code>보다 우선합니다. 아이콘은
            정사각형이라 높이도 이 값을 따릅니다.
          </GuideProp>
          <GuideProp
            name="fallback"
            type="ReactNode"
            defaultValue="null"
            example="IconFallbackExample"
          >
            이름이 없거나 Lucide에 없는 이름일 때 대신 그릴 것. 메뉴처럼
            서버에서 받은 이름을 그릴 때 씁니다.
          </GuideProp>
          <GuideProp
            name="strokeWidth"
            type="number | string"
            defaultValue="2"
            example="IconStrokeExample"
          >
            선 굵기. Lucide의 SVG 속성을 그대로 넘깁니다.
          </GuideProp>
          <GuideProp
            name="className"
            type="string"
            example="IconClassNameExample"
          >
            배치(바깥 여백, 정렬)에만 씁니다. 크기는 <code>size</code>·
            <code>width</code>로 고릅니다.
          </GuideProp>
        </GuidePropsTable>
      </GuidePropsSection>

      <GuideExampleSection>
        <GuideExample file="IconBasicExample" title="기본">
          이름만 넘기면 16px 아이콘이 됩니다. 아이콘 파일은 처음 쓸 때 받아
          오므로 처음 한 번은 잠깐 빈칸으로 보일 수 있습니다.
          <GuideHint>아이콘 이름은 아래 아이콘 목록에서 찾습니다</GuideHint>
        </GuideExample>

        <GuideExample file="IconSizeExample" title="크기">
          Button 안의 아이콘처럼 글자 크기에 맞춰 단계를 고릅니다.
          <GuideHint>size="md"는 기본값이라 생략합니다</GuideHint>
        </GuideExample>

        <GuideExample file="IconWidthExample" title="너비">
          빈 목록 안내처럼 단계보다 큰 아이콘이 필요할 때만 지정합니다. 숫자는
          px이고 문자열은 CSS 값 그대로입니다.
        </GuideExample>

        <GuideExample file="IconColorExample" title="색">
          아이콘은 감싼 요소의 글자색을 따라갑니다. 색 props는 따로 없고, 글자와
          함께 감싼 요소에 색 토큰 클래스(
          <code>text-danger-ink</code>)를 줍니다.
        </GuideExample>

        <GuideExample file="IconStrokeExample" title="선 굵기">
          기본 굵기는 2입니다. 큰 아이콘을 가늘게 보여줄 때처럼 필요할 때만
          바꿉니다.
        </GuideExample>

        <GuideExample file="IconFallbackExample" title="대신 그릴 것">
          이름이 비었거나 잘못되면 <code>fallback</code>을 그립니다. 잘못된
          이름은 개발 중에 브라우저 콘솔에 경고가 남습니다.
          <GuideHint>chart-typo를 chart-bar로 고쳐 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="IconClassNameExample" title="배치">
          <code>className</code>에는 바깥 여백·정렬만 넘깁니다. 크기는{" "}
          <code>size</code>·<code>width</code>로 고릅니다.
          <GuideHint>mt-1을 지우면 아이콘이 첫 줄에서 어긋납니다</GuideHint>
        </GuideExample>
      </GuideExampleSection>

      <GuideSection title="아이콘 목록">
        <GuideDescription>
          아이콘을 누르면 이름이 복사됩니다. 복사한 이름을 <code>name</code>에
          넘깁니다.
        </GuideDescription>

        <IconList />
      </GuideSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood title="Icon에 이름을 넘기기" code='<Icon name="trash" />'>
            아이콘 파일은 처음 쓸 때 받아 와서, 앱을 처음 열 때 받는 파일이
            커지지 않습니다.
          </GuideGood>
          <GuideBad
            title="Lucide 아이콘을 직접 가져오기"
            code={
              'import { Trash2 } from "lucide-react";\n\n<Trash2 size={16} />'
            }
          >
            아이콘마다 가져오는 방법과 크기 단위가 달라집니다. 아이콘은 모두
            Icon으로 그립니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="크기는 props로"
            code='<Icon name="info" size="lg" className="mt-0.5" />'
          >
            <code>className</code>에는 배치(<code>mt-0.5</code>)만 넘깁니다.
          </GuideGood>
          <GuideBad
            title="클래스로 크기 덮어쓰기"
            code='<Icon name="info" className="size-5" />'
          >
            아이콘을 받는 동안의 빈칸은 <code>size</code> 크기로 자리를 잡아,
            아이콘이 뜰 때 크기가 바뀝니다. 단계에 없는 크기는{" "}
            <code>width</code>로 줍니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideComponentPage>
  );
}
