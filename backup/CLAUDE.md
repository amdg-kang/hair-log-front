# backup 지침

앱에서 뺀 소스를 원래 폴더 구조 그대로 옮겨 둔 곳이다. 빌드, 타입 검사, 린트에 포함되지 않으므로 고치지 않는다.
다시 쓰려면 같은 경로의 `src/`로 옮기고, 메뉴는 `src/temp/data/menu.ts`에 넣는다.
아래는 프론트 가이드를 앱에서 쓸 때의 규칙이다. 가이드를 되돌리면 `front/CLAUDE.md`로 옮긴다.

## 가이드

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
- Icon 화면의 아이콘 목록 데이터(`front/component/iconList.json`, 분류·태그·별칭·그림)는 Lucide 저장소에서 만든 것이다. 손으로 고치지 않는다. `lucide-react` 패키지에는 분류와 태그가 없고, 아이콘마다 파일이 나뉘어 있어 목록이 `lucide-react`로 그리면 파일 요청이 2천 번 넘게 일어나기 때문이다.
