/**
 * 프론트 가이드의 개발 환경 화면(`/guide/front/start/environment`)을 정의한다.
 *
 * 기술 구성과 버전, 실행 환경과 환경 파일, 명령, 편집기 설정, 인코딩 규칙을 보여준다.
 */
import { useNavigate } from "react-router";
import { GuideCode } from "@/features/guide/GuideCode";
import {
  GuideDescription,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
import { GuideNote, GuideTable } from "@/features/guide/GuideTable";
import { GuideBad, GuideGood, GuideUsage } from "@/features/guide/GuideUsage";

/** 환경 구분 상수를 쓰는 코드 */
const ENV_USAGE_CODE = `import { IS_LOCAL } from "@/constants/env";

// 로컬에서만 개발용 안내를 보여줌
{IS_LOCAL && <p>로컬 서버입니다.</p>}`;

/** 환경 값을 추가하는 코드. 세 환경 파일과 타입 파일 */
const ENV_ADD_CODE = `# .env.localhost, .env.dev, .env.prod 세 파일 모두
VITE_FILE_URL=/files

// src/vite-env.d.ts의 ImportMetaEnv 안
/** 첨부 파일 기본 경로 */
readonly VITE_FILE_URL: string;`;

/**
 * 개발 환경 가이드 화면을 그린다.
 */
export default function StartEnvironment() {
  const navigate = useNavigate();

  return (
    <GuidePage>
      <GuideSection title="기술 구성">
        <GuideDescription>
          버전은 <code>front/package.json</code>에 적힌 범위입니다. 실제로
          설치된 버전은 <code>package-lock.json</code>이 정합니다.
        </GuideDescription>

        <GuideTable title="기술 구성">
          <thead>
            <tr>
              <th scope="col">구분</th>
              <th scope="col">라이브러리</th>
              <th scope="col">버전</th>
              <th scope="col">쓰는 곳</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">화면</th>
              <td>React</td>
              <td>
                <code>^19.3.1</code>
              </td>
              <td>화면 전체</td>
            </tr>
            <tr>
              <th scope="row">빌드·개발 서버</th>
              <td>Vite</td>
              <td>
                <code>^8.4.0</code>
              </td>
              <td>
                <>
                  <code>npm run dev</code>, <code>build:dev</code>,{" "}
                  <code>build:prod</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">언어</th>
              <td>TypeScript</td>
              <td>
                <code>~7.0.2</code>
              </td>
              <td>모든 소스 (.ts, .tsx)</td>
            </tr>
            <tr>
              <th scope="row">라우팅</th>
              <td>react-router</td>
              <td>
                <code>^7.18.7</code>
              </td>
              <td>
                <>
                  메뉴 데이터로 라우트를 만드는 자동 라우터. 지금은{" "}
                  <code>&lt;BrowserRouter&gt;</code> 방식
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">전역 상태</th>
              <td>Zustand</td>
              <td>
                <code>^5.1.0</code>
              </td>
              <td>화면 틀의 상태, 함수로 호출하는 공통 컴포넌트의 상태</td>
            </tr>
            <tr>
              <th scope="row">스타일</th>
              <td>Tailwind CSS</td>
              <td>
                <code>^4.3.5</code>
              </td>
              <td>
                <>
                  <code>@tailwindcss/vite</code> 플러그인. 설정 파일 없이{" "}
                  <code>src/styles/theme.css</code>에 디자인 토큰
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">API 호출</th>
              <td>axios</td>
              <td>
                <code>^1.22.0</code>
              </td>
              <td>
                <>
                  <code>src/api/axios.ts</code>만 직접 씀
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">팝업</th>
              <td>Radix UI (Dialog, Popover)</td>
              <td>
                <code>^1.3.1</code>
              </td>
              <td>알림·확인창, 업무 팝업, 로딩 표시, Select 목록, 달력</td>
            </tr>
            <tr>
              <th scope="row">툴팁</th>
              <td>Floating UI</td>
              <td>
                <code>^0.27.20</code>
              </td>
              <td>Tooltip</td>
            </tr>
            <tr>
              <th scope="row">아이콘</th>
              <td>Lucide</td>
              <td>
                <code>^1.86.0</code>
              </td>
              <td>Icon</td>
            </tr>
            <tr>
              <th scope="row">끌어 놓기</th>
              <td>dnd kit</td>
              <td>
                <code>^0.5.3</code>
              </td>
              <td>Grid의 행 순서 바꾸기</td>
            </tr>
            <tr>
              <th scope="row">검색 목록</th>
              <td>cmdk</td>
              <td>
                <code>^1.1.1</code>
              </td>
              <td>Select의 펼친 목록</td>
            </tr>
            <tr>
              <th scope="row">가이드 예제 실행</th>
              <td>sucrase</td>
              <td>
                <code>^3.35.1</code>
              </td>
              <td>가이드에서 고친 예제 코드를 브라우저에서 변환</td>
            </tr>
            <tr>
              <th scope="row">린트</th>
              <td>oxlint</td>
              <td>
                <code>^1.94.0</code>
              </td>
              <td>
                <code>npm run lint</code>
              </td>
            </tr>
            <tr>
              <th scope="row">포맷</th>
              <td>Prettier</td>
              <td>
                <code>3.10.1</code>
              </td>
              <td>기본 규칙 그대로</td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideNote>
          서버 상태 라이브러리(TanStack Query 등)는 쓰지 않습니다. 캐시가
          없으므로 화면은 필요할 때마다 서버에서 새로 받습니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="Node.js">
        <GuideDescription>
          22.12 이상이 필요합니다. <code>package.json</code>의{" "}
          <code>engines</code>에 적혀 있고, PC 초기 설정 스크립트(
          <code>setup-aws.ps1</code>)가 버전을 확인해 낮으면 멈춥니다.
        </GuideDescription>

        <GuideCode lang="text" title="버전 확인">
          {"node -v"}
        </GuideCode>
      </GuideSection>

      <GuideSection title="실행 환경">
        <GuideDescription>
          환경은 세 가지이고, 코드에서는 <code>VITE_APP_ENV</code> 값으로
          구분합니다. 빌드 결과물은 환경마다 다른 폴더에 만들어지고, 배포할 때는
          그 폴더의 내용만 올립니다.
        </GuideDescription>

        <GuideTable title="실행 환경">
          <thead>
            <tr>
              <th scope="col">환경</th>
              <th scope="col">주소</th>
              <th scope="col">VITE_APP_ENV</th>
              <th scope="col">환경 파일</th>
              <th scope="col">명령</th>
              <th scope="col">결과물</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">로컬</th>
              <td>https://local.aws.amdg.kr</td>
              <td>
                <code>local</code>
              </td>
              <td>
                <code>.env.localhost</code>
              </td>
              <td>
                <code>npm run dev</code>
              </td>
              <td>-</td>
            </tr>
            <tr>
              <th scope="row">개발</th>
              <td>https://dev.aws.amdg.kr</td>
              <td>
                <code>dev</code>
              </td>
              <td>
                <code>.env.dev</code>
              </td>
              <td>
                <code>npm run build:dev</code>
              </td>
              <td>
                <code>dist/dev</code>
              </td>
            </tr>
            <tr>
              <th scope="row">운영</th>
              <td>https://aws.amdg.kr</td>
              <td>
                <code>prod</code>
              </td>
              <td>
                <code>.env.prod</code>
              </td>
              <td>
                <code>npm run build:prod</code>
              </td>
              <td>
                <code>dist/prod</code>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideNote type="warn">
          <b>
            <code>.env.local</code>은 로컬 환경 파일이 아닙니다.
          </b>{" "}
          Vite가 운영 빌드를 포함한 모든 환경에서 읽는 개인 덮어쓰기용 파일이고
          커밋되지 않습니다. 팀이 공유할 값을 여기에 넣지 않습니다. 로컬 환경
          파일은 <code>.env.localhost</code>입니다. Vite가 <code>local</code>을
          모드 이름으로 허용하지 않아 로컬의 모드와 파일 이름만{" "}
          <code>localhost</code>이고, <code>VITE_APP_ENV</code> 값은{" "}
          <code>local</code>입니다.
        </GuideNote>
        <GuideTable title="환경 값">
          <thead>
            <tr>
              <th scope="col">이름</th>
              <th scope="col">로컬 값</th>
              <th scope="col">쓰는 곳</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">VITE_APP_ENV</th>
              <td>
                <code>local</code>
              </td>
              <td>
                <>
                  실행 환경 구분. 코드에서는 <code>IS_LOCAL</code> ·{" "}
                  <code>IS_DEV</code> · <code>IS_PROD</code>로 씀
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">VITE_APP_URL</th>
              <td>
                <code>https://local.aws.amdg.kr</code>
              </td>
              <td>
                프론트 접속 주소. 개발 서버가 뜨면 이 주소로 브라우저를 엶
              </td>
            </tr>
            <tr>
              <th scope="row">VITE_API_URL</th>
              <td>
                <code>/api</code>
              </td>
              <td>
                <>
                  백엔드 API 기본 경로. <code>axios</code>가 요청 주소 앞에 붙임
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">DEV_SERVER_HOST</th>
              <td>
                <code>local.aws.amdg.kr</code>
              </td>
              <td>
                <>
                  로컬 전용. 개발 서버 호스트. hosts 파일에 등록돼 있어야 함 (
                  <code>vite.config.ts</code>에서만 씀)
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">DEV_SERVER_PORT</th>
              <td>
                <code>443</code>
              </td>
              <td>
                로컬 전용. 개발 서버 포트. HTTPS 기본 포트라 주소에 포트가 붙지
                않음
              </td>
            </tr>
            <tr>
              <th scope="row">API_PROXY_TARGET</th>
              <td>
                <code>http://localhost:8080</code>
              </td>
              <td>
                <>
                  로컬 전용. <code>/api</code> 요청을 전달할 로컬 백엔드 주소.
                  포트는 아직 가정한 값
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted">
          <li>
            브라우저 코드에서 쓸 값만 이름을 <code>VITE_</code>로 시작합니다.
            접두사가 없는 값은 <code>vite.config.ts</code>에서만 쓰이고
            브라우저에 노출되지 않습니다.
          </li>
          <li>환경 파일은 커밋됩니다. 비밀번호나 키를 넣지 않습니다.</li>
          <li>
            <code>vite</code>를 <code>--mode</code> 없이 직접 실행하면{" "}
            <code>알 수 없는 mode</code> 에러가 납니다. 엉뚱한 환경으로 빌드되지
            않게 막은 것입니다.
          </li>
        </ul>
        <GuideUsage>
          <GuideGood title="환경 분기는 env.ts의 상수로" code={ENV_USAGE_CODE}>
            <code>src/constants/env.ts</code>의 <code>IS_LOCAL</code>,{" "}
            <code>IS_DEV</code>, <code>IS_PROD</code>를 씁니다.
          </GuideGood>
          <GuideBad
            title="환경 값을 직접 비교"
            code={
              '{import.meta.env.VITE_APP_ENV === "local" && (\n  <p>로컬 서버입니다.</p>\n)}'
            }
          >
            값을 잘못 쓰면 편집기가 알려주지 않고, 화면마다 비교하는 방법이
            달라집니다.
          </GuideBad>
        </GuideUsage>
        <GuideCode
          lang="text"
          title="환경 값 추가 — 세 파일과 src/vite-env.d.ts에 함께"
        >
          {ENV_ADD_CODE}
        </GuideCode>
      </GuideSection>

      <GuideSection title="명령">
        <GuideDescription>
          <code>front/</code> 폴더에서 실행합니다. 로컬 실행은 워크스페이스
          루트에서 <code>.\start-aws.ps1</code>을 쓰는 것이 편합니다.
        </GuideDescription>

        <GuideTable title="명령">
          <thead>
            <tr>
              <th scope="col">명령</th>
              <th scope="col">하는 일</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">npm run dev</th>
              <td>
                로컬 개발 서버 (https://local.aws.amdg.kr, 포트 443). 뜨면서
                브라우저를 엽니다.
              </td>
            </tr>
            <tr>
              <th scope="row">npm run build:dev</th>
              <td>
                <>
                  타입 검사(<code>tsc -b</code>) 뒤 개발 서버용 빌드 →{" "}
                  <code>dist/dev</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">npm run build:prod</th>
              <td>
                <>
                  타입 검사(<code>tsc -b</code>) 뒤 운영 서버용 빌드 →{" "}
                  <code>dist/prod</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">npm run lint</th>
              <td>린트(oxlint) 검사</td>
            </tr>
            <tr>
              <th scope="row">npm run format</th>
              <td>전체 파일 포맷(Prettier)</td>
            </tr>
            <tr>
              <th scope="row">npm run format:check</th>
              <td>포맷 검사. 고치지 않고 다른 파일만 알려줍니다.</td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideNote>
          작업을 마치면 <code>npm run build:prod</code>,{" "}
          <code>npm run lint</code>, <code>npm run format:check</code>가 모두
          통과해야 합니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="편집기 (VS Code)">
        <GuideDescription>
          설정은 워크스페이스 저장소의 <code>.vscode/</code>에 들어 있어 따로 할
          것이 없습니다. 반드시 <code>workspace_aws</code> 폴더를 엽니다.{" "}
          <code>front</code> 폴더만 따로 열면 이 설정이 적용되지 않습니다.
        </GuideDescription>

        <GuideTable title="추천 확장">
          <thead>
            <tr>
              <th scope="col">추천 확장</th>
              <th scope="col">id</th>
              <th scope="col">하는 일</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Prettier</th>
              <td>
                <code>esbenp.prettier-vscode</code>
              </td>
              <td>저장할 때 프론트 소스와 JSON·CSS·HTML을 포맷</td>
            </tr>
            <tr>
              <th scope="row">oxc</th>
              <td>
                <code>oxc.oxc-vscode</code>
              </td>
              <td>
                입력하는 동안 린트(oxlint) 문제를 표시하고, 저장할 때 고칠 수
                있는 것을 고침
              </td>
            </tr>
            <tr>
              <th scope="row">PowerShell</th>
              <td>
                <code>ms-vscode.powershell</code>
              </td>
              <td>실행 스크립트(.ps1)의 문법 검사와 포맷</td>
            </tr>
          </tbody>
        </GuideTable>
        <p className="text-sm leading-relaxed text-text-muted">
          폴더를 열면 VS Code가 위 확장의 설치를 안내합니다. 설치하면 아래 설정(
          <code>.vscode/settings.json</code>)이 적용됩니다.
        </p>
        <GuideTable title="편집기 설정">
          <thead>
            <tr>
              <th scope="col">설정</th>
              <th scope="col">하는 일</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">저장할 때 포맷</th>
              <td>Prettier로 포맷합니다. PowerShell은 PowerShell 확장으로.</td>
            </tr>
            <tr>
              <th scope="row">저장할 때 린트 고침</th>
              <td>
                oxlint가 자동으로 고칠 수 있는 문제를 고칩니다. 나머지는
                밑줄로만 표시합니다.
              </td>
            </tr>
            <tr>
              <th scope="row">자동 import 경로</th>
              <td>
                <>
                  상대 경로 대신 <code>@/</code> 별칭으로 넣습니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">인코딩·줄바꿈</th>
              <td>
                <>
                  UTF-8, LF. <code>.ps1</code>만 UTF-8 BOM, CRLF
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">탐색기 정렬</th>
              <td>
                <>
                  확장자별로 묶습니다. 한 폴더의 <code>.ts</code>(API, 타입,
                  store)와 <code>.tsx</code>(화면, 컴포넌트)가 따로 모입니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">탭</th>
              <td>
                미리보기 탭을 쓰지 않습니다. 파일을 열 때마다 탭이 따로
                남습니다.
              </td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>

      <GuideSection title="포맷과 린트">
        <GuideDescription>
          코드 모양은 사람이 맞추지 않고 도구가 맞춥니다.
        </GuideDescription>

        <p className="text-sm leading-relaxed text-text-muted">
          저장하면 Prettier가 포맷하고 oxlint가 문제를 밑줄로 보여줍니다. 무엇을
          언제 검사하는지, 직접 돌릴 명령과 결과를 읽는 법은 소스 검사 화면에
          있습니다.{" "}
          <button
            type="button"
            onClick={() => navigate("/guide/front/start/check")}
            className="font-semibold text-primary hover:underline"
          >
            소스 검사 →
          </button>
        </p>
      </GuideSection>

      <GuideSection title="인코딩과 줄바꿈">
        <GuideDescription>
          <code>.editorconfig</code>, <code>.gitattributes</code>, VS Code
          설정이 자동으로 맞춥니다.
        </GuideDescription>

        <GuideTable title="파일별 인코딩과 줄바꿈">
          <thead>
            <tr>
              <th scope="col">파일</th>
              <th scope="col">인코딩</th>
              <th scope="col">줄바꿈</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">모든 파일</th>
              <td>UTF-8 (BOM 없음)</td>
              <td>LF</td>
            </tr>
            <tr>
              <th scope="row">
                <code>.ps1</code>
              </th>
              <td>UTF-8 BOM 포함</td>
              <td>CRLF</td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideNote type="warn">
          <code>.ps1</code>을 메모장 등 다른 편집기로 고칠 때는 UTF-8(BOM)로
          저장합니다. Windows PowerShell 5.1은 BOM이 없으면 한글을 CP949로 읽어,
          한글 주석 뒤의 코드가 주석에 흡수되고 스크립트가 조용히 오동작합니다.
        </GuideNote>
      </GuideSection>
    </GuidePage>
  );
}
