/**
 * 프론트 가이드의 폴더 규칙 화면(`/guide/front/start/folder`)을 정의한다.
 *
 * 파일을 두는 곳, 업무 폴더, 공통 컴포넌트의 종류를 맞는 예·틀린 예와 함께 보여준다.
 */
import { Badge } from "@/components/common/Badge";
import { GuideCode } from "@/features/guide/GuideCode";
import {
  GuideDescription,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
import { GuideTable } from "@/features/guide/GuideTable";
import { GuideBad, GuideGood, GuideUsage } from "@/features/guide/GuideUsage";

/** 린트가 에러로 검사하는 규칙에 붙이는 표시 */
const LINT_BADGE = <Badge color="danger">린트</Badge>;

/** 업무 폴더의 구조 */
const FEATURE_TREE_CODE = `src/features/system/user/     ← URL /system/user/... 와 같은 구조
├─ UserList.tsx               /system/user/list 화면
├─ UserDetail.tsx             /system/user/detail 화면
├─ UserSelectPopup.tsx        이 업무의 팝업
├─ userApi.ts                 API 함수
└─ userType.ts                타입`;

/**
 * 폴더 규칙 가이드 화면을 그린다.
 */
export default function StartFolder() {
  return (
    <GuidePage>
      <GuideSection title="파일을 두는 곳">
        <GuideDescription>
          규칙의 원본은 <code>front/CLAUDE.md</code>입니다. 이 화면은 그
          요약입니다. 한 곳에서만 쓰는 코드를 미리 공통 폴더에 두지 않고, 두
          번째로 쓰는 곳이 생길 때 옮깁니다.
        </GuideDescription>

        <GuideTable title="파일을 두는 곳">
          <thead>
            <tr>
              <th scope="col">만들려는 것</th>
              <th scope="col">위치</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">업무의 화면, 컴포넌트, 팝업, API, 타입</th>
              <td>
                <>
                  업무 폴더 <code>src/features/&lt;그룹&gt;/&lt;업무&gt;/</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">메뉴에 없는 화면 (홈, 404)</th>
              <td>
                <>
                  <code>src/features/&lt;이름&gt;/</code> (
                  <code>home/Home.tsx</code>, <code>error/NotFound.tsx</code>)
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">프론트 가이드 화면</th>
              <td>
                <code>src/features/guide/</code>
              </td>
            </tr>
            <tr>
              <th scope="row">업무와 상관없는 공통 화면 부품</th>
              <td>
                <code>src/components/common/</code>
              </td>
            </tr>
            <tr>
              <th scope="row">폼 입력 (Input, Select, Checkbox 등)</th>
              <td>
                <code>src/components/common/form/</code>
              </td>
            </tr>
            <tr>
              <th scope="row">날짜 입력 (DatePicker, DateRangePicker)</th>
              <td>
                <code>src/components/common/calendar/</code>
              </td>
            </tr>
            <tr>
              <th scope="row">화면 틀, 내비게이션</th>
              <td>
                <>
                  <code>src/components/layout/</code> (업무 화면을 감싸는{" "}
                  <code>Page</code> 포함)
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">API 공통 설정</th>
              <td>
                <>
                  <code>src/api/</code> (<code>axios.ts</code>)
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">여러 곳이 공유하는 상태 (Zustand store)</th>
              <td>그 상태를 가진 기능의 폴더</td>
            </tr>
            <tr>
              <th scope="row">업무가 아닌 공통 타입</th>
              <td>
                <code>src/types/</code>
              </td>
            </tr>
            <tr>
              <th scope="row">여러 곳에서 쓰는 훅, 함수</th>
              <td>
                <>
                  <code>src/hooks/</code>, <code>src/utils/</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">자동 라우터, 고정 화면의 경로</th>
              <td>
                <>
                  <code>src/router/</code> (<code>AutoRouter.tsx</code>,{" "}
                  <code>routes.ts</code>)
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">상수</th>
              <td>
                <code>src/constants/</code>
              </td>
            </tr>
            <tr>
              <th scope="row">전역 CSS, 디자인 토큰</th>
              <td>
                <code>src/styles/</code>
              </td>
            </tr>
            <tr>
              <th scope="row">이미지, 폰트</th>
              <td>
                <code>src/assets/</code>
              </td>
            </tr>
            <tr>
              <th scope="row">백엔드가 생기기 전의 임시 데이터</th>
              <td>
                <>
                  <code>src/temp/data/</code>. 백엔드가 연결되면 지움
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted">
          <li>
            묶음 파일(<code>index.ts</code>)은 만들지 않습니다.
          </li>
          <li>
            함께 써야 의미가 있는 컴포넌트는 한 파일에 둡니다. (
            <code>Button</code>과 <code>ButtonGroup</code>) 그 파일 안에서만
            쓰는 보조 컴포넌트는 같은 파일에 두고 export하지 않습니다.
          </li>
          <li>
            store는 한 폴더에 모으지 않고 그 상태를 가진 기능의 폴더에 둡니다. (
            <code>src/store/</code>, <code>store/</code> 하위 폴더를 두지 않음)
          </li>
          <li>
            <code>src/utils/</code>에는 화면을 만들 때 가져다 쓰는 함수만
            둡니다. 화면 틀·라우터 안에서만 쓰는 함수는 그 파일 옆에 둡니다.
          </li>
          <li>
            유틸 파일은 다루는 값으로 나눕니다. 날짜는 <code>dateUtil</code>, 그
            밖의 형식이 정해진 값(숫자, 전화번호, 이메일, URL 등)을 보여주고
            검사하는 함수는 <code>formatUtil</code>, 일반 문자열 처리(조사 등)는{" "}
            <code>stringUtil</code>, 값 비교·정리는 <code>dataUtil</code>에
            둡니다. 새 형식의 값은 파일을 만들지 않고 <code>formatUtil</code>에
            더합니다.
          </li>
          <li>
            폼 입력이나 화면에서 형식을 검사할 때 정규식을 따로 쓰지 않고{" "}
            <code>formatUtil</code>의 <code>validateXxx</code>를 씁니다. 폼의
            공통 검사도 이 함수를 써서, 폼과 화면의 기준이 같습니다.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="업무 폴더">
        <GuideDescription>
          업무 하나의 파일은 모두 그 업무 폴더 한 곳에 둡니다. 폴더 구조는 URL과
          같고, 업무 폴더 안에 하위 폴더를 두지 않습니다.
        </GuideDescription>

        <GuideCode lang="text" title="업무 폴더">
          {FEATURE_TREE_CODE}
        </GuideCode>
        <GuideTable title="업무 폴더의 파일">
          <thead>
            <tr>
              <th scope="col">파일</th>
              <th scope="col">담는 것</th>
              <th scope="col">업무당 개수</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">UserList.tsx, UserDetail.tsx</th>
              <td>
                <>
                  화면 (URL 하나 = 파일 하나). <code>export default</code>
                </>
              </td>
              <td>화면 수만큼</td>
            </tr>
            <tr>
              <th scope="row">UserSearchForm.tsx, UserSelectPopup.tsx</th>
              <td>이 업무의 컴포넌트, 팝업</td>
              <td>필요한 만큼</td>
            </tr>
            <tr>
              <th scope="row">userApi.ts</th>
              <td>API 함수</td>
              <td>1개</td>
            </tr>
            <tr>
              <th scope="row">userType.ts</th>
              <td>API 요청·응답 타입, 화면끼리 공유하는 타입</td>
              <td>1개</td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideUsage>
          <GuideGood
            title="파일명 앞에 업무 이름"
            code={
              "src/features/system/user/UserList.tsx\nsrc/features/system/role/RoleList.tsx"
            }
          >
            편집기 탭과 파일 찾기에서 어느 업무의 목록인지 바로 보입니다.
          </GuideGood>
          <GuideBad
            title="폴더로만 구분"
            code={
              "src/features/system/user/List.tsx\nsrc/features/system/role/List.tsx"
            }
          >
            업무가 많아지면 <code>List.tsx</code>가 여러 개 생겨 구분할 수
            없습니다.
          </GuideBad>
        </GuideUsage>
        <p className="text-sm leading-relaxed text-text-muted">
          다른 업무의 것을 쓸 때는 아래를 따릅니다. 두 업무가 서로를 import하는
          일은 피하고, 다른 업무가 쓰는 것을 고칠 때는 먼저 사용처를 확인합니다.
        </p>
        <GuideTable title="다른 업무의 것을 쓸 때">
          <thead>
            <tr>
              <th scope="col">다른 업무의</th>
              <th scope="col">import</th>
              <th scope="col">쓰는 방법</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">화면</th>
              <td>✕</td>
              <td>URL로 이동합니다.</td>
            </tr>
            <tr>
              <th scope="row">컴포넌트, 팝업</th>
              <td>○</td>
              <td>
                그대로 가져다 씁니다. 값은 props로만 받게 만듭니다. (URL
                파라미터를 직접 읽지 않음)
              </td>
            </tr>
            <tr>
              <th scope="row">API, 타입</th>
              <td>○</td>
              <td>그대로 가져다 씁니다. 공통 폴더로 옮기지 않습니다.</td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>

      <GuideSection title="공통 컴포넌트">
        <GuideDescription>
          <code>src/components/common/</code>의 컴포넌트는 쓰는 방법에 따라 두
          가지로 나누고, 종류마다 구조를 다르게 둡니다.
        </GuideDescription>

        <GuideTable title="공통 컴포넌트 종류">
          <thead>
            <tr>
              <th scope="col">종류</th>
              <th scope="col">쓰는 방법</th>
              <th scope="col">구조</th>
              <th scope="col">예</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">태그로 쓰는 컴포넌트</th>
              <td>화면의 JSX에 태그로 씁니다.</td>
              <td>
                <>
                  파일 하나 (<code>common/Button.tsx</code>)
                </>
              </td>
              <td>
                <>
                  <code>Button</code>, <code>Icon</code>, <code>Grid</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">함수로 호출하는 컴포넌트</th>
              <td>
                <>
                  화면은 함수를 호출해 띄웁니다. 그리는 컴포넌트는{" "}
                  <code>main.tsx</code>에 한 번만 놓습니다.
                </>
              </td>
              <td>
                <>
                  컴포넌트 이름(camelCase)의 폴더에 컴포넌트와 store (
                  <code>common/toast/Toast.tsx</code>,{" "}
                  <code>common/toast/toastStore.ts</code>)
                </>
              </td>
              <td>
                <>
                  <code>LayerModal</code>, <code>Toast</code>,{" "}
                  <code>LoadingBar</code>
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted">
          <li>
            함수로 호출하는 컴포넌트의 store 이름은 컴포넌트 이름 +{" "}
            <code>Store</code>입니다. (<code>LayerModal</code> →{" "}
            <code>layerModalStore.ts</code>, <code>useLayerModalStore</code>,{" "}
            <code>LayerModalState</code>)
          </li>
          <li>
            화면(<code>src/features/</code>)은 폴더로 된 공통 컴포넌트를 폴더
            이름의 컴포넌트 파일(진입 파일)에서만 가져옵니다. 진입 파일이 화면이
            쓰는 함수와 타입을 다시 내보냅니다. {LINT_BADGE}
          </li>
          <li>
            폼 입력과 날짜 입력은 모두{" "}
            <code>@/components/common/form/Form</code>
            에서 가져옵니다.
          </li>
        </ul>
        <GuideUsage>
          <GuideGood
            title="진입 파일에서 가져오기"
            code={
              'import { alertLayer } from "@/components/common/layerModal/LayerModal";\nimport { Form, Input } from "@/components/common/form/Form";'
            }
          >
            컴포넌트든 함수든 타입이든 같은 곳에서 가져옵니다.
          </GuideGood>
          <GuideBad
            title="store·폴더 안의 파일에서 가져오기"
            code={
              'import { alertLayer } from "@/components/common/layerModal/layerModalStore";\nimport { Input } from "@/components/common/form/Input";'
            }
          >
            화면에서는 린트 에러가 납니다.
          </GuideBad>
        </GuideUsage>
      </GuideSection>
    </GuidePage>
  );
}
