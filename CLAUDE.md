# 프론트 작업 지침

공통 규칙은 루트의 `.claude/CLAUDE.md`에 있다. 이 파일은 `front/` 전용 규칙이다.
규칙의 원본은 이 파일이다. 규칙을 바꾸면 이 파일만 고친다.
`front/README.md`는 개발자가 처음 읽는 안내이고, 이 파일의 규칙을 요약해 담는다. 규칙을 바꾸면 README에 같은 내용이 있는지 찾아 함께 고친다.
앱 안의 프론트 가이드도 이 파일의 규칙을 요약해 보여준다. 규칙을 바꾸면 같은 작업에서 그 규칙을 보여주는 가이드 화면도 고친다. (아래 "가이드"의 표)

## 기술 구성

- React 19 + Vite 8 + TypeScript 7, Node.js 22.12 이상
- 라우팅: react-router 7 (현재 `<BrowserRouter>` 방식)
- 전역 상태: Zustand. 서버 상태 라이브러리(TanStack Query 등)는 쓰지 않는다. (아래 "상태 관리")
- 스타일: Tailwind CSS 4 (`@tailwindcss/vite` 플러그인). 규칙은 아래 "스타일"에 있다.
- 린트: oxlint, 포맷: Prettier(기본 규칙)

## 명령

`front/`에서 실행한다.

| 명령                   | 용도                                                 |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | 로컬 개발 서버 (https://local.aws.amdg.kr, 포트 443) |
| `npm run build:dev`    | 개발 서버용 빌드 → `dist/dev`                        |
| `npm run build:prod`   | 운영 서버용 빌드 → `dist/prod`                       |
| `npm run lint`         | 린트                                                 |
| `npm run format`       | 전체 포맷                                            |
| `npm run format:check` | 포맷 검사                                            |

- 작업을 마치면 `npm run build:prod`, `npm run lint`, `npm run format:check`가 모두 통과해야 한다.
- `vite`를 `--mode` 없이 직접 실행하면 에러가 난다. 의도한 동작이다.

## 환경 파일

| 파일             | 환경 | 비고                                          |
| ---------------- | ---- | --------------------------------------------- |
| `.env.localhost` | 로컬 | 개발 서버 설정(호스트, 포트, API 프록시) 포함 |
| `.env.dev`       | 개발 |                                               |
| `.env.prod`      | 운영 |                                               |

- Vite는 `local`을 모드 이름으로 허용하지 않는다. 그래서 로컬의 모드와 파일 이름만 `localhost`다. 코드에서 쓰는 값 `VITE_APP_ENV`는 `local`이다.
- `.env.local`은 로컬 환경 파일이 **아니다**. Vite가 모든 환경(운영 빌드 포함)에서 읽는 개인 덮어쓰기용 파일이고 커밋되지 않는다. 팀이 공유할 값을 여기에 넣지 않는다.
- 브라우저 코드에서 쓸 값만 `VITE_` 접두사를 붙인다. 접두사가 없는 값은 `vite.config.ts`에서만 쓰이고 브라우저에 노출되지 않는다.
- 환경 값을 추가하면 세 파일 모두와 `src/vite-env.d.ts`에 추가한다.
- 환경 파일에 비밀 값(키, 비밀번호)을 넣지 않는다. 커밋되는 파일이다.

## 폴더 규칙

| 만들려는 것                             | 위치                                                           |
| --------------------------------------- | -------------------------------------------------------------- |
| 업무의 화면, 컴포넌트, 팝업, API, 타입  | 업무 폴더 `src/features/<그룹>/<업무>/` (아래 "업무 폴더")     |
| 메뉴에 없는 화면 (홈, 404)              | `src/features/<이름>/` (`home/Home.tsx`, `error/NotFound.tsx`) |
| 프론트 가이드 화면                      | `src/features/guide/` (아래 "가이드")                          |
| 업무와 상관없는 공통 화면 부품          | `src/components/common/`                                       |
| 폼 입력 (Input, Select, Checkbox 등)    | `src/components/common/form/` (아래 "폼 입력")                 |
| 날짜 입력 (DatePicker, DateRangePicker) | `src/components/common/calendar/` (아래 "폼 입력")             |
| 화면 틀, 내비게이션                     | `src/components/layout/` (업무 화면을 감싸는 `Page` 포함)      |
| API 공통 설정                           | `src/api/` (`axios.ts`)                                        |
| 여러 곳이 공유하는 상태 (Zustand store) | 그 상태를 가진 기능의 폴더 (아래 "store를 두는 곳")            |
| 업무가 아닌 공통 타입                   | `src/types/` (예: 페이징 `pageType.ts`)                        |
| 여러 곳에서 쓰는 훅, 함수               | `src/hooks/`, `src/utils/`                                     |
| 자동 라우터, 고정 화면의 경로           | `src/router/` (`AutoRouter.tsx`, `routes.ts`)                  |
| 상수                                    | `src/constants/`                                               |
| 전역 CSS, 디자인 토큰                   | `src/styles/`                                                  |
| 이미지, 폰트                            | `src/assets/`                                                  |

- 한 곳에서만 쓰는 코드를 미리 공통 폴더에 두지 않는다. 두 번째로 쓰는 곳이 생길 때 옮긴다.

### 업무 폴더

업무 하나의 파일은 모두 그 업무 폴더 한 곳에 둔다. 폴더 구조는 URL과 같다. (`/system/user/list` → `src/features/system/user/`) URL 규칙은 아래 "URL 규칙"에 있다.

| 파일                                        | 담는 것                                       | 업무당 개수 |
| ------------------------------------------- | --------------------------------------------- | ----------- |
| `UserList.tsx`, `UserDetail.tsx`            | 화면 (URL 하나 = 파일 하나). `export default` | 화면 수만큼 |
| `UserSearchForm.tsx`, `UserSelectPopup.tsx` | 이 업무의 컴포넌트, 팝업                      | 필요한 만큼 |
| `userApi.ts`                                | API 함수                                      | 1개         |
| `userType.ts`                               | API 요청·응답 타입, 화면끼리 공유하는 타입    | 1개         |

- 업무 폴더 안에 하위 폴더를 두지 않는다.
- 파일명 앞에 업무 이름을 붙인다. (`List.tsx` ✕ → `UserList.tsx` ○) 업무가 많아지면 `List.tsx`가 여러 개 생겨 편집기 탭과 파일 찾기에서 구분할 수 없다.
- 다른 업무의 것을 쓸 때

  | 다른 업무의    | import | 쓰는 방법                                                                      |
  | -------------- | ------ | ------------------------------------------------------------------------------ |
  | 화면           | ✕      | URL로 이동한다                                                                 |
  | 컴포넌트, 팝업 | ○      | 그대로 가져다 쓴다. 값은 props로만 받게 만든다 (URL 파라미터를 직접 읽지 않음) |
  | API, 타입      | ○      | 그대로 가져다 쓴다. 공통 폴더로 옮기지 않는다                                  |
  - 두 업무가 서로를 import하는 일은 피한다. 생기면 먼저 사용자와 의논한다.
  - 다른 업무가 쓰는 것을 고칠 때는 먼저 사용처를 확인한다.

- 이 구조는 Bulletproof React 같은 기능(업무) 단위 구조를 따른다. 다만 그 가이드와 달리 업무끼리 API·타입·컴포넌트를 가져다 쓰는 것을 허용한다. 막으면 다른 업무가 쓸 때마다 업무의 API가 공통 폴더로 쪼개지기 때문이다.

### 공통 컴포넌트

공통 컴포넌트(`src/components/common/`)는 쓰는 방법에 따라 두 가지로 나누고, 종류마다 구조를 다르게 둔다.

| 종류                     | 쓰는 방법                                                                  | 구조                                                                                                        | 예                                  |
| ------------------------ | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 태그로 쓰는 컴포넌트     | 화면의 JSX에 태그로 쓴다                                                   | 파일 하나 (`common/Button.tsx`)                                                                             | `Button`, `Icon`                    |
| 함수로 호출하는 컴포넌트 | 화면은 함수를 호출해 띄운다. 그리는 컴포넌트는 `main.tsx`에 한 번만 놓는다 | 컴포넌트 이름(camelCase)의 폴더에 컴포넌트와 store (`common/toast/Toast.tsx`, `common/toast/toastStore.ts`) | `LayerModal`, `Toast`, `LoadingBar` |

- 함수로 호출하는 컴포넌트의 store 이름은 컴포넌트 이름 + `Store`다. (`LayerModal` → `layerModalStore.ts`, `useLayerModalStore`, `LayerModalState`)
- 이 store는 그 컴포넌트의 폴더에 둔다. (아래 "store를 두는 곳")
- 🔧 화면(`src/features/`)은 폴더로 된 공통 컴포넌트를 폴더 이름의 컴포넌트 파일(진입 파일)에서만 가져온다. (`layerModal/LayerModal.tsx`, `toast/Toast.tsx`, `loadingBar/LoadingBar.tsx`, `paging/Paging.tsx`, `form/Form.tsx`) store, 타입 파일 등 폴더 안의 다른 파일은 직접 가져오지 않는다. 컴포넌트든 함수든 타입이든 같은 곳에서 가져오게 하기 위해서다.
  - 진입 파일은 화면이 쓰는 함수(`alertLayer()`, `toast()` 등)와 타입을 store·타입 파일에서 다시 내보낸다. 함수나 타입을 추가하면 진입 파일에도 추가한다.
  - 폴더 안의 여러 컴포넌트가 같이 쓰는 타입은 폴더 이름의 컴포넌트가 내보낸다. (`formType.ts`의 타입 → `Form.tsx`)
  - 폴더를 추가하면 `.oxlintrc.json`의 진입 파일 목록에도 추가한다.
  - 컴포넌트를 만들 때 쓰는 보조 함수와 화면 틀 전용 함수(`closeAllLayer()`)는 다시 내보내지 않는다.
- 화면 틀(`src/components/layout/`), `src/api/axios.ts`, 공통 컴포넌트끼리는 store, 타입 파일에서 직접 가져온다.
- 함수로 호출하는 컴포넌트끼리는 타입과 상태를 가져다 쓸 수 있다. (`Toast`가 `LayerTypeType`을, `LoadingBar`가 `useLayerModalStore`를 씀)
- HTML 태그 하나를 감싸는 컴포넌트는 그 태그의 원래 속성을 모두 받아 그 태그에 그대로 적용한다. (`Button`·`<button>`, `ButtonGroup`·`<div>`, `Badge`·`<span>`, `Icon`·`<svg>`, `Form`·`<form>`, `Input` 계열·`<input>`, `Textarea`·`<textarea>`) 개발자는 HTML 태그처럼 `type`, `aria-*`, `data-*`, `ref`를 넘기는데, 적용되지 않아도 오류가 나지 않아 알아차리기 어렵다.
  - props 타입은 `ComponentProps<"태그">`에 정의한 props를 더해 만들고, 나머지(`...props`)를 그 태그에 펼친다.
  - 컴포넌트도 쓰는 속성은 덮어쓰지 않고 합친다. `className`·`style`은 컴포넌트 값에 이어 붙이고, 이벤트(`onBlur` 등)는 내부 처리와 함께 받은 핸들러도 부르고, `aria-describedby`는 오류 문구 id와 함께 넣는다. 컴포넌트가 요소를 쓰면 `ref`를 덮어쓰지 말고 `useImperativeHandle`로 받은 `ref`에도 요소를 넘긴다.
  - 정의한 props가 대신 정하는 속성은 `Omit`으로 타입에서 뺀다. (`value`, `onChange`, `required`, `aria-invalid`, `Button`의 `aria-busy`, `Form`의 `ref`, 글자 입력의 `min`·`max`·`minLength`·`maxLength`) 타입으로는 받고 적용하지 않는 속성을 두지 않는다.
  - 폼 입력은 `className`만 라벨까지 감싼 바깥 틀(`Field`)에 붙이고, 나머지는 `<input>`·`<textarea>`에 붙인다.
  - 여러 요소를 조합한 컴포넌트(`Grid`, `TabGroup`, `Paging`, `Tooltip`, `SearchPanel`, `Select`, `Checkbox`, `Radio`, `Switch`, `DatePicker` 등)는 대응하는 태그가 없어 정의한 props만 받는다.

### 폼 입력

폼 입력은 `src/components/common/form/`에 컴포넌트마다 파일 하나로 둔다. 날짜 입력은 달력·공휴일 계산 파일과 함께 `src/components/common/calendar/`에 둔다. 화면에서 쓰는 방법은 프론트 가이드의 폼 입력·날짜 입력 화면에 있다.

| 컴포넌트                             | 값 (`value`)                                                     |
| ------------------------------------ | ---------------------------------------------------------------- |
| `Input`, `InputPassword`, `Textarea` | `string`                                                         |
| `InputNumber`                        | `number \| null` (화면에는 콤마)                                 |
| `InputPhone`                         | 숫자만 있는 `string` (화면에는 하이픈)                           |
| `Select`                             | `string`, `multiple`이면 `string[]`                              |
| `Checkbox`                           | `boolean` / `string \| null`, `multiple`이면 `string[]`          |
| `Radio`                              | `string`                                                         |
| `Switch`                             | `boolean` / `string \| null`                                     |
| `DatePicker`                         | `yyyyMMdd` `string` (화면에는 `yyyy-MM-dd`)                      |
| `DateRangePicker`                    | `DateRangeValueType` (`{ start, end }`, 각각 `yyyyMMdd`)         |
| `Field`                              | 값 없음. 라벨·도움말·오류 틀. 입력 여러 개를 라벨 하나로 묶을 때 |
| `FormRow`                            | 값 없음. 폼 입력을 한 줄에 칸으로 나눠 놓음                      |
| `Form`                               | 값 없음. 폼 입력을 감싸고 바뀐 값을 `onChange`로 알림            |

- 화면은 `<input>`, `<select>`, `<textarea>`를 직접 쓰지 않고 폼 입력 컴포넌트를 쓴다.
- 🔧 화면(`src/features/`)은 폼 입력과 타입을 진입 파일 `@/components/common/form/Form`에서만 가져온다. (`import { Form, Input } from "@/components/common/form/Form"`) `Form.tsx`가 나머지를 다시 내보낸다. 폼 입력을 추가하면 `Form.tsx`에도 추가한다.
- 모두 제어 컴포넌트다. `defaultValue`는 받지 않는다.
- 입력에 `name`(컬럼명)을 주고 `Form`으로 감싼다. `name`은 필수다. (`Field`는 값이 없어 받지 않는다) 값이 바뀌면 `Form`의 `onChange(name, value)`가 불린다. 화면은 값을 넣고 그 칸의 오류를 지우는 함수 하나(`handleChangeForm`)를 넘긴다. 입력마다 같은 `onChange`를 쓰지 않게 하기 위해서다.
  - 그 칸만 다르게 처리하거나 `Form` 밖에서 쓸 때만 입력에 `onChange(값)`을 직접 준다. 직접 준 입력은 `Form`의 `onChange`를 부르지 않는다. `onChange`는 이벤트나 선택지 객체가 아니라 값만 넘긴다. (`TabGroup`과 같다)
- 폼 입력의 `value`는 값 없음(`undefined`, `null`)을 빈 값으로 받는다. 서버가 빈 컬럼을 `null`로 주고, 등록 폼은 아직 넣지 않은 칸이 없기 때문이다. 화면에서 `?? ""`나 `form?.`로 막지 않는다.
  - 업무 타입(`xxxType.ts`)의 칸은 모두 `?`로 선언한다. 칸마다 필수인지 판단하지 않게 하기 위해서다. 필수 여부는 입력의 `required`에 적는다.
  - 폼의 처음 값은 기본값이 있는 칸만 적는다. (`useState<UserType>({ useYn: "Y" })`)
  - 유틸 함수 중 화면에 보여주는 함수(`format`)와 검사하는 함수(`validate`)는 값 없음을 받는다. 계산하는 함수(`addDays` 등)는 받지 않는다. 값이 없으면 돌려줄 결과가 없으므로 화면이 값이 있는지 먼저 확인한다.
- 선택지는 `OptionType`(`value`, `label`, `disabled`) 배열로 넘긴다. 공통코드로 선택지를 채우는 기능은 나중에 `groupCode`로 더한다. (todo 103)
- `Checkbox`와 `Switch`는 선택지에 `value`가 없으면 `boolean`, 있으면 그 값(`string | null`)을 넘긴다. `Checkbox`에 `multiple`을 주면 값 목록(`string[]`)을 넘긴다. 값이 비어 있을 수 있어 `value`의 타입으로는 구분하지 않는다. 화면은 형 변환 없이 폼 값의 타입 그대로 받는다. (함수 오버로드) Y/N 값은 선택지 2개짜리 `Switch`로 다룬다.
- 공통 props: `name`(필수), `label`, `required`(라벨 옆 `*`, 빈 값 검사), `help`(라벨 옆 아이콘을 누르면 도움말 툴팁), `error`, `size`, `width`, `className`(배치만)
- 크기는 다른 공통 컴포넌트와 같다. (`xs`~`xl`, 기본 `md`, Button과 같은 높이) `Checkbox`, `Radio`, `Switch`는 크기가 하나라 `size`가 없다.
- 배치
  - 폼 입력은 줄(`FormRow`)에 놓는다. 줄은 입력이 하나여도 `FormRow`로 나눈다. 화면에서 배치용 클래스(`flex`, `grid`)를 쓰지 않는다. 화면마다 칸 수와 간격이 달라지지 않게 하기 위해서다.
  - 칸 수는 `Form`의 `cols`(PC, 1~5, 기본 3)와 `colsMO`(모바일, 1~2, 기본 1)로 정한다. 한 줄만 다르게 나눌 때 그 줄(`FormRow`)에 준다. 입력마다 1칸이고, 기간(`DateRangePicker`)은 2칸이다. `full`을 준 입력은 뒤 입력의 칸을 남기고 남은 칸을 채운다.
  - 날짜 입력(`DatePicker`, `DateRangePicker`)은 줄 안에서도 칸을 채우지 않고 날짜 길이에 맞춘 너비(176px, 290px)로 놓는다. 칸이 그보다 좁으면 칸에 맞춘다. 칸을 채우려면 `full`을 준다. 모바일은 늘 칸을 채운다. 기간이 기본 2칸인 것은 4칸 줄의 1칸이 흔한 노트북 폭(1280~1440px)에서 290px보다 좁아 날짜가 잘리기 때문이다.
  - 입력이 줄에서 기본으로 차지하는 칸 수는 입력 컴포넌트의 `colSpan`(`DateRangePicker.colSpan = 2`)으로 정한다. `FormRow`가 이 값을 읽는다. 없으면 1칸이다.
  - `full`은 줄(`FormRow`, `SearchRow`) 바로 아래에 둔 입력에만 동작한다. 입력을 `Field`로 묶었으면 안의 입력이 아니라 `Field`에 준다.
  - 모바일 칸 수는 PC 칸 수보다 클 수 없다. (`cols`가 1이면 모바일도 1칸) 입력이 모바일 칸 수보다 많으면 넘치는 입력은 다음 줄로 내려간다. 이때 `full`을 준 입력은 한 줄을 다 쓴다.
- 검증
  - 브라우저 기본 검증(말풍선)은 쓰지 않는다. `Form`이 `noValidate`로 끈다.
  - 검사는 저장(조회) 버튼을 누를 때 한다. 값이 바뀔 때(`onChange`)는 하지 않는다.
  - 검사할 것은 입력의 props로 준다. (`required`, 글자 입력의 `min`·`max`, `Input`의 `type`, 숫자·날짜 입력의 `min`·`max`, 기간의 `maxDays`) 화면은 `Form`에 `ref`(`useRef<FormHandleType>(null)`)를 넘기고 `validateForm(formRef)`로 검사한다. (공통 검사) 결과인 `FormErrorType`(필드 이름 → 오류 문구)을 `setFormError()`에 넣고 각 입력의 `error`에 넘긴다. 규칙을 입력에 한 번만 적어 `*` 표시와 검사가 어긋나지 않게 하기 위해서다. props로 주는 규칙(빈 값, 길이, 범위)을 화면에서 다시 검사하지 않는다.
    - `Form`의 `ref`는 안에 있는 입력들의 props를 읽기 위한 것이다. `<form>` 요소를 가리키지 않는다. 화면은 `formRef.current`를 직접 쓰지 않고 `validateForm(formRef)`에 넘긴다.
    - 공통 검사는 `Form` 안에 그려진 입력만 검사한다. 그리지 않은 입력과 `disabled`인 입력은 검사하지 않는다.
  - props로 줄 수 없는 검사(형식, 칸끼리 비교, 업무 규칙)는 화면에 `validateXxxForm()`을 만들어 공통 검사 결과에 더한다. 공통 검사를 먼저 부르고, 그 칸이 공통 검사를 통과했을 때만(`!error.userId`) 더한다. 화면 검사가 없으면 이 함수 없이 `handleSave`에서 `validateForm(formRef)`를 바로 쓴다.
  - 글자 입력(`Input`, `InputPassword`, `Textarea`)의 `min`·`max`는 byte다. `max`에는 DB 컬럼 크기를 그대로 적는다. 검사와 표시는 3으로 나눈 글자 수(`min`은 올림, `max`는 내림)로 하고, 한글·영문·숫자 모두 1글자를 1자로 센다. 한글 한 글자가 3byte(UTF-8)라서, 글자 수가 한도 안이면 byte도 `max`를 넘지 않는다.
    - 입력은 막지 않고 저장할 때 오류로 알린다. byte로 자르면 한글을 조합하는 중에 글자가 깨진다. 같은 이유로 `minLength`·`maxLength`는 받지 않는다.
    - `Textarea`는 `max`가 있으면 상자 오른쪽 아래에 글자 수(`12 / 100자`)를 보여주고, 넘으면 입력한 글자 수의 색을 바꾼다.
  - 공통 검사의 오류 문구는 입력의 `label`(없으면 `aria-label`)로 만든다. 이름 뒤의 조사는 `@/utils/stringUtil`의 `getJosa`가 고른다. 화면에서 이름이 바뀌는 문구를 만들 때도 이 함수를 쓴다.
  - 폼 입력을 새로 만들면 `useFieldRule`로 검사 규칙을 `Form`에 올린다. 검사하는 props를 더하면 `validateUtil.ts`의 `validateField`와 가이드 폼 입력 화면의 "공통 검사 규칙" 표에도 더한다.
  - 입력은 받은 `error`를 그대로 보여준다. 값을 고친 칸의 오류는 화면의 `handleChangeForm`이 지운다. (`setFormError({ ...formError, [name]: "" })`) 입력이 오류를 알아서 숨기지 않는 것은, 숨기면 저장할 때 다시 보여줄 신호가 따로 필요해 화면 코드만 읽어서는 동작을 알 수 없기 때문이다.
  - 오류가 새로 생기면 그 칸으로 스크롤하고 포커스한다. 여러 칸에 한꺼번에 생기면 가장 앞의 칸으로 간다. 입력의 틀(`Field`)이 하므로 화면은 쓸 코드가 없다.
  - 화면 코드의 기준은 가이드 폼 입력 화면의 "공통 검사" 예제(`FormValidationExample.tsx`)다. `formRef`, `form`·`formError` state, `handleChangeForm`, `handleSave`를 그 모양 그대로 쓴다. 화면 검사를 더할 때의 기준은 "화면 검사 더하기" 예제(`FormValidationCustomExample.tsx`)다.
  - 오류 모양: 빨간 테두리 + 입력 아래 한 줄 문구. 라벨이 있는 입력은 오류가 없어도 문구 자리를 비워 두어 오류가 생겨도 아래가 밀리지 않는다. 긴 문구는 말줄임하고 마우스를 올리면 전체를 보여준다.
  - 서버의 업무 오류는 지금처럼 axios가 `alertLayer`로 띄운다.
- 입력 안에서 뜨는 팝업(목록, 달력 등)은 Radix로 만든다. 업무 팝업이 Radix Dialog라서, Radix가 아닌 팝업은 업무 팝업 안에서 포커스가 막힌다.
- 날짜 입력
  - 날짜를 끝까지 바르게 쳤을 때만 `onChange`가 불린다. 다 치지 못했거나 없는 날짜, `min`·`max` 밖의 날짜를 치고 떠나면 원래 값으로 되돌린다. 그래서 값은 늘 빈 문자열이거나 있는 날짜다.
  - 기간의 순서(시작일 ≤ 종료일)와 최대 일수(`maxDays`)는 직접 칠 때 막지 않는다. 공통 검사(`validateForm`)가 검사한다. 달력에서 고를 때는 순서가 바뀌지 않고 최대 일수를 넘는 날을 고를 수 없다.
  - 빠른 기간의 시작일은 DB와 같게 계산한다. 일·주는 `SYSDATE - n`, 월·년은 `ADD_MONTHS(SYSDATE, -n)`과 같다. (`@/utils/dateUtil`의 `addMonths`) 화면에서 날짜를 계산할 때도 이 파일의 함수를 쓴다. 서버에서 기간을 검사할 때도 같은 규칙을 써야 화면과 결과가 같다. Java의 `LocalDate.minusMonths`는 월말을 다르게 계산한다. (02-28의 1개월 전: `ADD_MONTHS`는 01-31, `minusMonths`는 01-28)
  - 공휴일은 공통코드 형식(`HolidayCodeType`)으로 당일만 받고, 연휴의 전날·다음날과 대체공휴일은 `calendarUtil.ts`가 해마다 계산한다. 지금은 임시 데이터(`src/temp/data/holidays.ts`)를 쓴다. 임시공휴일·선거일은 계산할 수 없어 아직 표시하지 않는다.

### 조회 조건

목록의 조회 조건은 `SearchPanel`(`src/components/common/SearchPanel.tsx`)로 그린다. 화면에서 쓰는 방법은 프론트 가이드의 조회 조건 화면에 있다.

- 기본 조건은 `SearchBasic`, 상세 조건은 `SearchDetail`에 이 순서로 둔다. 줄은 조건이 하나여도 `SearchRow`로 나눈다. 조건마다 1칸이고 기간은 2칸이다. (폼 입력의 "배치") 넓게 둘 조건(검색어 묶음 등)에는 `full`을 준다. 뒤 조건의 칸을 남기고 남은 칸을 채운다. `full`은 `SearchRow` 바로 아래에 둔 조건에만 동작한다. 입력을 `Field`로 묶었으면 안의 입력이 아니라 `Field`에 준다. 조건이 차지할 칸 수를 숫자로 적지 않는 것은 조건을 넣고 빼도 다른 곳을 고치지 않게 하기 위해서다.
- PC는 기본 4칸이다. 상세 조건·초기화·조회 버튼은 기본 조건 첫 줄의 마지막 칸에 놓이므로, 첫 줄에는 조건을 칸 수 − 1개(기본 3개)까지 둔다. 버튼을 오른쪽에 따로 열로 두면 상세 조건을 펼쳤을 때 버튼 열 아래가 비고, 버튼을 맨 아래로 내리면 펼칠 때 버튼 위치가 바뀌기 때문이다. 상세 조건도 같은 칸으로 나눠 칸이 세로로 맞는다. 칸이 좁은 폭에서는 버튼이 두 줄로 꺾인다.
- 조건마다 라벨을 단다. 조회 버튼이 라벨 높이만큼 내려가 첫 줄 입력칸과 높이를 맞추므로, 라벨이 없으면 어긋난다. 입력 여러 개가 조건 하나이면(검색어 종류 + 검색어) `Field`로 묶어 라벨 하나를 단다.
- 조건 값은 화면이 `filter` state로 가진다. 초기화(`onReset`)는 값만 처음 값으로 되돌리고 조회하지 않는다.
- 검사는 폼 입력의 "검증"과 같다. `SearchPanel`에 `ref`를 넘기고 조회할 때 `validateForm(searchRef)`로 공통 검사를 해, 결과를 각 입력의 `error`에 넘긴다. 이 화면만의 검사는 `validateXxxFilter()`를 만들어 결과에 더한다. 조건에 `name`을 주고 `SearchPanel`의 `onChange`에 `handleChangeFilter`를 넘긴다.
- 줄은 폼 입력의 줄(`FormRow`)이다. 칸 수는 `SearchPanel`의 `cols`·`colsMO`로 정하고, 한 줄만 다르게 나눌 때 그 줄(`SearchRow`)에 준다. 범위와 모바일 배치는 폼과 같고, PC 기본값만 4다. (버튼이 1칸을 쓰므로 폼의 3보다 1칸 많음) (폼 입력의 "배치") 줄마다 칸 수가 다르면 칸이 세로로 맞지 않으므로 줄에는 꼭 필요할 때만 준다.

### store를 두는 곳

store는 한 폴더에 모아 두지 않고, 그 상태를 가진 기능의 폴더에 둔다. 업무 폴더처럼 기능 하나의 파일을 한곳에서 보기 위해서다. (`src/store/` 폴더는 두지 않는다)

| 어떤 store                                      | 위치                                                                           |
| ----------------------------------------------- | ------------------------------------------------------------------------------ |
| 화면 틀의 상태 (화면 틀 UI, 메뉴, 열린 메뉴 탭) | `src/components/layout/` (`layoutStore.ts`, `menuStore.ts`, `menuTabStore.ts`) |
| 함수로 호출하는 공통 컴포넌트의 상태            | 그 컴포넌트의 폴더 (`common/toast/toastStore.ts`)                              |

- 기능 폴더 안에 `store/` 같은 하위 폴더를 두지 않는다. 파일명의 접미어 `Store`로 구분한다.
- 성격이 다른 상태는 한 기능 안에서도 store를 나눈다. (메뉴 데이터, 열린 메뉴 탭, 화면 틀 UI)
- 다른 기능의 store도 가져다 쓴다. (라우터가 `menuStore`를, 입력 화면이 `menuTabStore`의 `setActiveMenuTabDirty()`를 씀) 단, 화면은 공통 컴포넌트의 store 대신 그 진입 파일을 쓴다. (위 "공통 컴포넌트")
- 어느 기능에도 속하지 않는 앱 전체 상태가 생기면 둘 곳을 먼저 사용자와 의논한다.

### 타입을 두는 곳

| 어떤 타입                              | 위치                                                                                          |
| -------------------------------------- | --------------------------------------------------------------------------------------------- |
| 한 파일에서만 쓰는 타입                | 그 파일 안                                                                                    |
| 업무의 타입 (API용, 화면끼리 공유)     | 업무 폴더의 `xxxType.ts`                                                                      |
| 공통 컴포넌트·store 안에서만 쓰는 타입 | 그것을 정의한 파일 안. 다른 공통 파일은 거기서 가져다 씀 (`Button.tsx`, `layerModalStore.ts`) |
| 업무가 아닌 공통 타입                  | `src/types/`                                                                                  |

### 그 밖의 폴더 규칙

- 묶음 파일(`index.ts`)은 만들지 않는다. 폴더로 된 공통 컴포넌트는 진입 파일이 그 역할을 한다. (위 "공통 컴포넌트")
- 함께 써야 의미가 있는 컴포넌트는 한 파일에 둔다. (`Button`과 `ButtonGroup`) 파일명은 기본이 되는 컴포넌트의 이름이다.
- 그 파일 안에서만 쓰는 보조 컴포넌트는 같은 파일에 두고 export하지 않는다.
- `src/utils/`에는 개발자가 화면을 만들 때 가져다 쓰는 함수만 둔다. 공통 화면(화면 틀, 라우터 등) 안에서만 쓰는 함수는 util로 빼지 않고 그것을 쓰는 파일 옆에 둔다.
  - 유틸 파일은 다루는 값으로 나눈다. 날짜는 `dateUtil`, 그 밖의 형식이 정해진 값(숫자, 전화번호, 이메일, URL 등)의 표시 서식과 형식 검사는 `formatUtil`, 일반 문자열 처리(조사 등)는 `stringUtil`, 값 비교·정리는 `dataUtil`이다. 새 형식의 값(사업자번호 등)은 파일을 따로 만들지 않고 `formatUtil`에 더한다. 함수 한두 개짜리 파일이 값마다 늘어나지 않게 하기 위해서다. 날짜만 따로 두는 것은 계산 함수가 많기 때문이다.
  - 폼 입력이나 화면에서 형식을 검사할 때 정규식을 따로 쓰지 않고 `formatUtil`의 `validateXxx`를 쓴다. 폼의 공통 검사도 이 함수를 써서, 폼과 화면의 기준이 같아진다.
- 백엔드가 생기기 전에 쓰는 임시 데이터는 `src/temp/data/`에 둔다. (메뉴 목업: `src/temp/data/menu.ts`) 백엔드가 연결되면 지운다.

### 가이드

개발자가 앱 안에서 환경, 공통 컴포넌트, 유틸 사용법과 화면 템플릿을 보는 메뉴다. (메뉴 그룹 "프론트 가이드")

- 가이드 메뉴는 목업 메뉴와 로컬·개발 DB에만 넣고 운영 DB에는 넣지 않는다. 자동 라우터가 메뉴에 있는 화면만 라우트로 만들므로 주소로도 열리지 않는다. 코드에서 환경으로 나눠 숨기지 않는다.
- 공통 컴포넌트(`src/components/common/`)나 화면 틀(`src/components/layout/`)을 고치면 같은 작업에서 그 가이드 화면도 고친다. 가져오기, Props 표, 예제, 이렇게 쓰세요가 실제 컴포넌트와 달라지지 않게 한다. 컴포넌트를 추가하면 가이드 화면과 메뉴도 추가한다. 개발자는 가이드를 보고 복사해 쓰므로, 가이드가 틀리면 틀린 코드가 화면에 퍼진다.
- 유틸(`src/utils/`)을 고치면 같은 작업에서 그 유틸 화면(`util/UtilXxx.tsx`)도 고친다. 시그니처, 설명, 동작 표, 예제가 실제 함수와 달라지지 않게 한다. 유틸 파일을 추가하면 유틸 화면과 메뉴도 추가한다.
- 이 지침의 규칙을 바꾸면 같은 작업에서 아래 표의 가이드 화면도 고친다. 가이드와 지침이 다르면 개발자는 어느 쪽이 맞는지 알 수 없다. 표에 없는 절을 새 가이드 화면에 담으면 표에 추가한다.

  | 지침의 절                                                                                       | 가이드 화면 (`features/guide/front/`)             |
  | ----------------------------------------------------------------------------------------------- | ------------------------------------------------- |
  | 기술 구성, 명령, 환경 파일                                                                      | 개발 환경 (`start/StartEnvironment.tsx`)          |
  | 폴더 규칙 (업무 폴더, 공통 컴포넌트)                                                            | 폴더 규칙 (`start/StartFolder.tsx`)               |
  | 네이밍 규칙                                                                                     | 네이밍 규칙 (`start/StartNaming.tsx`)             |
  | 코드 규칙 (코드 수준, 주석)                                                                     | 코드 규칙 (`start/StartCode.tsx`)                 |
  | 🔧 표시한 규칙, 작업을 마칠 때 통과할 명령, 훅이 검사하는 규칙 (루트 지침의 "코드 스타일" 포함) | 소스 검사 (`start/StartCheck.tsx`)                |
  | API 호출                                                                                        | API 호출 (`start/StartApi.tsx`)                   |
  | URL 규칙, 화면 틀                                                                               | 화면 구성 (`start/StartLayout.tsx`)               |
  | 화면 틀 중 `Page`, 일관성 중 화면 패턴의 구성                                                   | 화면 템플릿 (`template/TemplateXxx.tsx`)          |
  | 폼 입력, 조회 조건, 스타일 중 공통 컴포넌트를 쓰는 규칙                                         | 그 컴포넌트의 화면 (`component/ComponentXxx.tsx`) |
  | 위 절들의 요약 (소스 구조, 꼭 지킬 규칙 등)                                                     | 개요 (`start/StartOverview.tsx`)                  |
  | 가이드 (가이드 화면을 만들고 고치는 규칙)                                                       | 가이드 작성법 (`writing/WritingMethod.tsx`)       |
  | 가이드 중 가이드 컴포넌트의 쓰임 (놓는 자리, props)                                             | 가이드 컴포넌트 (`writing/WritingComponent.tsx`)  |
  - Claude가 이 파일을 고치면 훅(`.claude/hooks/remind-front-guide.mjs`)이 이 표를 보고 가이드 화면도 고치라고 알린다.

- 가이드 화면은 메뉴 그룹마다 폴더를 둔다. 시작하기(지침을 설명하는 화면)는 `front/start/`, 공통 컴포넌트는 `front/component/`, 유틸은 `front/util/`, 화면 템플릿(공통 컴포넌트를 조합한 화면 종류별 구성)은 `front/template/`, 가이드 작성(가이드를 만드는 법과 가이드 컴포넌트)은 `front/writing/`이다. 가이드 컴포넌트(`GuideXxx.tsx`)는 다섯 그룹이 함께 쓰므로 `src/features/guide/`에 둔다.
- 화면 파일은 URL 규칙을 따른다. (`/guide/front/component/button` → `features/guide/front/component/ComponentButton.tsx`)
- 가이드 화면들이 함께 쓰는 가이드 컴포넌트(`GuidePage`, `GuideComponentPage`, `GuideExample`, `GuidePropsTable` 등)와 `guideXxxUtil.ts`는 `src/features/guide/`에 둔다.
- 화면의 내용은 화면에 보이는 순서대로 가이드 컴포넌트의 children으로 쓴다. props에는 이름과 값(`title`, `file`, `name`, `type` 등)만 넘기고, 화면에 보이는 글은 children으로 쓴다. 내용을 변수에 모아 두고 그리지 않는다. 화면 파일만 읽어도 화면의 모양을 알 수 있게 하기 위해서다.
  - 제목 아래 설명은 `GuideDescription`을 제목이 있는 가이드 컴포넌트(화면 틀, 구역, 표)의 첫 번째 자식으로 둔다. 구역의 제목과 공통 설명은 구역 컴포넌트가 넣으므로, `GuideDescription`에는 그 화면에만 해당하는 설명을 쓴다.
  - 표(`GuidePropsTable`, `GuideFunctionTable`)는 children의 `GuideProp`, `GuideFunction`을 읽어 `<tr>`을 직접 만든다. `Grid`는 `<tbody>` 바로 아래의 `<tr>`만 행으로 그리기 때문이다. 그래서 행을 보조 컴포넌트로 감싸지 않는다. 여러 표가 같은 행을 함께 쓰면 그 행들을 Fragment 상수(`XXX_PROP_ROWS`)로 둔다. (`ComponentDate.tsx`의 `FORM_FIELD_PROP_ROWS`)
  - 가이드 컴포넌트를 놓을 자리가 아닌 곳에 두거나(표 밖의 `GuideProp` 등), 가리키는 대상이 화면에 없거나, 한 화면에 같은 제목이 둘이면 화면에 빨갛게 알린다. 빌드는 잡지 못하므로 가이드를 고치면 화면을 열어 빨간 표시가 없는지 확인한다.
- 모든 가이드 화면은 `GuidePage`로 시작한다. 공통 컴포넌트 화면은 `GuideComponentPage`, 유틸 화면은 `GuideUtilPage`로 시작한다. 셋 다 화면 머리(`PageHeader`)와 목차를 그린다.
  - 구역(`GuideSection`)과 소제목(`GuideHeading`)의 제목이 목차 항목과 바로가기 대상 이름이 된다. 목차에 넣는 제목은 이 가이드 컴포넌트로만 만든다.
- 가이드의 표는 `Grid`로 그린다. 설명 표는 `GuideTable` 안에 `<thead>`·`<tbody>`를 쓰고, 행의 첫 칸이 항목 이름이면 `<th scope="row">`로 쓴다. Props 표는 `GuidePropsTable`, 함수 표는 `GuideFunctionTable`을 쓴다. 업무 화면과 같은 표 모양과 모바일 카드를 쓰기 위해서다.
  - 예외: 화면을 작게 흉내 낸 그림 안의 표 (`StartLayout.tsx`의 결과 화면 그림)
- 화면을 흉내 낸 그림에 영역 번호를 붙여 표로 설명할 때는 `GuideAreaView`로 그림과 영역 표를 함께 그리고, 그림의 영역은 `GuideArea`·`GuideAreaLabel`로 그린다. (`GuideArea.tsx`, 기준은 `StartLayout.tsx`) 마우스를 올리면 그림과 표에 같은 영역이 표시되고, 번호를 누르면 서로 옮겨 간다. 마우스 올림만 있으면 모바일에서 오갈 수 없어 번호로도 잇는다.
  - 그림은 회색 상자가 아니라 실제 화면을 작게 그린 예제 화면으로 그린다. 영역이 실제 화면의 어디인지 바로 알 수 있게 하기 위해서다.
  - 예외: 영역 표의 행은 children이 아니라 배열(`rowList`)로 넘긴다. 마우스를 올린 영역을 행에 표시해야 하기 때문이다.
- 예외: 예제 파일은 업무 폴더 안의 `example/<화면>/` 하위 폴더에 둔다. `<화면>`은 그 예제를 쓰는 가이드 화면 URL의 마지막 구간이다. (`/guide/front/component/form` → `example/form/`) 컴포넌트 하나에 예제가 열 개 넘게 생겨, 화면 파일 옆에 두면 화면 파일을, 한 폴더에 모으면 그 화면의 예제를 찾기 어렵기 때문이다.
  - 예제를 한 파일에 모으지 않는다. 예제 카드(`GuideExample`)는 `file`에 적은 이름으로 화면의 예제 폴더에서 파일을 찾아, 그 파일이 내보내는 컴포넌트를 실행하고 원문을 보여준다. 화면 파일은 예제를 import하지 않는다.
  - 파일명은 대상(컴포넌트, 함수) + 내용 + `Example`이다. (`ButtonSizeExample.tsx`, `AddMonthsExample.tsx`) PC·모바일의 소스가 다르면 끝에 `PC` / `MO`를 붙이고, `file`에는 붙이기 전 이름을 적는다.
- 예제 파일은 실제로 돌아가는 컴포넌트 하나다. 화면에 보여줄 부분만 `// @guide-start` ~ `// @guide-end`로 감싼다. JSX 안에서는 같은 글을 JSX 주석으로 쓴다.
  - 예제 코드도 이 지침을 그대로 지킨다. 개발자가 복사해 쓰기 때문이다.
  - 다른 컴포넌트 안에 두는 컴포넌트(표의 행, 카드 안의 도움말 등)의 예제는 상위 컴포넌트를 구역까지 함께 보여주고, 예제 카드의 `focus`에 그 컴포넌트 이름을 적어 코드의 그 줄을 칠한다. 어디에 넣는지 코드만 보고 알 수 있게 하기 위해서다. 화면의 틀(`GuideComponentPage` 등)은 보여주지 않는다.
  - 고친 예제는 브라우저에서 sucrase로 변환해 실행한다. 예제가 가져올 수 있는 파일은 `components/`, `utils/`, `constants/`, `temp/data/` 아래 파일과 가이드 컴포넌트(`features/guide/` 바로 아래 파일)뿐이다. (`guideCodeUtil.ts`의 `MODULE_LOADER_MAP`)
  - 예제 카드의 실행 결과 안에 그린 가이드 컴포넌트(가이드 컴포넌트 화면의 예제)는 그 화면의 목차와 바로가기 대상으로 모으지 않는다. (`GuidePage.tsx`의 `findOwnElementList`) 예제 결과 안의 표가 가리키는 예제는 바깥 화면의 예제 카드(보통 그 예제 자신)를 가리키게 쓴다.
- 공통 컴포넌트 화면은 `GuideComponentPage` 안에 Props(`GuidePropsSection`) → 예제(`GuideExampleSection`) → 이렇게 쓰세요(`GuideUsageSection`) 순서로 둔다. 기준은 `ComponentButton.tsx`다.
  - `GuideComponentPage`에는 컴포넌트 파일의 경로(`path`)만 적는다. 가져오기 구역(import 줄, 파일, 종류, 안에서 쓰는 것)은 그 파일을 읽어 만든다. (`guideImportUtil.ts`) import 줄은 그 파일이 내보내는 값과 다시 내보내는 타입(`export type { … }`)이고, 진입 파일이 다시 내보내면 진입 파일에서 가져온다. `main.tsx`에 한 번만 놓는 컴포넌트(`Toast` 등)는 빼고, 이런 컴포넌트가 있으면 함수로 호출하는 컴포넌트로 본다. 경로로 만든 줄이 맞지 않을 때만 `importCode`를 직접 적는다.
  - 예외: Icon 화면은 예제 다음에 아이콘 목록 구역(`GuideSection`)을 둔다.
  - 예외: 폼 입력 화면과 조회 조건 화면은 Props와 예제 구역 대신 컴포넌트마다 구역(`GuideComponentSection`)을 두고, 그 안에 Props 표와 그 컴포넌트의 예제를 둔다. 컴포넌트가 여러 개라 Props와 예제를 따로 모으면 한 컴포넌트의 설명이 멀리 떨어지기 때문이다.
- 유틸 화면은 공통 컴포넌트 화면과 같은 구조로, `GuideUtilPage` 안에 함수(`GuideFunctionSection` > `GuideFunctionTable`) → 예제(`GuideExampleSection`) → 이렇게 쓰세요(`GuideUsageSection`) 순서로 둔다. 기준은 `UtilDate.tsx`다.
  - `GuideUtilPage`에는 유틸 파일의 경로(`path`)만 적는다. 함수 표는 유틸 파일이 내보내는 함수와 행(`GuideFunction`)을 견줘, 빠뜨린 함수나 없는 함수를 화면에 알린다.
  - 행(`GuideFunction`)에는 한 줄 설명, 파라미터(`GuideParam`), 반환값(`GuideReturn`), 함께 보기(`GuideSee`)를 둔다. 길게 설명할 동작(읽는 규칙, 주의할 입력 등)은 예제 카드의 설명에 쓴다. 표 칸이 길어지면 읽기 어렵기 때문이다.
  - 입력에 따른 결과는 예제 카드 안의 `GuideCase`로 둔다. 결과는 함수를 실제로 불러 확인한 값을 쓴다. 손으로 계산한 값이 틀리면 개발자가 그대로 믿는다.
  - 설명은 소스의 JSDoc보다 자세히 쓴다. JSDoc은 편집기 툴팁에 보이므로 짧게 두고, 언제 쓰는지, 알아 둘 동작, 경계에 있는 입력의 결과는 가이드에 쓴다. 파라미터 이름과 설명이 바뀐 것은 화면이 잡지 못하므로 함수를 고칠 때 함께 맞춘다.
- Props 표의 모든 prop(`className` 포함)과 함수 표의 모든 함수에 그것을 실제로 쓰는 예제를 둔다. 표의 행은 `example`에 그 예제의 파일 이름을 적는다. 여러 예제가 쓰면 배열로 적는다. 이렇게 쓰세요 같은 예제가 아닌 곳을 가리키지 않는다. 개발자는 표에서 예제로 가서 코드를 복사해 쓰기 때문이다.
  - 표와 예제를 잇는 정보는 행의 `example` 한 곳에만 적는다. 예제 카드의 prop·함수 버튼은 자기를 가리키는 행에서 자동으로 만든다. `example`은 필수라 빠뜨리면 빌드가 실패한다.
  - 값을 골라 쓰는 prop(`size`, `variant`, `type` 등)이 값마다 화면 모양이 다르면, 그 prop이 가리키는 예제에서 모든 값을 나란히 보여준다. 기본값도 생략하지 않고 쓴다. 개발자가 값마다 어떻게 보이는지 비교해 고르기 때문이다. 동작만 다른 값(`trigger`, 버튼의 `type` 등)은 예외다.
- 화면 템플릿 화면은 `GuidePage` 안에 화면 구성(영역 표, 뼈대 코드) → 배치(PC·모바일) → 예제(`GuideExampleSection`) → 이렇게 쓰세요(`GuideUsageSection`) 순서로 둔다. 기준은 `TemplateList.tsx`다. 화면 종류에 따라 배치와 예제 사이에 구역을 더한다. (목록의 조회와 페이징의 흐름, 입력의 묶기)
  - 예제는 `Page`로 감싼 화면 하나를 그대로 담는다. 개발자가 예제를 복사해 새 화면을 시작하기 때문이다. 예제 파일명은 `Template` + 화면 종류 + 내용 + `Example`이다. (`TemplateListBasicExample.tsx`) 공통 컴포넌트의 예제(`FormBasicExample.tsx`)와 이름이 겹치지 않게 하기 위해서다.
  - 공통 컴포넌트, 화면 틀, 업무 화면의 규칙을 바꾸면 화면 템플릿의 예제도 그 규칙에 맞게 고친다.
- 가이드 컴포넌트(`src/features/guide/`의 `GuideXxx`)의 props를 바꾸거나 가이드 컴포넌트를 추가하면 같은 작업에서 가이드 컴포넌트 화면(`WritingComponent.tsx`)의 그 컴포넌트 구역(화면의 위치, props 표, 예제 `writing/example/component/`)도 고친다. 가이드를 쓰는 개발자는 이 화면을 보고 props를 고른다. 가이드 화면 그림(`GuideScreenPicture.tsx`)의 영역 번호를 바꾸면 가이드 작성법의 가이드 화면 구성 표와 위치 그림(`GuideScreenLocator`의 `no`)도 함께 고친다.
- Icon 화면의 아이콘 목록 데이터(`front/component/iconList.json`, 분류·태그·별칭·그림)는 `scripts/update-icon-list.ps1`이 Lucide 저장소에서 만든다. 손으로 고치지 않는다. `lucide-react` 버전을 올리면 이 스크립트를 다시 실행한다. `lucide-react` 패키지에는 분류와 태그가 없고, 아이콘마다 파일이 나뉘어 있어 목록이 `lucide-react`로 그리면 파일 요청이 2천 번 넘게 일어나기 때문이다.

## 네이밍 규칙

### 파일명

개발자는 폴더가 아니라 파일명을 보고 가져다 쓴다. 그래서 폴더로 구분되더라도 파일명에 종류를 나타내는 접미어를 붙인다.

| 종류                | 규칙           | 설명                                          | 예                                                           |
| ------------------- | -------------- | --------------------------------------------- | ------------------------------------------------------------ |
| 화면                | 없음           | 업무 이름 + 화면 이름                         | `UserList.tsx`, `UserDetail.tsx`, `UserEdit.tsx`             |
| 버튼                | 없음           |                                               | `Button.tsx`                                                 |
| 입력 요소           | 없음           |                                               | `Input.tsx`, `InputNumber.tsx`, `Select.tsx`, `Checkbox.tsx` |
| 창                  | 없음           |                                               | `Confirm.tsx`, `Alert.tsx`                                   |
| 화면 틀, 내비게이션 | 없음           | 부품 이름 그대로. `components/layout/`의 파일 | `Layout.tsx`, `Header.tsx`, `MenuTreePC.tsx`, `Page.tsx`     |
| 그 밖의 공통 UI     | 그 부품의 종류 |                                               | `SplitView.tsx`, `SaveBar.tsx`, `StatusBadge.tsx`            |
| 유틸                | 접미어 `Util`  |                                               | `menuUtil.ts`, `dateUtil.ts`                                 |
| API                 | 접미어 `Api`   |                                               | `userApi.ts`, `menuApi.ts`                                   |
| 타입                | 접미어 `Type`  |                                               | `userType.ts`, `pagingType.ts`                               |
| 팝업                | 접미어 `Popup` |                                               | `UserSelectPopup.tsx`                                        |
| 스토어              | 접미어 `Store` |                                               | `layoutStore.ts`, `menuTabStore.ts`                          |
| 훅                  | 접두어 `use`   |                                               | `useCurrentMenu.ts`                                          |

- 컴포넌트 파일(`.tsx`)은 PascalCase, 그 밖의 파일(`.ts`)은 camelCase다. (`UserList.tsx`, `userApi.ts`) 훅도 `.ts`라 소문자 `use`로 시작한다.
- 폴더명은 소문자로 시작한다. 일반 폴더는 kebab-case, 컴포넌트 폴더는 컴포넌트 이름을 camelCase로 쓴다. (`common/layerModal/`)
- 파일명의 대상은 단수형으로 쓴다. (`userApi.ts`) URL도 단수형이다.
- 아이콘만 있는 버튼을 따로 만들지 않는다. `Button`의 옵션으로 넣는다. 접미어가 없어 `Icon`과 이름이 겹치기 때문이다.
- 상수 파일에는 접미어를 붙이지 않는다. (`routes.ts`, `env.ts`)
- PC 전용, 모바일 전용으로 나눈 컴포넌트는 이름 끝에 대문자 `PC` / `MO`를 붙인다. (`LeftPC.tsx`, `MenuMO.tsx`) 반응형으로 한 파일이면 붙이지 않는다. (`Header.tsx`) 같은 기능의 PC·모바일 파일이 이름순으로 나란히 놓인다.

### 함수명

동사 + 역할로 짓는다. (메뉴 저장 → `saveMenu`)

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
| 다운로드  | `download` |                                                                         | `downloadUserExcel`               |
| 업로드    | `upload`   |                                                                         | `uploadUserExcel`                 |
| 스크롤    | `scroll`   |                                                                         | `scrollToTarget`                  |
| 복사      | `copy`     |                                                                         | `copyCode`                        |
| 실행      | `run`      |                                                                         | `runExample`                      |
| 대기      | `wait`     |                                                                         | `waitSample`                      |
| 경고      | `warn`     |                                                                         | `warnMissingScreenFile`           |
| 값 세팅   | `set`      |                                                                         | `setIsOpen`                       |

- 이벤트 props는 `on` + 이벤트 + 대상이다. (`onClickMenu`, `onChangePage`) 기본 이벤트(`onClick`, `onChange`) 뒤에 대상을 붙이는 모양이라 같은 이벤트끼리 모인다.
  - 컴포넌트에 그 이벤트가 하나뿐이라 무엇의 이벤트인지 분명하면 대상 없이 쓴다. (`TabGroup`의 탭 선택 → `onChange`)
  - 감싼 라이브러리의 이름(Radix의 `onOpenChange`)은 컴포넌트 안에서 넘기고, 우리 props는 이 규칙으로 짓는다. (`onChangeOpen`)
- 이벤트 처리 함수는 `handle` 뒤에 위 표의 동사가 오면 `handle` + 업무다. (`handleSave`, `handleAddRow`, `handleSelectUser`)
  - 표의 동사가 아닌 대상(`Tab`, `Window`, `Keyword`)이면 `handle` + 이벤트 + 대상이다. (`handleClickTab`, `handleScrollWindow`, `handleChangeKeyword`)
  - 같은 대상에 이벤트가 여럿이면 `handle` + 이벤트 + 대상이다. (`handlePointerDownResize`, `handleKeyDownResize`)
  - 대상이 없으면 `handle` + 이벤트다. (`handleChange`, `handleBlur`)
- Claude가 `src/` 파일을 고치면 훅(`.claude/hooks/check-front-rule.mjs`)이 이벤트가 대상 뒤에 있는 이름(`handleSaveClick`, `onPageChange`)을 찾아 알린다.
- `do`, `process`, `proc`, `manage`, `exec`는 쓰지 않는다. 무슨 일을 하는지 알 수 없다.
- 예외: 어디서든 호출하는 공통 알림 함수는 `alertLayer()`, `confirmLayer()`, `popupLayer()`, `toast()`, `loadingbar()`로 쓴다. `open` 동사 규칙에 맞춰 바꾸지 않는다.
- 예외: 동작을 막는 함수는 표에 없어도 `prevent`로 쓴다. (`preventClose`) 브라우저의 `event.preventDefault()`와 같은 말이다.
- 예외: 오늘 날짜(`yyyyMMdd`)를 구하는 함수는 `today()`로 쓴다. 같은 스코프에 오늘 값을 담는 변수가 필요하면 `todayValue`로 쓴다.

### 변수명

- 테이블 컬럼에 해당하는 값은 컬럼명을 camelCase로 바꿔 그대로 쓴다. (`reg_dtm` → `regDtm`)
  - 타입 필드, 폼 필드, 조회조건, API 요청·응답에 같은 이름을 쓴다.
  - 프론트에서 다른 이름이나 다른 형태로 바꾸지 않는다. (`useYn`을 `isUsed`로 바꾸지 않는다)
- 줄임말을 써도 된다. 같은 단어는 항상 같은 줄임말로 쓴다. 아래 표에 없는 줄임말을 쓰게 되면 표에 추가한다.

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
| 등록 / 수정 | `reg` / `mod` | `regDtm`, `modDtm`             |
| PC / 모바일 | `PC` / `MO`   | `LeftPC`, `MenuMO`             |

- 예외: `today`, `birthday`는 그대로 쓴다. (`todayDt`, `birthDt`로 쓰지 않는다)
- 예외: 공통 응답의 페이징 전체 건수는 `total`로 쓴다. (`paging.total`) 백엔드와 정한 이름이다.
- 컬럼에 없는 값(화면 상태, 계산 결과)은 아래를 따른다.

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
| API 응답의 데이터   | `data` 대신 이름을 붙여서 받는다                                                               |                                                     | `const { data: userList } = ...` |

- 불리언의 `is` / `has` / `can` / `should`는 변수와 함수에만 붙인다. 컴포넌트 props와 함수의 옵션은 넘기는 설정값이므로 HTML 속성(`disabled`, `checked`)처럼 접두어 없이 쓴다. 컴포넌트 안에서도 받은 이름 그대로 쓴다.
  - export하지 않는 보조 컴포넌트의 props도 같다.
  - Claude가 `src/` 파일을 고치면 훅(`.claude/hooks/check-front-rule.mjs`)이 이름이 `Props`·`Options`로 끝나는 타입에서 접두어가 붙은 필드를 찾아 알린다.

### 타입명

타입 이름은 PascalCase이고, 아래 접미어 중 하나로 끝난다. `I`·`T` 접두사를 붙이지 않는다.

| 접미어    | 붙이는 곳         | 설명                                            | 예                                         |
| --------- | ----------------- | ----------------------------------------------- | ------------------------------------------ |
| `Props`   | 컴포넌트의 props  |                                                 | `ButtonProps`, `PopupLayerProps`           |
| `Options` | 함수의 옵션 인자  |                                                 | `AlertLayerOptions`, `ApiOptions`          |
| `State`   | store의 상태      |                                                 | `LayerModalState`, `LoadingBarState`       |
| `Type`    | 그 밖의 모든 타입 | props·옵션 인자·store 상태가 아니면 모두 `Type` | `UserType`, `PagingType`, `ButtonSizeType` |

- 판단하지 않고 쓰이는 곳으로 정한다. props, 함수의 옵션 인자, store 상태가 아니면 모두 `Type`이다. 이름만 보고 타입인지 알 수 있고, 컴포넌트와 이름이 겹치지 않는다. (`Paging` 컴포넌트 ↔ `PagingType`)
- 속성 값의 타입은 대상 + 속성 이름 + `Type`이다. (`size` → `ButtonSizeType`) 속성 이름이 `type`이어도 그대로 붙인다. (`LayerTypeType`)
- 제네릭의 타입 매개변수(`T`, `TData`)는 해당하지 않는다.
- 예외: 라이브러리가 정한 이름으로 확장하는 타입 (`vite-env.d.ts`의 `ImportMetaEnv`)
- Claude가 `src/` 파일을 고치면 훅(`.claude/hooks/check-front-rule.mjs`)이 접미어가 없는 타입 이름을 찾아 알린다.

### 그 밖의 이름

| 대상        | 규칙                                                 | 설명                                            | 예                                  |
| ----------- | ---------------------------------------------------- | ----------------------------------------------- | ----------------------------------- |
| 컴포넌트    | PascalCase                                           |                                                 | `Button`, `UserList`                |
| 타입        | PascalCase + 접미어                                  | 위 "타입명"                                     | `ButtonProps`, `UserType`           |
| 상수        | UPPER_SNAKE_CASE                                     |                                                 | `MAX_MENU_DEPTH`                    |
| store 훅    | `useXxxStore`                                        |                                                 | `useLayoutStore`                    |
| export      | 페이지는 `export default`, 나머지는 이름 붙여 export | 컴포넌트도 이름 붙여 export. 🔧 린트가 검사     | `export function Button`            |
| 디자인 토큰 | 종류를 접두사로                                      | `--color-`, `--radius-`, `--shadow-`, `--size-` | `--color-primary`, `--size-sidebar` |

## 코드 규칙

아래 규칙 중 표시(🔧)한 것은 린트(`.oxlintrc.json`)가 에러로 검사한다. 새 규칙을 정할 때 린트로 검사할 수 있으면 `.oxlintrc.json`에도 추가한다.

- 🔧 import는 상대 경로(`./`, `../`) 대신 `@/` 별칭을 쓴다. (`@/` = `src/`)
- 고정 화면(홈 등)의 경로는 문자열로 흩어 쓰지 않고 `src/router/routes.ts`의 `ROUTES`를 쓴다. 업무 화면의 경로는 메뉴 데이터에 있으므로 `ROUTES`에 넣지 않는다.
- 환경 분기는 `src/constants/env.ts`의 `IS_LOCAL`, `IS_DEV`, `IS_PROD`를 쓴다.
- 🔧 API 호출은 `src/api/axios.ts`의 `axios`를 거친다. axios 라이브러리와 `fetch`를 직접 쓰지 않는다. (아래 "API 호출")
- 🔧 이름이 있는 함수는 `function`으로 선언한다. 컴포넌트, 최상위 함수, 컴포넌트 안의 핸들러가 모두 해당한다. 화살표 함수는 다른 함수에 바로 넘기는 콜백에만 쓴다. (`userList.map((user) => ...)`)

### 코드 수준

- 5년차 프론트 개발자가 설명 없이 읽고 고칠 수 있는 수준으로 쓴다.
- 짧은 코드보다 읽히는 코드를 고른다. 한 줄에 여러 일을 넣지 않고, 중간 결과에 이름을 붙인다.
- 중첩 삼항(🔧), 복잡한 제네릭·조건부 타입, 여러 단계로 이어지는 `reduce`, 과한 추상화(고차 함수, 커스텀 훅 겹치기)는 쓰지 않는다. 꼭 필요하면 왜 필요한지 주석으로 남긴다.
- 조건이 길면 변수로 빼서 이름을 붙인다. (`const isEditable = ...`)

### 주석

- 주석은 JSDoc(`/** ... */`)으로, 한국어로 쓴다.
- 모든 파일(`.ts`, `.tsx`, `.css`)의 맨 위에 파일 주석을 단다. import보다 위다. 이 파일이 무엇인지 쓴다.
- 문장 끝: 파일 주석과 함수 주석은 문장으로 쓴다. (`~한다`) 그 밖의 주석(상수, 타입, 필드, `//`, `{/* */}`, CSS)은 명사형으로 끝낸다. (`~함`, `~음`, `~ 여부`)
- 대상: 파일에서 export하는 것(컴포넌트, 함수, 훅, 상수, 타입)과 파일 안의 함수. 타입과 props는 필드마다 단다.
- 배치: 주석은 대상 바로 윗줄에 달고, 주석이 달린 항목(필드, 상수, 객체 속성) 사이에는 빈 줄을 하나 둔다. 주석과 코드가 빈틈없이 번갈아 나오면 항목 이름이 눈에 들어오지 않기 때문이다.
  - JSX도 같다. 주석이 달린 요소는 앞뒤의 형제 요소와 빈 줄 하나로 띄운다. 부모 태그 바로 안쪽(여는 태그 다음, 닫는 태그 앞)은 띄우지 않는다.
  - 예외: `oxlint-disable-next-line` 주석은 대상 요소에 붙인다. 사이에 빈 줄을 두면 린트 예외가 적용되지 않는다.
  - Claude가 `src/`의 `.tsx` 파일을 고치면 훅(`.claude/hooks/check-front-rule.mjs`)이 형제 요소와 붙은 줄을 찾아 알린다.
- 같은 줄 끝 주석(`variant?: ButtonVariantType; // 모양`)은 쓰지 않는다. VS Code가 툴팁으로 보여주지 않는다.
- 한 줄에 설명을 마침표로 이어 써서 80칸을 넘으면 여러 줄로 나눈다. 첫 줄에 요약을 마침표로 끝내 쓰고, 빈 줄 뒤에 자세한 설명을 쓴다.

```ts
type ButtonProps = ComponentProps<"button"> & {
  /** 모양. 기본 `line` */
  variant?: ButtonVariantType;

  /**
   * 글자 앞에 둘 Lucide 아이콘 이름 (예: `plus`).
   *
   * 글자 없이 아이콘만 두면 정사각형이 되고, `aria-label` 필수
   */
  icon?: string;
};
```

- 함수는 한 줄 설명 뒤에 `@param`, `@returns`, 에러를 던지면 `@throws`를 쓴다. 타입은 TypeScript가 알려주므로 JSDoc에 다시 쓰지 않는다. (`@param {string} path` ✕ → `@param path` ○)
- 파라미터나 반환값이 객체·배열이면 항목마다 주석을 단다.
  - 파라미터: 객체는 `@param options.id`, 배열은 `@param menuList[].path` 형식으로 한 줄씩 쓴다.
  - 반환값: `@returns` 설명 아래에 ``- `menuId`: 메뉴 id`` 형식으로 한 줄씩 쓴다.
  - 키를 정하지 않은 객체(`Record<string, string>`)는 키와 값이 무엇인지 쓴다.
  - 직접 정의한 타입은 모든 항목을 쓴다. 브라우저·라이브러리 타입(`Event`, `RequestInit` 등)은 그 함수가 쓰는 항목만 쓴다.
- 코드 중간에는 `//` 주석을 단다. **조건문(`if`, 삼항, `&&` 렌더링, `switch`)에는 반드시 단다.** 무엇을 검사하는지가 아니라 왜 갈라지는지, 어떤 경우인지를 쓴다.
- 그 밖에 이유를 알기 어려운 값, 순서가 중요한 코드, 우회 처리에도 단다.
- 코드를 그대로 읽은 주석은 쓰지 않는다. (`// i를 1 증가`)
- JSX 안에서는 `{/* ... */}`를 쓴다.

```ts
/**
 * 메뉴 목록에서 원하는 메뉴를 찾는 함수를 제공한다.
 */
import { ROUTES } from "@/router/routes";

/** 메뉴 트리의 최대 깊이 */
const MAX_MENU_DEPTH = 5;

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

## 스타일

- 스타일은 Tailwind 클래스로 쓴다. CSS 모듈(`*.module.css`)은 쓰지 않는다.
- 설정 파일(`tailwind.config.js`)은 없다. `src/styles/global.css`가 Tailwind를 불러오고, `src/styles/theme.css`의 `@theme`에 디자인 토큰을 둔다.
- 색은 `theme.css`의 토큰으로 쓴다. (`bg-primary`, `border-border`) 임의의 값(`bg-[#2563eb]`)을 클래스에 직접 쓰지 않는다. 필요한 색이 없으면 토큰을 추가한다.
- 간격, 둥근 모서리, 글자 크기는 Tailwind 기본값을 쓴다. (`p-4` = 16px) 기본값에 없는 값이 필요할 때만 토큰을 추가한다.
- CSS 파일은 Tailwind로 표현하기 어려운 경우에만 쓴다. (복잡한 애니메이션, 외부 라이브러리 스타일 덮어쓰기) `src/styles/`에 두고 `global.css`에서 불러온다.
- 전역 규칙은 `@layer base` 안에 쓴다. 레이어 밖에 쓴 규칙은 Tailwind 클래스보다 우선해서, 클래스를 붙여도 바뀌지 않는다.
- 기본 초기화는 Tailwind의 preflight를 쓴다. `reset.css`를 따로 만들지 않는다. preflight는 제목(`h1`~`h6`)의 크기와 굵기도 없애므로 제목에는 클래스를 붙인다.
- 같은 클래스 묶음이 여러 곳에서 반복되면 `@apply`로 묶지 않고 컴포넌트로 만든다.
- 공통 컴포넌트에 넘기는 `className`은 배치(바깥 여백, 너비, 정렬)에만 쓴다. 크기와 색 같은 모양은 props(`variant`, `size`)로 고른다. 컴포넌트 안의 기본 클래스와 같은 속성을 `className`으로 다시 지정하면 어느 쪽이 적용될지 보장되지 않는다.
- 조건에 따라 클래스를 붙일 때는 템플릿 문자열을 쓴다. (`` `cursor-pointer ${isSelected ? "bg-primary-soft" : ""}` ``)
- 아이콘은 `Icon` 컴포넌트에 이름을 넘겨 그린다. (`<Icon name="trash" />`) 이름은 가이드의 Icon 화면 아이콘 목록에서 고른다. Lucide의 예전 이름(별칭, `trash-2` 등)은 다음 버전에서 빠질 수 있으므로 쓰지 않는다.
- 작업 버튼(조회, 추가, 수정, 삭제, 행 추가, 행 삭제, 저장, 취소, 초기화, 복원, 다운로드, 업로드)은 `Button`에 `action`을 주고 아이콘, 색, 모양(`variant`)을 따로 넘기지 않는다. `action`이 기본 아이콘, 톤(기본·강조·위험), 모양을 정하므로 같은 작업의 버튼이 어느 화면에서나 같아진다. 기본과 다르게 해야 할 때만 `icon`(`null`이면 아이콘 없음)이나 `variant`를 준다. (확인창의 채운 삭제 버튼, 목록 행의 `ghost` 버튼)
- 공통 컴포넌트의 크기 props는 모두 같은 방식으로 받는다.
  - `size`는 단계 `xs` / `sm` / `md` / `lg` / `xl`이다. 기본은 `md`다. (알림·확인창과 업무 팝업은 기본이 없고, 없으면 내용에 맞춤) 컴포넌트에 꼭 필요한 단계만 더한다. (업무 팝업의 `full`)
  - 단계에 없는 크기는 `width`(·`height`)로 지정한다. 숫자는 px이고, 지정하면 `size`보다 우선한다.
  - 정사각형인 컴포넌트(`Icon`)는 `width`만 받고 높이도 그 값을 따른다.
  - 새 공통 컴포넌트에 크기 props를 둘 때도 이 방식을 따른다.

## 일관성

원칙은 루트 `.claude/CLAUDE.md`의 "일관성"에 있다. 프론트에서는 아래처럼 적용한다.

- 화면은 패턴으로 나눈다. (목록, 상세, 등록·수정, 좌우 분할 등) 같은 패턴의 화면은 아래가 모두 같아야 한다.
  - 업무 폴더 안의 파일 구성과 파일명
  - 화면 구성(영역의 종류와 순서)과 쓰는 공통 컴포넌트
  - 컴포넌트 안의 코드 순서
  - 함수명, 변수명, 타입명. 대상 이름만 다르다. (`getUserList` ↔ `getRoleList`)
  - 조회, 저장, 삭제, 로딩, 에러, 빈 목록을 처리하는 방식
- 새 화면을 만들 때는 같은 패턴의 기존 화면을 찾아 그 구조를 그대로 옮기고 대상만 바꾼다.
- 화면마다 같은 코드가 반복되면 공통 컴포넌트나 훅으로 뺀다. 화면마다 조금씩 다르게 복사해 두지 않는다.
- `xxxApi.ts`, `xxxStore.ts`, `xxxType.ts`도 같은 종류끼리 구성과 순서가 같아야 한다.
- 네이밍 규칙의 표에 없는 이름이 필요하면 임의로 짓지 않고, 표에 추가한 뒤 쓴다.

## 상태 관리

- TanStack Query 같은 서버 상태 라이브러리는 쓰지 않는다. 캐시가 없으므로 화면은 필요할 때마다 서버에서 새로 받는다.
- `xxxApi.ts`에는 API 함수만 둔다. 함수는 응답 전체를 돌려주고, 저장 뒤 목록을 다시 받는 것 같은 흐름은 화면에서 정한다.
- 화면에서만 쓰는 값(그 화면이 조회한 서버 데이터 포함)은 `useState`를 쓴다. 여러 화면이 공유해야 할 때만 Zustand store를 만든다.
- 여러 부품이 함께 쓰고 앱을 쓰는 동안 거의 바뀌지 않는 서버 데이터는 store에 받아 둔다. (지금은 메뉴: `components/layout/menuStore.ts`의 `loadMenuList()`, 나중에 공통코드 후보)
  - 그 데이터에서 찾는 함수도 같은 store 파일에 둔다. (`findMenu()`, `findScreenMenu()` 등)
  - 받아 넣는 함수는 `load` + 대상이다. 그 데이터를 바꾼 화면은 저장한 뒤 이 함수를 다시 부른다.
  - 그 밖의 서버 데이터를 store에 넣으려면 먼저 사용자와 의논한다.

## API 호출

- 호출 흐름은 화면 → `xxxApi.ts`(예: `userApi.ts`) → `axios`다. 화면에서 `axios`를 직접 부르지 않고 `xxxApi.ts`의 함수를 쓴다.
- 호출은 `axios.get`, `axios.post`, `axios.put`, `axios.delete`이고 인자는 모두 `(url, data, options)`다. `data`는 `get`이면 쿼리스트링, 나머지는 본문으로 간다.
- 결과는 `await` 또는 `.then()`으로 받는다. 콜백 옵션은 두지 않는다.
- 반환값은 응답 전체다. (`resCd`, `resMsg`, `success`, `data`, `paging`) `xxxApi.ts`의 함수도 응답 전체를 돌려준다.
- `options`는 axios 옵션에 아래 공통 옵션을 더한 것이다.

| 옵션             | 기본   | 내용                                                                                                                                                                       |
| ---------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `loading`        | `true` | 요청하는 동안 화면을 잠그는 로딩 표시                                                                                                                                      |
| `loadingMessage` | 없음   | 로딩 스피너 아래에 보여줄 문구. 오래 걸리는 요청에 씀                                                                                                                      |
| `error`          | `true` | 공통 에러 처리. `false`면 알림 없이 실패 응답을 돌려줌                                                                                                                     |
| `paging`         | 없음   | 목록 조회의 페이징 정보(`PagingType`). 응답의 `paging`을 그대로 넘겨도 됨. `pageNo`, `pageSize`, `pageGroupSize`를 본문의 `_paging`으로 보냄. 빠진 값은 1, 10, 10으로 채움 |
| `timeout`        | 5분    | axios 옵션. 오래 걸리는 요청만 늘림                                                                                                                                        |

- 공통 에러 처리: HTTP 에러, 서버에 닿지 못함, 시간 초과, `success: false`이면 알림을 띄우고 에러(`ApiStopError`)를 던져 이후 처리를 멈춘다. 이 에러는 브라우저 콘솔에 찍히지 않으므로 화면에서 `try/catch`로 감싸지 않는다.
- 콘솔 기록: HTTP 에러와 공통 응답 모양이 아닌 응답은 원인을 찾을 수 있게 요청(메서드, URL, 상태)과 서버 본문을 콘솔에 남긴다. 업무 에러(`success: false`)는 남기지 않는다.
- 실패를 화면에서 직접 처리할 때만 `error: false`를 주고 `if (!res.success)`로 나눈다. 이때 HTTP 에러 등도 `success: false` 응답으로 바뀌어 온다. 실패면 `data`가 `null`이지만 타입은 `T`라 편집기가 알려주지 않으므로, `success`를 확인하기 전에 `data`를 쓰지 않는다.
- 목록 조회는 `post`로 하고 페이징은 `options.paging`으로 넘긴다. 조회 조건(`data`)에 페이징 값을 넣지 않는다. `get`에 `paging`을 넘기면 에러가 난다.
- `_`로 시작하는 본문 항목(`_paging`)은 공통이 붙이는 값이다. 업무 항목은 컬럼명을 camelCase로 바꾼 것이라 `_`로 시작하지 않으므로 겹치지 않는다.
- 실패한 요청은 다시 시도하지 않는다. 다시 시도하면 알림이 두 번 뜬다.
- 백엔드와의 약속
  - 모든 응답은 공통 응답 모양(`resCd`, `resMsg`, `success`, `data`, `paging`)으로 보낸다. 본문이 없는 응답(204)도 쓰지 않는다.
  - 업무 에러는 HTTP 200 + `success: false`로 보낸다. HTTP 4xx·5xx는 브라우저가 콘솔에 직접 찍는 한 줄을 코드로 막을 수 없다.
  - 목록 조회의 페이징 정보는 본문의 `_paging`(`pageNo`, `pageSize`, `pageGroupSize`)으로 받는다. 응답의 `paging`에는 받은 세 값을 그대로 돌려주고 전체 건수 `total`을 채운다.
- 아직 정하지 않은 것: 인증 정보를 붙이는 방법(요청 인터셉터에 자리만 있음), 401일 때 로그인 화면으로 보내기

## URL 규칙

- URL은 `/<그룹>/<업무>/<화면>`으로 쓴다. 기본은 메뉴 구조를 따른다. (시스템 설정 > 사용자 설정 > 사용자 목록 → `/system/user/list`) 항상 같지는 않다.
- 소문자, 단수형으로 쓰고, 여러 단어는 kebab-case로 잇는다. (`/system/code-group/list`)
- 번호 같은 값을 URL에 넣지 않는다. (경로 `/system/user/detail/15` ✕, 쿼리 `?userNo=15` ✕) 값은 `state`로 넘긴다. (아래 "화면 이동")
- 라우트는 `src/router/AutoRouter.tsx`가 메뉴 데이터로 자동으로 만든다. 메뉴 데이터에 있는 화면만 라우트가 된다. 새 화면은 메뉴 데이터에 화면을 넣고 화면 파일을 만들면 연결된다.
- 화면 파일은 URL에서 찾는다. 메뉴 데이터의 화면에 `component`가 있으면 추론하지 않고 그 파일을 쓴다. `component`는 URL과 파일 위치가 다른 예외에만 적는다.
  - `component`는 `src` 아래 경로를 확장자까지 쓴다. (`"features/system/user/UserList.tsx"`)
  - 마지막 구간을 뺀 나머지는 폴더가 된다.
  - 파일명은 끝에서 두 번째 구간(업무)과 마지막 구간(화면)을 PascalCase로 붙인다. 메뉴가 깊어져도 파일명 길이는 같다.

  | URL                         | 파일                                                 |
  | --------------------------- | ---------------------------------------------------- |
  | `/system/user/list`         | `src/features/system/user/UserList.tsx`              |
  | `/system/auth/role/list`    | `src/features/system/auth/role/RoleList.tsx`         |
  | `/system/code-group/detail` | `src/features/system/code-group/CodeGroupDetail.tsx` |

- 메뉴를 누르면(사이드바, 전체 메뉴, 빠른 이동) 그 메뉴의 대표 화면(`primary: "Y"`)이 열린다.
  - 대표 화면은 메뉴의 화면 목록(`screens`)에 1개여야 한다. 메뉴·화면을 등록할 때 지킨다.
  - 대표 화면이 없으면 첫 번째 화면을 연다. 여러 개면 그중 첫 번째를 연다.
- 같은 URL이 메뉴 데이터에 여러 번 나오면 모두 `component`가 없거나 모두 같은 `component`여야 한다. 메뉴·화면을 등록할 때 지킨다. 라우터는 검사하지 않고 라우트를 한 번만 만든다.
- 메뉴에 없는 화면(홈, 404)은 추론하지 않고 라우터에 직접 연결한다.
- 에러 화면

  | 경우                             | 화면                                                                                                                                      |
  | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
  | 메뉴 데이터에 없는 URL           | 404 (`features/error/NotFound.tsx`)                                                                                                       |
  | 메뉴 데이터에는 있는데 파일 없음 | 화면 파일 없음 (`features/error/ComponentNotFound.tsx`). 로컬·개발에서는 URL과 찾은 파일 경로를 보여주고 콘솔에도 경고한다. 운영은 안내만 |

- 에러 화면은 모두 `features/error/ErrorScreen.tsx`의 틀(아이콘, 에러 이름, 제목, 설명, 홈으로 가기 버튼)에 문구만 넘겨 그린다. 새 에러 화면도 이 틀을 쓴다.
- 메뉴 데이터가 오기 전에는 아무것도 그리지 않는다. 빈 메뉴로 라우트를 만들면 주소를 직접 입력하거나 새로고침할 때 404가 잠깐 뜨기 때문이다.
- 화면 구간의 단어(`list`, `detail`, `edit`, `new`)는 첫 업무 화면을 만들 때 정한다.

## 화면 틀

- 화면 모드는 폭으로 나눈다. 1024px 이상은 PC, 1023px 이하는 모바일(태블릿 포함)이다. Tailwind의 `lg:`가 PC다.
  - 모양은 `lg:` 클래스로 나눈다. 스크립트로 나눠야 할 때만 `useDevice()`(`src/hooks/useDevice.ts`)의 `isPC`·`isMobile`을 쓴다. `useLayoutStore`의 `isMobile`을 직접 읽거나 `matchMedia`를 쓰지 않는다. 판단 기준을 바꿀 때 `useDevice`만 고치게 하기 위해서다.
  - 부정형(`!isPC`, `!isMobile`)으로 쓰지 않고 맞는 쪽 이름을 쓴다. 둘은 서로 반대 값이다.
  - effect 안에서 화면 모드를 읽어야 하면 컴포넌트 맨 위에서 `useDevice()`로 받고 `useEffectEvent`로 읽는다. (`Layout.tsx`) 의존성에 넣으면 화면 모드가 바뀔 때마다 effect가 다시 돈다.
  - PC 기준 폭은 `theme.css`의 `--breakpoint-lg` 한 곳에 있다. `lg:` 클래스와 `useDevice`(`layoutStore`)가 이 값을 함께 쓴다.
  - 가이드 예제의 모바일 미리보기 상자는 PC 화면 안에 있어 창 폭으로는 모바일인지 알 수 없다. `useDevice()`와 화면 폭 클래스(`global.css`)만 이 상자를 모바일로 본다.
  - Claude가 `src/` 파일을 고치면 훅(`.claude/hooks/check-front-rule.mjs`)이 `useDevice` 밖에서 화면 모드를 직접 읽는 줄을 찾아 알린다.
  - PC: 왼쪽 메뉴(`LeftPC`) + 오른쪽(`Header`, 열린 메뉴 탭 `MenuTabPC`, 화면)
  - 모바일: `Header` + 화면 + 하단 탭바(`BottomMO`), 전체 메뉴(`MenuMO`)
  - 모바일은 스크롤을 200px 넘게 내린 상태에서 스크롤하는 동안 하단 탭바 오른쪽 위에 맨 위로 버튼(`ScrollTopMO`)이 나타나고, 스크롤을 멈추고 2초가 지나면 사라진다.
- 대시보드(`/`, `features/home/Home.tsx`)는 메인 화면이다. 메뉴가 아니므로 메뉴 데이터와 메뉴(왼쪽 메뉴, 전체 메뉴)에 넣지 않는다.
  - 로고를 누르거나, 대시보드 탭(PC)·하단 탭바의 홈(모바일)을 눌러 간다.
  - 로그인 기능이 생기면 로그인한 뒤 처음 보는 화면이다.
- 메뉴는 최대 5단계다. 넘는 메뉴는 받을 때 버리고 콘솔에 에러를 남긴다. (`components/layout/menuStore.ts`)
- 열린 메뉴 탭 (PC)
  - 메뉴 하나가 탭 하나다. 같은 메뉴 안의 화면 이동(목록 → 상세)은 그 탭 안에서 일어나고, 탭 이름은 메뉴 이름이다.
  - 탭을 옮겨 다녀도 각 탭의 화면 상태(입력값 포함)가 남는다. 메뉴를 누르면 그 탭의 화면을 새로 그린다.
  - 스크롤은 모든 탭이 페이지(`window`) 하나를 같이 쓴다. 그래서 탭을 떠날 때의 위치를 `menuTabStore`에 적어 두고, 탭으로 돌아오면 그 위치로 되돌린다. 메뉴를 누르거나 같은 탭 안에서 화면을 옮기면 맨 위로 간다. 화면은 스크롤 위치를 직접 다루지 않는다.
  - 새로고침해도 열린 탭과 각 탭의 주소·`state`가 남는다. 입력 중이던 값은 남지 않는다.
  - 주소를 직접 입력해 들어오면(새로고침 제외) 그 주소의 탭 하나만 연다.
  - 같은 URL이 두 메뉴에 있으면, 메뉴를 눌렀을 때는 누른 메뉴의 탭이, 주소로 들어왔을 때는 첫 번째 메뉴의 탭이 열린다.
  - 탭 개수는 제한하지 않는다. 우클릭하면 왼쪽 탭 닫기, 오른쪽 탭 닫기, 전체 닫기가 나온다. 대시보드(홈) 탭은 맨 앞에 고정되고 닫히지 않는다.
- 모바일은 탭 없이 지금 화면 하나만 둔다. 다른 메뉴로 가면 이전 화면 상태는 남지 않는다.
- 화면을 옮기면 열린 레이어(알림·확인창, 업무 팝업)를 모두 닫는다.
- 업무 화면은 전체를 `Page`(`components/layout/Page.tsx`)로 감싼다. `Page`가 머리말(`PageHeader`)을 그리고, 내용 사이 간격과 아래 버튼 줄을 정한다. 화면은 영역 사이 간격이나 버튼 줄을 클래스로 만들지 않는다. 간격과 모양을 바꿀 때 `Page`만 고치게 하기 위해서다. 홈과 에러 화면에는 쓰지 않는다.
  - 머리말의 제목과 설명은 메뉴 데이터에서 그린다. 설명은 제목 아래에 펼쳐 두지 않고, 제목 옆 도움말 아이콘을 누르면 툴팁으로 보여준다. 화면 위쪽을 내용에 쓰기 위해서다. 설명이 없는 화면은 아이콘도 없다.
  - 화면 전체에 대한 동작이나 다른 화면으로 가는 버튼(등록, 엑셀 다운로드)은 `buttons`, 입력한 값을 처리하는 버튼(취소, 저장)은 `footerButtons`로 넘긴다. 둘 다 `Grid`의 `buttons`와 같은 모양의 배열이다. `footerButtons`는 화면 아래에 고정된다. (모바일은 하단 탭바 위)
  - 화면 종류별 구성(목록, 입력)은 프론트 가이드의 화면 템플릿을 따른다. 새 화면은 그 예제를 복사해 대상만 바꾼다.
  - `PageHeader`는 `Page`와 가이드 화면 틀(`GuidePage`) 안에서만 쓴다. 아직 `PageHeader`를 직접 쓰는 업무 화면(`system/user/`)은 todo 007에서 바꾼다.
- 코드에 메뉴 id를 적지 않는다. id는 DB가 만드는 값이라 로컬·개발·운영마다 다르다. 다른 메뉴로 갈 때도 URL로 이동한다.

### 화면 이동

- 같은 메뉴든 다른 메뉴든 `navigate(url, { state })`로 이동한다. 화면 틀이 URL로 메뉴를 찾아 탭을 정한다.
- 다음 화면에 넘길 값은 `state`에 넣고, 받는 화면은 `useLocation().state`로 꺼낸다. 받는 값의 타입은 업무 타입 파일에 `화면 이름 + StateType`으로 둔다. (`UserDetailStateType`)
- `state`에는 번호·문자열 같은 단순 값만 넣는다. 탭과 함께 sessionStorage에 저장되므로 함수, `Date` 객체 등은 새로고침 뒤 되살아나지 않는다.
- 넘겨받을 값 없이 들어오면(주소 직접 입력, 북마크) `InvalidAccess`(`features/error/InvalidAccess.tsx`)를 그린다. 목록으로 보내지 않는다. 돌아갈 곳과 그 URL을 알 수 없기 때문이다.

## 디자인

- 관리자 화면 디자인은 `work/001. 관리자시안/`의 시안으로 확정했다. 화면을 만들 때 이 시안을 기준으로 한다.
  - 화면 구성과 결정 배경은 그 폴더의 `README.md`에 있다. 화면 틀의 규칙은 이 파일의 "화면 틀"이 기준이고, README와 다르면 이 파일을 따른다.
  - `styles.css`의 디자인 토큰은 `src/styles/theme.css`의 `@theme`으로 옮겨 쓴다. 시안의 CSS 규칙은 그대로 가져오지 않고 Tailwind 클래스로 옮긴다.
  - `work/bak/`의 다른 시안은 참고하지 않는다.
- `work/`는 워크스페이스 저장소(`aws`)에 들어 있다. 시안이 없으면 워크스페이스 저장소를 받는다.
- 소스 주석에는 시안을 언급하지 않는다. (`시안의 btn-primary`, `work/001. 관리자시안` 등) 시안은 참고용이고 나중에 없어지므로, 주석에는 그 값이 무엇인지만 쓴다.
  - Claude가 `src/` 파일을 고치면 훅(`.claude/hooks/check-front-rule.mjs`)이 `시안`, `work/001` 같은 말이 있는지 검사하고, 있으면 그 줄을 알려 고치게 한다.

## 아직 결정되지 않은 것

아래는 사용자가 결정을 보류했다. 임의로 정해서 구현하지 말고, 필요해지면 먼저 묻는다.

- 유틸·API·상수를 파일명으로 묶어 쓸지 (`menuUtil.findMenuByPath()`), 함수만 가져와 쓸지 (`findMenuByPath()`)
- DB 컬럼 표준이 있는지. 있으면 줄임말 표를 거기에 맞춘다.
- 용어집(회원을 `member`로 부를지 등)과 줄임말 표를 둘 곳. 백엔드와 같이 써야 해서 루트 지침이 후보다. 테이블명이 정해지면 용어를 그쪽에 맞춘다.
- 업무 화면이 화면에 들어올 때 데이터를 조회하는 방식 (`useEffect`에서 `xxxApi.ts` 함수를 부르고 `useState`에 담는 방식이 후보). 첫 업무 화면을 만들 때 정한다.
- 목록 조회조건을 어디에 저장할지 (URL 쿼리스트링 / history state / sessionStorage)
- data router(`createBrowserRouter`)로 전환할지. 이탈 경고(`useBlocker`)와 스크롤 복원에 필요하다.
- 등록 화면에서 입력 중 이탈할 때의 정책 (경고 / 임시 저장 복원)
- 개발·운영 백엔드 API 주소. 지금은 같은 도메인의 `/api`로 가정했다. (`.env.dev`, `.env.prod`의 TODO)
- 로컬 백엔드 포트. 지금은 `8080`으로 가정했다. (`.env.localhost`의 `API_PROXY_TARGET`)
