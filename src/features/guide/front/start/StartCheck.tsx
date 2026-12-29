/**
 * 프론트 가이드의 소스 검사 화면(`/guide/front/start/check`)을 정의한다.
 *
 * 포맷, 린트, 타입 검사, Claude Code 훅이 언제 돌고 결과가 어떻게 나오는지, 직접 돌려야 하는 명령과 실패했을 때 할 일을 보여준다.
 */
import { GuideCode } from "@/features/guide/GuideCode";
import {
  GuideDescription,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
import { GuideNote, GuideTable } from "@/features/guide/GuideTable";
import { GuideBad, GuideGood, GuideUsage } from "@/features/guide/GuideUsage";

/** 작업을 마치기 전에 돌리는 명령 */
const FINISH_COMMAND_CODE = `npm run format:check
npm run lint
npm run build:prod`;

/** 포맷 검사를 통과했을 때의 출력 */
const FORMAT_PASS_OUTPUT = `> front@0.0.0 format:check
> prettier --check .

Checking formatting...
All matched files use Prettier code style!`;

/** 포맷 검사가 실패했을 때의 출력 */
const FORMAT_FAIL_OUTPUT = `Checking formatting...
[warn] src/features/sample/SampleCheck.tsx
[warn] Code style issues found in the above file. Run Prettier with --write to fix.`;

/** 린트를 통과했을 때의 출력 (마지막 두 줄) */
const LINT_PASS_OUTPUT = `Found 100 warnings and 0 errors.
Finished in 524ms on 218 files with 123 rules using 16 threads.`;

/** 린트가 실패했을 때의 출력 */
const LINT_FAIL_OUTPUT = `  x eslint(no-restricted-imports): '../../components/common/Button' import is restricted from being used by a pattern.
   ,-[src/features/sample/SampleCheck.tsx:4:1]
 3 |  */
 4 | import { Button } from "../../components/common/Button";
   : ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
 5 |
   \`----
  help: 상대 경로 대신 @/ 별칭을 쓴다. (예: @/components/common/Button)

  x eslint(func-style): Expected a function declaration.
    ,-[src/features/sample/SampleCheck.tsx:12:14]
 11 |      */
 12 | ,-> export const SampleCheck = ({ user }: { user: User }) => {
 13 | |     const label: number = user.userNm;
 14 | |     return <Button>{label}</Button>;
 15 | \`-> };
    \`----
  help: Enforce the consistent use of either \`function\` declarations or expressions assigned to variables

Found 0 warnings and 2 errors.
Finished in 334ms on 1 file with 123 rules using 16 threads.`;

/** 린트 경고의 출력 */
const LINT_WARNING_OUTPUT = `  ! react(jsx-key): Missing "key" prop for element in array.
     ,-[src/features/guide/front/start/StartLayout.tsx:229:6]
 228 |   [
 229 |     <code>layoutStore.ts</code>,
     :      ^^^^
 230 |     "PC·모바일 여부, 왼쪽 메뉴 접힘, 전체 메뉴·빠른 이동 창 열림",
     \`----`;

/** 빌드를 통과했을 때의 출력 (앞뒤 일부) */
const BUILD_PASS_OUTPUT = `> front@0.0.0 build:prod
> tsc -b && vite build --mode prod

vite v8.4.0 building client environment for prod...
transforming...
✓ 2688 modules transformed.
rendering chunks...
...
✓ built in 3.92s`;

/** 타입 오류로 빌드가 멈췄을 때의 출력 */
const BUILD_FAIL_OUTPUT = `> front@0.0.0 build:prod
> tsc -b && vite build --mode prod

src/features/sample/SampleCheck.tsx(13,9): error TS2322: Type 'string' is not assignable to type 'number'.`;

/** 훅이 지침 규칙을 어긴 줄을 찾았을 때 Claude에게 돌려주는 메시지 */
const HOOK_FAIL_OUTPUT = `front/src/features/sample/SampleCheck.tsx에서 front/CLAUDE.md 규칙을 어긴 줄을 찾았다.
타입 이름이 Props/Options/State/Type 중 하나로 끝나지 않는다. props·옵션 인자·store 상태가 아니면 Type을 붙인다. (front/CLAUDE.md "타입명")
7: type User = { userNo: number; userNm: string };`;

/** 린트 규칙 하나를 한 줄에서만 끄는 코드 */
const LINT_DISABLE_CODE = `// 린트는 ref를 그릴 때 읽는 것으로 보지만, ref 객체를 붙여 줄 뿐 current 값을 읽지 않으므로 해당 없음
// oxlint-disable-next-line react/refs
const listNode = isTable ? renderTable() : renderList();`;

/**
 * 소스 검사 가이드 화면을 그린다.
 */
export default function StartCheck() {
  return (
    <GuidePage>
      <GuideSection title="검사 한눈에 보기">
        <GuideDescription>
          규칙의 원본은 <code>front/CLAUDE.md</code>입니다. 이 화면은 그 규칙을
          어떤 도구가 언제 검사하는지 보여줍니다.
        </GuideDescription>

        <GuideTable title="검사 도구">
          <thead>
            <tr>
              <th scope="col">검사</th>
              <th scope="col">보는 것</th>
              <th scope="col">저장할 때</th>
              <th scope="col">AI가 고칠 때</th>
              <th scope="col">직접 돌리기</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">포맷 (Prettier)</th>
              <td>따옴표, 들여쓰기, 줄바꿈 같은 코드 모양</td>
              <td>자동으로 고침</td>
              <td>훅이 자동으로 고침</td>
              <td>
                <code>npm run format:check</code>
              </td>
            </tr>
            <tr>
              <th scope="row">린트 (oxlint)</th>
              <td>
                <>
                  지침 중 도구로 검사할 수 있는 규칙 (
                  <code>.oxlintrc.json</code>)
                </>
              </td>
              <td>밑줄로 표시하고, 고칠 수 있는 것은 고침</td>
              <td>없음</td>
              <td>
                <code>npm run lint</code>
              </td>
            </tr>
            <tr>
              <th scope="row">타입 (TypeScript)</th>
              <td>타입이 맞는지</td>
              <td>열린 파일에 빨간 밑줄</td>
              <td>없음</td>
              <td>
                <>
                  <code>npm run build:prod</code> (빌드 전에 <code>tsc -b</code>
                  )
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">지침 규칙 (Claude Code 훅)</th>
              <td>
                린트로 검사할 수 없는 지침 규칙 (타입명, 불리언 props 이름 등)
              </td>
              <td>없음</td>
              <td>자동으로 검사</td>
              <td>직접 돌리지 않음</td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideNote type="warn">
          커밋이나 push를 할 때 자동으로 도는 검사는 없습니다. 저장할 때 도는
          검사는 그 파일만 보므로, 작업을 마치면 아래 세 명령을 직접 돌립니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="작업을 마치기 전에">
        <GuideDescription>
          <code>front/</code> 폴더에서 아래 세 명령을 차례로 돌려 모두 통과해야
          합니다. 빠른 것부터 돌리고, 오래 걸리는 빌드를 마지막에 돌립니다.
        </GuideDescription>

        <GuideCode lang="text" title="PowerShell — front 폴더에서">
          {FINISH_COMMAND_CODE}
        </GuideCode>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted">
          <li>
            통과하면 포맷은{" "}
            <code>All matched files use Prettier code style!</code>, 린트는{" "}
            <code>0 errors</code>, 빌드는 <code>✓ built in</code>으로 끝납니다.
            각 결과 화면은 아래 구역에 있습니다.
          </li>
          <li>
            하나라도 실패하면 고친 뒤 세 명령을 다시 돌립니다. 린트나 타입을
            고치다가 포맷이 다시 어긋날 수 있습니다.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="포맷 (Prettier)">
        <GuideDescription>
          코드 모양은 사람이 맞추지 않고 도구가 맞춥니다. Prettier 기본
          규칙(큰따옴표, 세미콜론, 2칸 들여쓰기)을 씁니다.
        </GuideDescription>

        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted">
          <li>
            <b>저장할 때:</b> VS Code가 Prettier로 포맷합니다. (
            <code>.vscode/settings.json</code>의 저장할 때 포맷) 명령줄과 결과가
            같습니다.
          </li>
          <li>
            <b>
              <code>npm run format</code>:
            </b>{" "}
            <code>front/</code>의 모든 파일을 포맷합니다. 파일이 바뀝니다.
          </li>
          <li>
            <b>
              <code>npm run format:check</code>:
            </b>{" "}
            고치지 않고 포맷이 다른 파일만 알려줍니다.
          </li>
          <li>
            oxc 확장에도 포맷 기능(oxfmt)이 있지만 끕니다. 포맷은 Prettier
            하나로만 해야 결과가 하나로 정해집니다.
          </li>
        </ul>
        <GuideCode lang="text" title="통과">
          {FORMAT_PASS_OUTPUT}
        </GuideCode>
        <GuideCode lang="text" title="실패">
          {FORMAT_FAIL_OUTPUT}
        </GuideCode>
        <p className="text-sm leading-relaxed text-text-muted">
          실패하면 <code>[warn]</code> 줄에 나온 파일을 열어 저장하거나{" "}
          <code>npm run format</code>을 돌립니다.
        </p>
      </GuideSection>

      <GuideSection title="린트 (oxlint)">
        <GuideDescription>
          oxlint가 <code>.oxlintrc.json</code>의 규칙으로 검사합니다. 지침 중
          도구로 검사할 수 있는 규칙은 에러로 막습니다.
        </GuideDescription>

        <GuideTable title="린트가 막는 규칙">
          <thead>
            <tr>
              <th scope="col">린트가 에러로 막는 규칙</th>
              <th scope="col">예</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">import는 @/ 별칭</th>
              <td>
                <>
                  <code>../../components/common/Button</code> ✕ →{" "}
                  <code>@/components/common/Button</code> ○
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">이름이 있는 함수는 function</th>
              <td>
                <>
                  <code>const save = () =&gt; {"{}"}</code> ✕ →{" "}
                  <code>function save() {"{}"}</code> ○
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">중첩 삼항 금지</th>
              <td>삼항 안에 삼항을 넣지 않습니다.</td>
            </tr>
            <tr>
              <th scope="row">export default는 화면만</th>
              <td>
                <>
                  <code>features/</code> 아래 <code>.tsx</code>만 허용. 나머지는
                  이름 붙여 export
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">axios·fetch 직접 사용 금지</th>
              <td>
                <>
                  <code>@/api/axios</code>의 <code>axios</code>를 씁니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">공통 컴포넌트는 진입 파일에서</th>
              <td>
                <>
                  화면은 <code>form/Form</code>,{" "}
                  <code>layerModal/LayerModal</code> 같은 폴더 이름의 파일에서만
                  가져옵니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">훅은 최상위에서만</th>
              <td>
                <>
                  조건문, 반복문 안에서 <code>useState</code> 같은 훅을 부르지
                  않습니다.
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted">
          <li>
            <b>입력할 때:</b> oxc 확장이 문제를 밑줄로 보여줍니다. 저장하면
            자동으로 고칠 수 있는 것만 고치고, 나머지는 밑줄로 남습니다.
          </li>
          <li>
            <b>에러와 경고:</b> 에러는 <code>x</code>, 경고는 <code>!</code>로
            시작합니다. 에러가 하나라도 있으면 실패이고, 경고만 있으면
            통과입니다.
          </li>
          <li>
            <b>읽는 법:</b> 첫 줄은 규칙 이름과 문제, <code>,-[...]</code>는
            파일:줄:칸, 그 아래는 문제가 된 코드, <code>help:</code>는 고치는
            방법입니다.
          </li>
        </ul>
        <GuideCode lang="text" title="통과 (마지막 두 줄)">
          {LINT_PASS_OUTPUT}
        </GuideCode>
        <GuideCode lang="text" title="실패">
          {LINT_FAIL_OUTPUT}
        </GuideCode>
        <GuideCode lang="text" title="경고">
          {LINT_WARNING_OUTPUT}
        </GuideCode>
        <p className="text-sm leading-relaxed text-text-muted">
          규칙이 맞지 않는 줄이 꼭 필요하면 그 줄에서만 규칙을 끕니다. 왜
          필요한지 주석을 먼저 쓰고, 끄는 주석은 대상 줄 바로 위에 붙입니다.
        </p>
        <GuideUsage>
          <GuideGood
            title="이유를 쓰고 대상 줄에 붙이기"
            code={LINT_DISABLE_CODE}
          >
            끄는 규칙은 바로 다음 한 줄에만 적용됩니다.
          </GuideGood>
          <GuideBad
            title="사이에 빈 줄, 파일 전체 끄기"
            code={
              "// oxlint-disable-next-line react/refs\n\nconst listNode = renderTable();\n\n/* oxlint-disable */"
            }
          >
            빈 줄이 있으면 적용되지 않고, 파일 전체를 끄면 다른 문제도
            가려집니다.
          </GuideBad>
        </GuideUsage>
      </GuideSection>

      <GuideSection title="타입 검사 (TypeScript)">
        <GuideDescription>
          빌드 명령은 먼저 <code>tsc -b</code>로 프로젝트 전체의 타입을
          검사하고, 통과해야 빌드합니다. 타입 검사만 하는 명령은 따로 없습니다.
        </GuideDescription>

        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted">
          <li>
            <b>편집기:</b> 열어 둔 파일의 타입 오류를 빨간 밑줄로 보여줍니다.
            열지 않은 파일의 오류는 빌드해야 보입니다.
          </li>
          <li>
            <b>읽는 법:</b> <code>파일(줄,칸): error TS번호: 내용</code>
            입니다. 타입 오류가 있으면 빌드(<code>vite build</code>)는 시작하지
            않습니다.
          </li>
        </ul>
        <GuideCode lang="text" title="통과 (앞뒤 일부)">
          {BUILD_PASS_OUTPUT}
        </GuideCode>
        <GuideCode lang="text" title="실패">
          {BUILD_FAIL_OUTPUT}
        </GuideCode>
      </GuideSection>

      <GuideSection title="Claude Code 훅">
        <GuideDescription>
          Claude Code(AI)가 파일을 고친 직후 자동으로 도는 검사입니다. 설정은
          워크스페이스 저장소의 <code>.claude/settings.json</code>, 훅은{" "}
          <code>.claude/hooks/</code>에 있습니다.
        </GuideDescription>

        <GuideTable title="Claude Code 훅">
          <thead>
            <tr>
              <th scope="col">훅</th>
              <th scope="col">언제</th>
              <th scope="col">하는 일</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>format-front.mjs</code>
              </th>
              <td>
                <>
                  <code>front/</code> 아래 파일을 고친 직후
                </>
              </td>
              <td>그 파일을 Prettier로 포맷합니다.</td>
            </tr>
            <tr>
              <th scope="row">
                <code>check-front-rule.mjs</code>
              </th>
              <td>
                <>
                  <code>front/src/</code> 아래 파일을 고친 직후
                </>
              </td>
              <td>
                린트로 검사할 수 없는 지침 규칙을 검사하고, 어긴 줄을 Claude에게
                돌려줘 고치게 합니다.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>remind-front-guide.mjs</code>
              </th>
              <td>
                <>
                  <code>front/CLAUDE.md</code>를 고친 직후
                </>
              </td>
              <td>
                바뀐 규칙을 보여주는 가이드 화면도 고치라고 Claude에게 알립니다.
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideTable title="훅이 검사하는 지침 규칙">
          <thead>
            <tr>
              <th scope="col">규칙</th>
              <th scope="col">지침의 절</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <>
                  소스에 디자인 작업물(<code>work/</code> 폴더)을 언급하지 않음
                </>
              </td>
              <td>디자인</td>
            </tr>
            <tr>
              <td>
                <>
                  불리언 props·옵션에 <code>is</code>/<code>has</code>/
                  <code>can</code>/<code>should</code>를 붙이지 않음
                </>
              </td>
              <td>변수명</td>
            </tr>
            <tr>
              <td>
                <>
                  타입 이름은 <code>Props</code>/<code>Options</code>/
                  <code>State</code>/<code>Type</code>으로 끝남
                </>
              </td>
              <td>타입명</td>
            </tr>
            <tr>
              <td>JSX 주석이 달린 요소는 앞뒤 형제 요소와 빈 줄로 띄움</td>
              <td>주석</td>
            </tr>
            <tr>
              <td>폴더명은 소문자로 시작</td>
              <td>파일명</td>
            </tr>
            <tr>
              <td>
                <>
                  이벤트를 대상 앞에 둠 (<code>onPageChange</code> ✕ →{" "}
                  <code>onChangePage</code> ○, <code>handleSaveClick</code> ✕ →{" "}
                  <code>handleSave</code> ○)
                </>
              </td>
              <td>함수명</td>
            </tr>
            <tr>
              <td>
                <>
                  스크립트로 PC·모바일을 나눌 때는 <code>useDevice()</code>만 씀
                  (<code>state.isMobile</code>, <code>matchMedia(</code> ✕)
                </>
              </td>
              <td>화면 틀</td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideCode
          lang="text"
          title="규칙을 어긴 줄을 찾았을 때 Claude에게 돌려주는 메시지"
        >
          {HOOK_FAIL_OUTPUT}
        </GuideCode>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted">
          <li>
            메시지는 대화 화면의 도구 실행 결과에 나오고, Claude가 이어서 그
            줄을 고칩니다. 사람이 따로 할 일은 없습니다.
          </li>
          <li>
            사람이 VS Code에서 고친 파일은 훅이 검사하지 않습니다. 위 규칙은
            사람이 직접 지킵니다.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="도구가 잡지 못하는 것">
        <GuideDescription>
          아래 규칙은 검사하는 도구가 없습니다. 작업을 마치면 같은 종류의 기존
          소스와 나란히 놓고 직접 확인합니다.
        </GuideDescription>

        <GuideTable title="직접 확인할 것">
          <thead>
            <tr>
              <th scope="col">볼 것</th>
              <th scope="col">지침의 절</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                파일을 둔 위치와 파일명의 접미어 (Api, Type, Popup, Store, Util)
              </td>
              <td>폴더 규칙, 파일명</td>
            </tr>
            <tr>
              <td>함수명이 동사 표의 동사로 시작하는지 (get, add, save 등)</td>
              <td>함수명</td>
            </tr>
            <tr>
              <td>컬럼명 그대로의 이름, 줄임말 표의 줄임말을 썼는지</td>
              <td>변수명</td>
            </tr>
            <tr>
              <td>
                파일 주석, 함수의 @param·@returns, 조건문의 // 주석이 있는지와
                그 내용
              </td>
              <td>주석</td>
            </tr>
            <tr>
              <td>
                <>
                  색은 토큰으로, 공통 컴포넌트의 <code>className</code>은
                  배치에만 썼는지
                </>
              </td>
              <td>스타일</td>
            </tr>
            <tr>
              <td>
                같은 패턴의 기존 화면과 파일 구성, 화면 구성, 코드 순서, 이름이
                같은지
              </td>
              <td>일관성</td>
            </tr>
            <tr>
              <td>
                공통 컴포넌트나 지침을 고쳤으면 가이드 화면도 함께 고쳤는지
              </td>
              <td>가이드</td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>

      <GuideSection title="새 규칙을 검사에 넣으려면">
        <GuideDescription>
          도구로 검사할 수 있는 규칙은 글로만 두지 않고 검사에 넣습니다.
          위에서부터 맞는 곳을 고릅니다.
        </GuideDescription>

        <GuideTable title="새 규칙을 둘 곳">
          <thead>
            <tr>
              <th scope="col">이런 규칙이면</th>
              <th scope="col">둘 곳</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>oxlint에 맞는 규칙이 있음 (import 금지, 문법 모양 등)</td>
              <td>
                <>
                  <code>front/.oxlintrc.json</code>에 에러로 추가하고, 지침의 그
                  규칙에 🔧 표시
                </>
              </td>
            </tr>
            <tr>
              <td>
                린트 규칙은 없지만 줄 단위 정규식으로 찾을 수 있음 (이름, 금지어
                등)
              </td>
              <td>
                <>
                  <code>.claude/hooks/check-front-rule.mjs</code>에 추가하고, 훅
                  파일 맨 위 주석의 검사 목록에도 적음
                </>
              </td>
            </tr>
            <tr>
              <td>도구로 찾을 수 없음</td>
              <td>지침에만 적고 사람이 봄</td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideNote>
          규칙을 넣으면 <code>front/CLAUDE.md</code>의 규칙과 이 화면의 표도
          함께 고칩니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="자주 겪는 문제">
        <GuideTable title="자주 겪는 문제">
          <thead>
            <tr>
              <th scope="col">증상</th>
              <th scope="col">원인과 해결</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">저장해도 포맷이 바뀌지 않음</th>
              <td>
                <>
                  <code>workspace_aws</code> 폴더가 아니라 <code>front</code>{" "}
                  폴더만 열었거나 Prettier 확장이 없습니다. 워크스페이스 폴더를
                  열고 추천 확장을 설치합니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <>
                  <code>format:check</code>가 <code>[warn]</code> 파일을 알려줌
                </>
              </th>
              <td>
                <>
                  그 파일을 열어 저장하거나, <code>npm run format</code>으로
                  전체를 포맷합니다. 다른 편집기로 고친 파일에서 자주 생깁니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <>
                  린트 결과에 경고(<code>!</code>)가 많음
                </>
              </th>
              <td>경고는 통과를 막지 않습니다. 에러(x)가 0개면 통과입니다.</td>
            </tr>
            <tr>
              <th scope="row">
                <>
                  <code>import is restricted from being used by a pattern</code>
                </>
              </th>
              <td>
                <>
                  상대 경로나 진입 파일이 아닌 파일에서 가져왔습니다.{" "}
                  <code>help:</code> 줄의 안내대로 경로를 바꿉니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">
                편집기에는 오류가 없는데 빌드가 타입 오류로 멈춤
              </th>
              <td>
                편집기는 열어 둔 파일 위주로 검사합니다. 빌드가 알려준 파일(줄,
                칸)을 열어 고칩니다.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <>
                  <code>oxlint-disable-next-line</code>을 달았는데 그대로 에러
                </>
              </th>
              <td>
                예외 주석과 대상 줄 사이에 빈 줄이 있으면 적용되지 않습니다.
                대상 줄 바로 위에 붙입니다.
              </td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>
    </GuidePage>
  );
}
