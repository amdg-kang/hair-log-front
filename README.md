# 프론트 개발 가이드

React + Vite + TypeScript 프로젝트입니다.
처음 받았다면 먼저 루트의 [README.md](../README.md)를 읽고 "처음 한 번만"의 순서를 마쳐주세요.

이 문서는 개발자가 처음 읽는 안내입니다. 규칙의 원본은 [CLAUDE.md](CLAUDE.md)이고, 자세한 내용과 이유는 그 파일에 있습니다.

## 기술 구성

- React 19 + Vite 8 + TypeScript 7, Node.js 22.12 이상
- 라우팅: react-router 7
- 전역 상태: Zustand. 서버 상태 라이브러리(TanStack Query 등)는 쓰지 않습니다.
- 스타일: Tailwind CSS 4
- 린트: oxlint, 포맷: Prettier(기본 규칙)

## 명령

`front/` 폴더에서 실행합니다.

| 명령                   | 용도                                                 |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | 로컬 개발 서버 (https://local.hair-log.kr, 포트 443) |
| `npm run build:dev`    | 개발 서버용 빌드 → `dist/dev`                        |
| `npm run build:prod`   | 운영 서버용 빌드 → `dist/prod`                       |
| `npm run lint`         | 린트 검사                                            |
| `npm run format`       | 전체 파일 포맷                                       |
| `npm run format:check` | 포맷 검사                                            |

- 로컬 실행은 루트에서 `.\start-hair-log.ps1`을 쓰는 것이 편합니다.
- 작업을 마치면 `npm run build:prod`, `npm run lint`, `npm run format:check`가 모두 통과해야 합니다.

## 이 파일은 어디에 두나

| 만들려는 것                             | 위치                                                                                           |
| --------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 업무의 화면, 컴포넌트, 팝업, API, 타입  | 업무 폴더 `src/features/<그룹>/<업무>/`                                                        |
| 메뉴에 없는 화면 (홈, 고객 화면, 404)   | `src/features/<이름>/` (`home/Home.tsx`, `customer/CustomerHairLog.tsx`, `error/NotFound.tsx`) |
| 앱에서 뺀 소스                          | `backup/`                                                                                      |
| 업무와 상관없는 공통 화면 부품          | `src/components/common/`                                                                       |
| 폼 입력 (Input, Select, Checkbox 등)    | `src/components/common/form/`                                                                  |
| 날짜 입력 (DatePicker, DateRangePicker) | `src/components/common/calendar/`                                                              |
| 화면 틀, 내비게이션                     | `src/components/layout/`                                                                       |
| API 공통 설정                           | `src/api/` (`axios.ts`)                                                                        |
| 여러 곳이 공유하는 상태 (Zustand store) | 그 상태를 가진 기능의 폴더                                                                     |
| 업무가 아닌 공통 타입                   | `src/types/`                                                                                   |
| 여러 곳에서 쓰는 훅, 함수               | `src/hooks/`, `src/utils/`                                                                     |
| 자동 라우터, 고정 화면의 경로           | `src/router/`                                                                                  |
| 상수                                    | `src/constants/`                                                                               |
| 전역 CSS, 디자인 토큰                   | `src/styles/`                                                                                  |
| 이미지, 폰트                            | `src/assets/`                                                                                  |

판단 기준은 아래와 같습니다. 자세한 규칙은 [CLAUDE.md](CLAUDE.md)의 "폴더 규칙"에 있습니다.

- **업무 하나의 파일은 모두 그 업무 폴더에 둡니다.** 폴더 구조는 URL과 같습니다. (`/system/user/list` → `src/features/system/user/`) 업무 폴더 안에 하위 폴더를 두지 않습니다.

  | 파일                                        | 담는 것                                                  | 업무당 개수   |
  | ------------------------------------------- | -------------------------------------------------------- | ------------- |
  | `UserList.tsx`, `UserDetail.tsx`            | 화면 (URL 하나 = 파일 하나). `export default`            | 화면 수만큼   |
  | `UserSearchForm.tsx`, `UserSelectPopup.tsx` | 이 업무의 컴포넌트, 팝업                                 | 필요한 만큼   |
  | `userApi.ts`                                | API 함수                                                 | 1개           |
  | `userType.ts`                               | API 요청·응답 타입, 화면끼리 공유하는 타입               | 1개           |
  | `userUtil.ts`                               | 이 업무의 계산 함수, 코드별 이름과 선택지                | 필요할 때 1개 |
  | `useUserForm.ts`                            | 이 업무의 여러 화면이 함께 쓰는 훅 (`useConsultForm.ts`) | 필요할 때 1개 |

- **파일명 앞에 업무 이름을 붙입니다.** (`List.tsx` ✕ → `UserList.tsx` ○)
- **다른 업무의 컴포넌트, 팝업, API, 타입은 그대로 가져다 씁니다.** 공통 폴더로 옮기지 않습니다. 다른 업무의 화면은 import하지 않고 URL로 이동합니다.
- **한 곳에서만 쓰는 코드를 미리 공통 폴더에 두지 않습니다.** 두 번째로 쓰는 곳이 생길 때 옮깁니다.
- **공통 컴포넌트는 두 가지입니다.** 태그로 쓰는 컴포넌트(`Button`, `Icon`)는 파일 하나로 둡니다. 함수로 호출하는 컴포넌트(`LayerModal`, `Toast`, `LoadingBar`)는 컴포넌트 이름의 폴더에 컴포넌트와 store를 함께 둡니다.
- **HTML 태그 하나를 감싸는 공통 컴포넌트는 그 태그의 원래 속성을 모두 받습니다.** (`Button`, `Badge`, `Icon`, `Form`, `Input` 계열, `Textarea`) `ComponentProps<"태그">`를 이어받고 나머지 props를 그 태그에 그대로 넘깁니다. 컴포넌트도 쓰는 속성(`className`, `style`, 이벤트, `ref`)은 덮어쓰지 않고 합칩니다.
- **store는 그 상태를 가진 기능의 폴더에 둡니다.** 화면 틀의 store(`layoutStore`, `menuStore`, `menuTabStore`)는 `src/components/layout/`에 있습니다. `store/` 같은 하위 폴더는 두지 않습니다.
- **폴더로 된 공통 컴포넌트는 폴더 이름의 컴포넌트 파일에서만 가져옵니다.** (`form/Form.tsx`, `layerModal/LayerModal.tsx`, `paging/Paging.tsx` 등) 화면이 쓰는 함수와 타입도 이 파일이 다시 내보냅니다. 폴더 안의 다른 파일에서 직접 가져오면 린트 에러가 납니다.
- **묶음 파일(`index.ts`)은 만들지 않습니다.**
- **함께 써야 의미가 있는 컴포넌트는 한 파일에 둡니다.** (`Button`과 `ButtonGroup`) 파일명은 기본이 되는 컴포넌트의 이름입니다.
- **`src/utils/`에는 화면을 만들 때 가져다 쓰는 함수만 둡니다.** 공통 화면(화면 틀, 라우터 등) 안에서만 쓰는 함수는 그것을 쓰는 파일 옆에 둡니다.
- **백엔드가 생기기 전의 임시 데이터는 `src/temp/data/`에 둡니다.** 화면은 이 데이터를 직접 가져오지 않습니다. `xxxApi.ts`가 `toTempResponse()`(`src/temp/tempUtil.ts`)로 감싸 돌려줍니다. 백엔드가 연결되면 지웁니다.
- **앱에서 뺀 소스(프론트 가이드 등)는 `backup/`에 있습니다.** 빌드와 검사에 포함되지 않고, `src/`에서 import하지 않습니다. 공통 컴포넌트 예제는 `backup/src/features/guide/front/component/`에서 볼 수 있습니다.
- **이미 있는 공통 컴포넌트의 사용법(이름, 경로, props, 기본값, 동작)은 바꾸지 않습니다.** 디자인은 `theme.css`의 토큰과 컴포넌트 안쪽 스타일로 맞춥니다.

## 새 화면 추가하기

라우트는 메뉴 데이터로 자동으로 만들어집니다. `App.tsx`나 라우터를 고치지 않습니다.

1. 메뉴 데이터에 메뉴와 화면을 넣습니다. 지금은 백엔드가 없어서 `src/temp/data/menu.ts`에 넣습니다.
   - 화면의 `url`은 `/<그룹>/<업무>/<화면>`입니다. 소문자, 단수형이고 여러 단어는 kebab-case로 잇습니다. (`/system/code-group/list`)
   - 메뉴의 화면 중 메뉴를 눌렀을 때 열 화면 하나에 `primary: "Y"`를 줍니다.
   - 메뉴를 볼 역할(본사 관리자, 원장, 디자이너)의 URL 앞부분이 `src/temp/data/role.ts`에 없으면 넣습니다. 역할이 볼 수 없는 메뉴의 주소는 404가 됩니다. 로그인이 생기기 전까지는 화면 맨 아래의 버튼으로 역할을 바꿔 확인합니다. (기본은 원장)
2. URL에 맞는 위치에 화면 파일을 만듭니다. 파일명은 URL의 끝 두 구간(업무, 화면)을 PascalCase로 붙인 것입니다.

   | URL                         | 파일                                                 |
   | --------------------------- | ---------------------------------------------------- |
   | `/system/user/list`         | `src/features/system/user/UserList.tsx`              |
   | `/system/auth/role/list`    | `src/features/system/auth/role/RoleList.tsx`         |
   | `/system/code-group/detail` | `src/features/system/code-group/CodeGroupDetail.tsx` |

3. 화면은 `export default`로 내보내고, 전체를 `Page`로 감쌉니다. 제목과 설명은 메뉴 데이터에서 그리므로(설명은 제목 옆 도움말 아이콘의 툴팁) 제목 오른쪽 버튼만 `buttons`로 넘깁니다. 영역 사이 간격은 `Page`가 정합니다. 화면 종류별 구성은 프론트 가이드의 화면 템플릿(목록 화면, 입력 화면)을 복사해 시작합니다.

```tsx
/**
 * 사용자 목록 화면(`/system/user/list`)을 정의한다.
 */
import { Grid } from "@/components/common/Grid";
import { Page } from "@/components/layout/Page";

/**
 * 사용자 목록 화면을 그린다.
 */
export default function UserList() {
  /**
   * 등록을 누르면 등록 화면으로 간다.
   */
  function handleAdd() {
    // …
  }

  return (
    <Page
      buttons={[
        { id: "add", label: "등록", action: "add", onClick: handleAdd },
      ]}
    >
      <Grid title="사용자 목록">…</Grid>
    </Page>
  );
}
```

- 메뉴 데이터에는 있는데 화면 파일이 없으면 "화면 파일 없음" 화면이 뜹니다. 로컬·개발에서는 찾은 파일 경로를 보여주므로 파일 위치를 확인할 수 있습니다.
- 같은 패턴의 기존 화면이 있으면 그 구조를 그대로 옮기고 대상만 바꿉니다. (아래 "일관성")

## 화면 이동

- 같은 메뉴든 다른 메뉴든 `navigate(url, { state })`로 이동합니다. 화면 틀이 URL로 메뉴를 찾아 탭을 정합니다.
- 번호 같은 값은 URL에 넣지 않고 `state`로 넘깁니다. (`/system/user/detail/15` ✕, `?userNo=15` ✕) 받는 화면은 `useLocation().state`로 꺼냅니다.
- 받는 값의 타입은 업무 타입 파일에 `화면 이름 + StateType`으로 둡니다. (`UserDetailStateType`)
- `state`에는 번호·문자열 같은 단순 값만 넣습니다. 탭과 함께 sessionStorage에 저장되므로 함수, `Date` 객체 등은 새로고침 뒤 되살아나지 않습니다.
- 코드에 메뉴 id를 적지 않습니다. id는 DB가 만드는 값이라 환경마다 다릅니다.

```tsx
const state: UserDetailStateType = { userNo };

// 번호는 URL에 넣지 않고 state로 넘김
navigate("/system/user/detail", { state });
```

## 알림창, 확인창, 팝업, 토스트, 로딩

화면에서는 함수로 불러 띄웁니다. 함수는 각 컴포넌트 파일에서 가져옵니다. store에서 직접 가져오면 린트 에러가 납니다.

| 함수             | 용도                    | 가져오는 곳                                 |
| ---------------- | ----------------------- | ------------------------------------------- |
| `alertLayer()`   | 알림창                  | `@/components/common/layerModal/LayerModal` |
| `confirmLayer()` | 확인창                  | `@/components/common/layerModal/LayerModal` |
| `popupLayer()`   | 업무 팝업               | `@/components/common/layerModal/LayerModal` |
| `toast()`        | 잠깐 떴다 사라지는 알림 | `@/components/common/toast/Toast`           |
| `loadingbar()`   | 화면을 잠그는 로딩 표시 | `@/components/common/loadingBar/LoadingBar` |

```tsx
import { confirmLayer } from "@/components/common/layerModal/LayerModal";

const isConfirmed = await confirmLayer("하위 메뉴도 함께 삭제됩니다.", {
  title: "메뉴를 삭제할까요?",
  type: "D",
  confirmText: "삭제",
});
if (!isConfirmed) return;
```

옵션은 각 함수의 주석에 있습니다. 편집기에서 함수에 마우스를 올리면 보입니다.

## 폼 입력

폼 입력(`Input`, `InputNumber`, `InputPhone`, `InputPassword`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch`, `DatePicker`, `DateRangePicker`)과 `Form`, `FormRow`, `Field`는 모두 `@/components/common/form/Form`에서 가져옵니다. 다른 파일에서 직접 가져오면 린트 에러가 납니다. 예시는 앱의 프론트 가이드 > 공통 컴포넌트 > 폼 입력 화면에 있습니다.

- 입력에 `name`(컬럼명, 필수)과 `value`를 넘기고 `Form`으로 감쌉니다. 값이 바뀌면 `Form`의 `onChange`가 `name`과 바뀐 값을 받습니다. 그 칸만 다르게 처리할 때만 입력에 `onChange`를 직접 줍니다.
- 업무 타입의 칸은 모두 `?`로 선언하고, 폼의 처음 값은 기본값이 있는 칸만 적습니다. 폼 입력은 값 없음(`undefined`, `null`)을 빈 값으로 받습니다.
- 입력은 줄(`FormRow`)에 놓습니다. 칸 수는 `Form`의 `cols`(PC 1~5, 기본 3)와 `colsMO`(모바일 1~2, 기본 1)로 정하고, 한 줄만 다르게 나눌 때 그 줄에 줍니다. 입력마다 1칸이고 기간(`DateRangePicker`)은 2칸입니다. 넓게 둘 입력에는 `full`을 줍니다. 날짜 입력은 `full`이 없으면 칸을 채우지 않고 날짜 길이에 맞춘 너비입니다. 입력이 모바일 칸 수보다 많으면 넘치는 입력은 다음 줄로 내려갑니다.
- 검사는 저장 버튼을 누를 때 합니다. 값이 바뀔 때(`onChange`)는 하지 않습니다. 검사할 것은 입력의 props(`required`, `min`, `max`, `type`)로 주고, `Form`에 `ref`를 넘겨 `validateForm(formRef)`로 검사합니다. 결과(필드 이름 → 오류 문구)를 각 입력의 `error`에 넘기면 넣은 그대로 보이고, 오류가 새로 생긴 첫 칸으로 포커스가 갑니다. 고친 칸의 오류는 `handleChangeForm`이 지웁니다.
- 형식이나 칸끼리 비교 같은 이 화면만의 검사는 `validateXxxForm()`을 만들어 `validateForm(formRef)`의 결과에 더합니다. 빈 값과 길이를 화면에서 다시 검사하지 않습니다.
- 글자 입력(`Input`, `InputPassword`, `Textarea`)의 `min`·`max`는 byte입니다. `max`에 DB 컬럼 크기를 그대로 적으면 3으로 나눈 글자 수로 검사합니다. (`max={30}` → 10자 이하) `Textarea`는 `max`가 있으면 글자 수를 보여줍니다. `minLength`·`maxLength`는 받지 않습니다.
- 이름이 바뀌는 문구의 조사는 `@/utils/stringUtil`의 `getJosa`로 고릅니다. 조사는 짝 중 어느 쪽을 넘겨도 말에 맞는 쪽이 나옵니다. (`getJosa("연락처", "을")` → `를`)

```tsx
import {
  Form,
  FormRow,
  Input,
  validateForm,
} from "@/components/common/form/Form";
import type {
  FormErrorType,
  FormHandleType,
} from "@/components/common/form/Form";

const formRef = useRef<FormHandleType>(null);
const [form, setForm] = useState<UserType>({ useYn: "Y" });
const [formError, setFormError] = useState<FormErrorType>({});

function handleChangeForm(name: string, value: unknown) {
  setForm({ ...form, [name]: value });
  setFormError({ ...formError, [name]: "" });
}

function handleSave() {
  const error = validateForm(formRef);
  setFormError(error);
  if (Object.values(error).some(Boolean)) return;
  // 저장
}

<Form ref={formRef} cols={2} onChange={handleChangeForm}>
  <FormRow>
    <Input
      name="userNm"
      label="이름"
      required
      max={30}
      value={form.userNm}
      error={formError.userNm}
    />
    <Input
      name="email"
      label="이메일"
      type="email"
      value={form.email}
      error={formError.email}
    />
  </FormRow>
</Form>;
```

## 조회 조건

목록의 조회 조건은 `SearchPanel`로 그립니다. 예시는 `backup/src/features/guide/front/component/example/search-panel/`에 있습니다.

- 기본 조건은 `SearchBasic`, 상세 조건은 `SearchDetail`에 둡니다. 줄은 조건이 하나여도 `SearchRow`로 나눕니다. 조건마다 1칸(기간은 2칸)이며, 넓게 둘 조건에 `full`을 주면 뒤 조건의 칸을 남기고 남은 칸을 채웁니다. 칸 수는 폼처럼 `SearchPanel`의 `cols`(PC 1~5, 기본 4)와 `colsMO`(모바일 1~2, 기본 1)로 정하고, 한 줄만 다르게 나눌 때 그 줄(`SearchRow`)에 줍니다.
- PC는 기본 조건 첫 줄의 마지막 칸에 상세 조건·초기화·조회 버튼이 놓이므로, 첫 줄에는 조건을 3개(칸 수 − 1)까지 둡니다.
- 조건마다 라벨을 답니다. 라벨이 없으면 조회 버튼과 입력칸의 높이가 어긋납니다. 입력 여러 개가 조건 하나이면 `Field`로 묶어 라벨 하나를 답니다.
- 초기화(`onReset`)는 값만 처음 값으로 되돌리고 조회하지 않습니다.
- 검사는 폼 입력과 같습니다. `SearchPanel`에 `ref`를 넘기고 조회할 때 `validateForm(searchRef)`로 검사합니다.

```tsx
import {
  SearchBasic,
  SearchDetail,
  SearchPanel,
  SearchRow,
} from "@/components/common/SearchPanel";

<SearchPanel
  onChange={handleChangeFilter}
  onSearch={handleSearch}
  onReset={handleReset}
>
  <SearchBasic>
    <SearchRow>
      <DateRangePicker name="regDt" label="가입일" value={filter.regDt} full />
      <Select
        name="statusCd"
        label="상태"
        options={STATUS_OPTION_LIST}
        value={filter.statusCd}
      />
    </SearchRow>
  </SearchBasic>
  <SearchDetail>
    <SearchRow>
      <Input name="deptNm" label="부서" value={filter.deptNm} />
    </SearchRow>
  </SearchDetail>
</SearchPanel>;
```

## 이름 짓기

같은 대상은 어디서나 같은 이름으로 부릅니다. 표에 없는 이름이 필요하면 임의로 짓지 않고 [CLAUDE.md](CLAUDE.md)의 "네이밍 규칙" 표에 먼저 추가합니다.

### 파일명

파일명만 보고 종류를 알 수 있게 접미어를 붙입니다. 컴포넌트 파일(`.tsx`)은 PascalCase, 그 밖의 파일(`.ts`)은 camelCase입니다.

| 종류                | 규칙           | 설명                                          | 예                                                      |
| ------------------- | -------------- | --------------------------------------------- | ------------------------------------------------------- |
| 화면                | 없음           | 업무 이름 + 화면 이름                         | `UserList.tsx`, `UserDetail.tsx`, `UserEdit.tsx`        |
| 버튼                | 없음           |                                               | `Button.tsx`                                            |
| 입력 요소           | 없음           |                                               | `Input.tsx`, `Select.tsx`, `Checkbox.tsx`, `Switch.tsx` |
| 창                  | 없음           |                                               | `Confirm.tsx`, `Alert.tsx`                              |
| 화면 틀, 내비게이션 | 없음           | 부품 이름 그대로. `components/layout/`의 파일 | `Layout.tsx`, `Header.tsx`, `Menu.tsx`, `Page.tsx`      |
| 그 밖의 공통 UI     | 그 부품의 종류 |                                               | `SplitView.tsx`, `SaveBar.tsx`, `StatusBadge.tsx`       |
| 유틸                | 접미어 `Util`  |                                               | `menuUtil.ts`, `dateUtil.ts`                            |
| API                 | 접미어 `Api`   |                                               | `userApi.ts`, `menuApi.ts`                              |
| 타입                | 접미어 `Type`  |                                               | `userType.ts`, `pagingType.ts`                          |
| 팝업                | 접미어 `Popup` |                                               | `UserSelectPopup.tsx`                                   |
| 스토어              | 접미어 `Store` |                                               | `layoutStore.ts`, `menuTabStore.ts`                     |
| 훅                  | 접두어 `use`   |                                               | `useCurrentMenu.ts`                                     |

- 파일명의 대상은 단수형으로 씁니다. (`userApi.ts`) URL도 단수형입니다.
- 상수 파일에는 접미어를 붙이지 않습니다. (`routes.ts`, `env.ts`)
- 일반 폴더는 소문자 kebab-case, 컴포넌트 폴더는 컴포넌트와 같은 이름입니다.
- PC 전용, 모바일 전용으로 나눈 컴포넌트는 이름 끝에 `PC` / `MO`를 붙입니다. (`LeftPC.tsx`, `LeftMO.tsx`) 반응형으로 한 파일이면 붙이지 않습니다. (`Menu.tsx`) 먼저 `lg:` 클래스로 한 파일에 만들고, 구조가 달라 한 파일로 만들기 어려울 때만 나눕니다.
- 아이콘만 있는 버튼은 따로 만들지 않고 `Button`의 옵션으로 넣습니다.

### 함수명

동사 + 역할로 짓습니다. 예를 들어 메뉴 저장은 `saveMenu`입니다.

| 구분      | 동사       | 설명                                                                    | 예                                |
| --------- | ---------- | ----------------------------------------------------------------------- | --------------------------------- |
| 가져오기  | `get`      | 값을 구해 돌려줌. `fetch`는 쓰지 않음                                   | `getUserList`, `getTotalPage`     |
| 불러오기  | `load`     | 데이터·화면을 불러와 쓸 수 있게 함. 돌려받은 값을 바로 쓰면 `get`       | `loadMenuList`                    |
| 조회      | `search`   | 조회 조건으로 목록을 다시 받음. 조회 버튼의 처리 함수와 props에 씀      | `handleSearch`, `onSearch`        |
| 요청      | `request`  |                                                                         | `request`, `requestGet`           |
| 보내기    | `send`     |                                                                         | `sendRequest`                     |
| 추가      | `add`      | `create`, `insert`, `regist`, `register`는 쓰지 않음                    | `addUser`, `addCodeRow`, `addTab` |
| 수정      | `update`   |                                                                         | `updateMenu`                      |
| 삭제      | `delete`   | `remove`는 쓰지 않음                                                    | `deleteCode`, `deleteLayer`       |
| 취소      | `cancel`   | 기록은 남기고 상태만 취소로 바꿈. 지우면 `delete`                       | `cancelReservation`               |
| 완료      | `complete` | 진행 중인 일을 끝냄                                                     | `completeTimer`                   |
| 저장      | `save`     | 추가·수정·삭제를 구분하지 않고 저장                                     | `saveMenu`, `savePermissionList`  |
| 찾기      | `find`     | 목록에서 하나를 찾음                                                    | `findMenuByPath`                  |
| 걸러내기  | `filter`   |                                                                         | `filterVisibleMenuList`           |
| 정렬      | `sort`     |                                                                         | `sortRowByKeyList`                |
| 만들기    | `build`    | 새 구조(트리 등)를 만듦                                                 | `buildMenuTree`                   |
| 그리기    | `render`   |                                                                         | `renderTable`                     |
| 포맷      | `format`   | 같은 값의 모양을 바꿈 (`yyyyMMdd` → `yyyy.MM.dd`, `12345` → `12,345`)   | `formatDate`, `formatNumberText`  |
| 변환      | `to`       | 데이터의 타입이나 구조를 바꿈 (JSON 문자열 → 객체, `Date` → `yyyyMMdd`) | `toDate`, `toMenuOption`          |
| 검증      | `validate` | 오류 정보를 돌려줌                                                      | `validateCodeForm`                |
| 여부      | `is`       | `boolean`을 돌려줌                                                      | `isLeafMenu`                      |
| 포함 여부 | `has`      | `boolean`을 돌려줌                                                      | `hasChildren`                     |
| 가능 여부 | `can`      | `boolean`을 돌려줌                                                      | `canEdit`                         |
| 열기      | `open`     | 팝업 같은 창을 엶                                                       | `openCalendar`, `openErrorAlert`  |
| 닫기      | `close`    | 팝업 같은 창을 닫음                                                     | `closeMenuTab`                    |
| 전환      | `toggle`   | 두 상태를 오감 (열기 ↔ 닫기 등)                                         | `toggleGroup`                     |
| 보이기    | `show`     | 숨겨 둔 것을 보이게 함. 팝업은 `open`                                   | `showHelp`                        |
| 숨기기    | `hide`     |                                                                         | `hideHelp`                        |
| 이동      | `move`     |                                                                         | `moveToTab`, `movePage`           |
| 선택      | `select`   |                                                                         | `selectRole`                      |
| 초기화    | `reset`    |                                                                         | `resetFilter`                     |
| 복원      | `restore`  |                                                                         | `restoreFocus`                    |
| 재시작    | `restart`  |                                                                         | `restartTargetScrollTimer`        |
| 재시도    | `retry`    | 실패한 일을 다시 함                                                     | `retryFranchiseSync`              |
| 연결      | `connect`  |                                                                         | `connectFranchiseStore`           |
| 중지      | `stop`     | 반복 실행을 멈춤                                                        | `stopTimerList`                   |
| 다운로드  | `download` |                                                                         | `downloadUserExcel`               |
| 업로드    | `upload`   |                                                                         | `uploadUserExcel`                 |
| 스크롤    | `scroll`   |                                                                         | `scrollToTarget`                  |
| 복사      | `copy`     |                                                                         | `copyCode`                        |
| 실행      | `run`      |                                                                         | `runExample`                      |
| 대기      | `wait`     |                                                                         | `waitSample`                      |
| 경고      | `warn`     |                                                                         | `warnMissingScreenFile`           |
| 값 세팅   | `set`      |                                                                         | `setIsOpen`                       |

- 이벤트 props는 `on` + 이벤트 + 대상입니다. (`onClickMenu`, `onChangePage`) 컴포넌트에 그 이벤트가 하나뿐이면 대상 없이 씁니다. (`TabGroup`의 `onChange`)
- 이벤트 처리 함수는 `handle` 뒤에 위 표의 동사가 오면 `handle` + 업무(`handleSave`), 아니면 `handle` + 이벤트 + 대상(`handleClickTab`)입니다. 대상이 없으면 `handle` + 이벤트(`handleChange`)입니다.
- `do`, `process`, `proc`, `manage`, `exec`는 쓰지 않습니다.
- 예외: 공통 알림 함수는 `alertLayer()`, `confirmLayer()`, `popupLayer()`, `toast()`, `loadingbar()`로 씁니다.
- 예외: 동작을 막는 함수는 `prevent`로 씁니다. (`preventClose`)

### 변수명

**테이블 컬럼에 해당하는 값은 컬럼명을 camelCase로 바꿔 그대로 씁니다.** (`reg_dtm` → `regDtm`) 타입 필드, 폼 필드, 조회조건, API 요청·응답에 같은 이름을 쓰고, 프론트에서 다른 이름이나 형태로 바꾸지 않습니다. 예를 들어 `useYn`을 `isUsed`로 바꾸지 않습니다.

줄임말을 써도 되지만, 같은 단어는 항상 같은 줄임말로 씁니다. 표에 없는 줄임말을 쓰게 되면 표에 추가합니다.

| 뜻          | 줄임말        | 예                             |
| ----------- | ------------- | ------------------------------ |
| 번호        | `no`          | `userNo`                       |
| 이름        | `nm`          | `menuNm`                       |
| 코드        | `cd`          | `statusCd`                     |
| 날짜        | `dt`          | `startDt`, `endDt`             |
| 일시        | `dtm`         | `regDtm`, `modDtm`, `loginDtm` |
| 여부        | `yn`          | `useYn`                        |
| 개수        | `cnt`         | `userCnt`, `totalCnt`          |
| 순서        | `seq`         | `sortSeq`                      |
| 시각        | `tm`          | `startTm`                      |
| 초          | `sec`         | `remainSec`                    |
| 분          | `min`         | `takeMin`                      |
| 금액        | `amt`         | `monthSalesAmt`                |
| 등록 / 수정 | `reg` / `mod` | `regDtm`, `modDtm`             |
| PC / 모바일 | `PC` / `MO`   | `LeftPC`, `LeftMO`             |

예외로 `today`, `birthday`는 그대로 씁니다. 공통 응답의 페이징 전체 건수는 백엔드와 정한 이름인 `total`로 씁니다.

컬럼에 없는 값(화면 상태, 계산 결과)은 아래를 따릅니다.

| 대상                | 규칙                                                                                           | 설명                                                | 예                               |
| ------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------- | -------------------------------- |
| 배열                | 대상 + `List`                                                                                  |                                                     | `userList`                       |
| 단건                | 대상 이름 그대로                                                                               |                                                     | `user`                           |
| 선택된 것 / 현재 것 | `selected` / `current` + 대상                                                                  |                                                     | `selectedRoleId`, `currentMenu`  |
| 불리언              | `is` / `has` / `can` / `should`                                                                | 긍정형                                              | `isOpen`, `isDirty`              |
| 불리언 props·옵션   | 접두어 없음                                                                                    | 상태 단어 그대로, 긍정형. HTML 속성(`disabled`)처럼 | `loading`, `full`, `draggable`   |
| state               | `[값, set값]` 한 쌍                                                                            |                                                     | `[isOpen, setIsOpen]`            |
| 조회조건            | 객체는 `filter`, 검색어는 `keyword`, 검색어 종류는 `keywordType`, 페이지는 `pageNo`·`pageSize` |                                                     |                                  |
| 폼 / 원본           | 입력 중인 값은 `form`, 처음 값은 `initial` + 대상                                              |                                                     | `initialPermissionList`          |
| 콜백 인자           | 대상의 단수형                                                                                  | 반복문의 `i`는 허용                                 | `userList.map((user) => ...)`    |
| 이벤트 객체         | `event`                                                                                        |                                                     |                                  |
| API 응답의 데이터   | `data` 대신 이름을 붙여서 받음                                                                 |                                                     | `const { data: userList } = ...` |

### 타입명

타입 이름은 PascalCase이고, 아래 접미어 중 하나로 끝납니다. `I`·`T` 접두사를 붙이지 않습니다.

| 접미어    | 붙이는 곳         | 설명                                            | 예                                         |
| --------- | ----------------- | ----------------------------------------------- | ------------------------------------------ |
| `Props`   | 컴포넌트의 props  |                                                 | `ButtonProps`, `PopupLayerProps`           |
| `Options` | 함수의 옵션 인자  |                                                 | `AlertLayerOptions`, `ApiOptions`          |
| `State`   | store의 상태      |                                                 | `LayerModalState`, `LoadingBarState`       |
| `Type`    | 그 밖의 모든 타입 | props·옵션 인자·store 상태가 아니면 모두 `Type` | `UserType`, `PagingType`, `ButtonSizeType` |

- 속성 값의 타입은 대상 + 속성 이름 + `Type`입니다. (`size` → `ButtonSizeType`)

### 그 밖의 이름

| 대상        | 규칙                                               | 설명                                            | 예                                  |
| ----------- | -------------------------------------------------- | ----------------------------------------------- | ----------------------------------- |
| 컴포넌트    | PascalCase                                         |                                                 | `Button`, `UserList`                |
| 상수        | UPPER_SNAKE_CASE                                   |                                                 | `MAX_MENU_DEPTH`                    |
| store 훅    | `useXxxStore`                                      |                                                 | `useLayoutStore`                    |
| export      | 화면은 `export default`, 나머지는 이름 붙여 export | 컴포넌트도 이름 붙여 export. 린트가 검사        | `export function Button`            |
| 디자인 토큰 | 종류를 접두사로                                    | `--color-`, `--radius-`, `--shadow-`, `--size-` | `--color-primary`, `--size-sidebar` |
| URL         | 소문자, 단수형, 여러 단어는 kebab-case             |                                                 | `/system/code-group/list`           |

## 코드 규칙

- **import 경로:** `../../components/...` 대신 `@/components/...`를 씁니다. `@/`는 `src/`입니다.
- **코드 스타일:** VS Code에서 저장하면 Prettier가 자동으로 맞춥니다. 큰따옴표와 세미콜론을 씁니다.
- **함수 형태:** 이름이 있는 함수는 `function`으로 선언합니다. 컴포넌트, 최상위 함수, 컴포넌트 안의 핸들러가 모두 해당합니다. 화살표 함수는 `map`, `filter`처럼 다른 함수에 바로 넘기는 콜백에만 씁니다.
- **고정 화면의 경로:** 홈 같은 고정 화면의 경로는 문자열로 쓰지 않고 `src/router/routes.ts`의 `ROUTES`를 씁니다. 업무 화면의 경로는 메뉴 데이터에 있으므로 `ROUTES`에 넣지 않습니다.
- **환경 분기:** `src/constants/env.ts`의 `IS_LOCAL`, `IS_DEV`, `IS_PROD`를 씁니다.
- **코드 수준:** 5년차 프론트 개발자가 설명 없이 읽고 고칠 수 있게 씁니다. 짧은 코드보다 읽히는 코드를 고르고, 중첩 삼항·복잡한 제네릭·과한 추상화는 쓰지 않습니다. 조건이 길면 변수로 빼서 이름을 붙입니다.

import 경로, 함수 형태, 중첩 삼항, `export default`, axios·`fetch` 직접 사용은 린트(`npm run lint`)가 에러로 알려줍니다.

### 스타일

- Tailwind 클래스로 씁니다. CSS 모듈(`*.module.css`)은 쓰지 않습니다.
- 색은 `src/styles/theme.css`의 토큰으로 씁니다. (`bg-primary`) `bg-[#2563eb]`처럼 값을 직접 쓰지 않고, 필요한 색이 없으면 토큰을 추가합니다.
- 공통 컴포넌트의 기본 색과 선택된 상태의 색은 기본 강조색(`primary`, 버건디)입니다. 회색이나 다른 색은 뜻이 있을 때(위험, 성공, 누를 수 없음 등)만 씁니다.
- 간격, 둥근 모서리, 글자 크기는 Tailwind 기본값을 씁니다. (`p-4` = 16px)
- 공통 컴포넌트에 넘기는 `className`은 배치(바깥 여백, 너비, 정렬)에만 씁니다. 크기와 색은 props(`variant`, `size`)로 고릅니다.
- 공통 컴포넌트의 크기는 `size`(`xs` / `sm` / `md` / `lg` / `xl`)로 고르고, 단계에 없는 크기만 `width`로 지정합니다.
- 조건에 따라 클래스를 붙일 때는 템플릿 문자열을 씁니다.
- 아이콘은 `<Icon name="trash" />`처럼 `Icon` 컴포넌트로 그립니다.
- 조회, 추가, 수정, 삭제, 저장 같은 작업 버튼은 `<Button action="add">`처럼 `action`을 주고 아이콘과 `variant`를 따로 넘기지 않습니다. 작업마다 기본 아이콘, 색, 모양이 정해집니다.
- 제목(`h1`~`h6`)은 기본 크기와 굵기가 없습니다. 클래스를 붙여야 합니다.
- CSS 파일은 Tailwind로 표현하기 어려운 경우(복잡한 애니메이션, 외부 라이브러리 스타일 덮어쓰기)에만 `src/styles/`에 만듭니다. 전역 규칙은 `@layer base` 안에 씁니다.
- 설정 파일(`tailwind.config.js`)은 없습니다. `src/styles/global.css`에서 불러옵니다.

### 주석

- **형식:** JSDoc(`/** ... */`)으로 한국어로 씁니다. export하는 것과 함수에 달고, 함수에는 `@param`, `@returns`를 씁니다. 타입은 JSDoc에 다시 쓰지 않습니다.
- **파일 주석:** 모든 파일의 맨 위(import보다 위)에 이 파일이 무엇인지 씁니다.
- **문장 끝:** 파일 주석과 함수 주석은 문장(`~한다`)으로, 그 밖의 주석은 명사형(`~함`, `~음`, `~ 여부`)으로 끝냅니다.
- **객체·배열:** 파라미터나 반환값이 객체·배열이면 항목마다 주석을 답니다. 파라미터는 `@param options.id`, `@param menuList[].path` 형식으로, 반환값은 `@returns` 아래에 ``- `menuId`: 메뉴 id`` 형식으로 씁니다.
- **배치:** 주석은 대상 바로 윗줄에 달고, 주석이 달린 항목(필드, 상수, 객체 속성, JSX 요소) 사이에는 빈 줄을 하나 둡니다. 같은 줄 끝 주석은 쓰지 않습니다.
- **코드 중간:** 조건문(`if`, 삼항, `&&` 렌더링, `switch`)에는 왜 갈라지는지 `//` 주석을 꼭 답니다.

```ts
/**
 * 메뉴 목록에서 원하는 메뉴를 찾는 함수를 제공한다.
 */
import { ROUTES } from "@/router/routes";

/** 메뉴 트리의 최대 깊이 */
const MAX_MENU_DEPTH = 2;

/**
 * 메뉴 경로로 메뉴를 찾는다.
 *
 * @param menuList 전체 메뉴 목록
 * @param menuList[].menuId 메뉴 id
 * @param menuList[].menuNm 메뉴 이름
 * @param menuList[].path 메뉴 경로
 * @param path 찾을 경로 (예: `/system/user/list`)
 * @returns 찾은 메뉴. 없으면 `undefined`
 * - `menuId`: 메뉴 id
 * - `menuNm`: 메뉴 이름
 * - `path`: 메뉴 경로
 */
export function findMenuByPath(menuList: MenuType[], path: string) {
  // 홈은 메뉴 목록에 없으므로 찾지 않음
  if (path === ROUTES.HOME) return undefined;

  return menuList.find((menu) => menu.path === path);
}
```

## 일관성

이 프로젝트에서 가장 중요한 기준입니다. 나중에 다른 사람이 소스를 읽으며 유지보수하기 때문에, 화면 하나를 읽으면 나머지를 예측할 수 있어야 합니다.

- **같은 패턴의 화면은 같은 구조로 만듭니다.** 목록, 상세, 등록·수정 같은 패턴마다 파일 구성, 화면 구성, 코드 순서, 이름, 조회·저장·에러 처리 방식이 같아야 합니다. 대상 이름만 다릅니다. (`getUserList` ↔ `getRoleList`)
- **새로 만들기 전에 같은 종류의 기존 소스를 먼저 봅니다.** 그 구조를 그대로 옮기고 대상만 바꿉니다. 더 나은 방법이 떠올라도 내 파일에만 다르게 쓰지 않습니다.
- **방식을 바꾸려면 전부 함께 바꿉니다.** 옛 방식과 새 방식이 섞여 있으면 안 됩니다. 바꾸기 전에 먼저 상의합니다.
- **같은 대상은 어디서나 같은 이름으로 부릅니다.** 화면, 함수, 변수, 타입, API, URL에서 단어가 달라지지 않게 합니다.
- **반복되는 코드는 공통 컴포넌트나 훅으로 뺍니다.** 화면마다 조금씩 다르게 복사해 두지 않습니다.

## 상태 관리

- 화면에서만 쓰는 값(그 화면이 조회한 서버 데이터 포함)은 `useState`를 씁니다. 여러 화면이 공유해야 할 때만 Zustand store를 만듭니다.
- 화면은 `useEffect`에서 `xxxApi.ts`의 함수를 불러 `useState`에 담습니다. 백엔드가 생기기 전까지의 임시 결정입니다.
- 서버 상태 라이브러리(TanStack Query 등)는 쓰지 않습니다. 캐시가 없으므로 화면은 필요할 때마다 서버에서 새로 받습니다.
- 앱을 쓰는 동안 거의 바뀌지 않는 서버 데이터(지금은 메뉴)와, 화면을 옮겨도 시간이 가야 하는 시술 타이머(`timerStore`)만 store에 받아 둡니다. 그 밖의 서버 데이터를 store에 넣으려면 먼저 상의합니다.

## API 호출

- 호출 흐름은 화면 → `xxxApi.ts`(예: `userApi.ts`) → `axios`입니다. 화면에서 `axios`를 직접 부르지 않습니다.
- `axios`는 `src/api/axios.ts`의 것을 씁니다. axios 라이브러리나 `fetch`를 직접 쓰지 않습니다.
- 호출은 `axios.get`, `axios.post`, `axios.put`, `axios.delete`이고 인자는 모두 `(url, data, options)`입니다. 결과는 `await`로 받고, 반환값은 응답 전체(`resCd`, `resMsg`, `success`, `data`, `paging`)입니다.
- 요청하는 동안 로딩 표시가 뜨고, 실패하면 공통 알림을 띄운 뒤 이후 처리를 멈춥니다. 그래서 화면에서 `try/catch`로 감싸지 않습니다.
- 주소의 `/api`는 공통이 붙이므로 빼고 씁니다. (`/system/user/list`)
- 목록 조회는 `post`로 하고 페이징은 `options.paging`으로 넘깁니다.

```ts
// userApi.ts
export function getUserList(filter: UserFilterType, paging: PagingType) {
  return axios.post<UserType[]>("/system/user/list", filter, { paging });
}

// 화면
const res = await getUserList(filter, paging);
setUserList(res.data);
setPaging(res.paging); // 받은 paging을 그대로 Grid에 넘기고, 페이지를 바꾸면 바뀐 값을 그대로 다시 넘김
```

옵션(`loading`, `error`, `paging` 등)과 실패를 직접 처리하는 방법은 [CLAUDE.md](CLAUDE.md)의 "API 호출"에 있습니다.

## 환경 파일

| 파일             | 환경 | 실행                 |
| ---------------- | ---- | -------------------- |
| `.env.localhost` | 로컬 | `npm run dev`        |
| `.env.dev`       | 개발 | `npm run build:dev`  |
| `.env.prod`      | 운영 | `npm run build:prod` |

- 브라우저 코드에서 쓸 값은 이름을 `VITE_`로 시작합니다. 코드에서는 `import.meta.env.VITE_API_URL`처럼 읽습니다.
- 값을 추가하면 **세 파일 모두**와 `src/vite-env.d.ts`에 추가합니다.
- **`.env.local`은 로컬 환경 파일이 아닙니다.** 모든 환경에 덧씌워지는 개인 설정용 파일이고 커밋되지 않습니다. 내 PC에서만 백엔드 포트를 바꾸는 식으로만 씁니다.
- 환경 파일은 커밋됩니다. 비밀번호나 키를 넣지 않습니다.

## 로컬 개발 서버

- 주소는 https://local.hair-log.kr 이고 포트는 443입니다.
- `/api`로 시작하는 요청은 로컬 백엔드로 전달됩니다. 대상 주소는 `.env.localhost`의 `API_PROXY_TARGET`입니다.
- 인증서는 `certs/`에 있고 PC마다 따로 만듭니다. 만드는 방법은 루트 [README.md](../README.md)의 "로컬 HTTPS 설정"에 있습니다.
