/**
 * 프론트 가이드의 로컬 세팅 화면(`/guide/front/start/setup`)을 정의한다.
 *
 * 새 PC에서 저장소를 받아 로컬 개발 서버를 처음 띄우기까지의 순서와 자주 겪는 문제를 보여준다.
 */
import { GuideCode } from "@/features/guide/GuideCode";
import {
  GuideDescription,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
import { GuideNote, GuideTable } from "@/features/guide/GuideTable";

/** 저장소를 받는 명령 */
const CLONE_CODE = `git clone --recurse-submodules https://github.com/amdg-kang/aws.git workspace_aws
cd workspace_aws`;

/** 실행 정책을 바꾸는 명령. 스크립트를 실행할 수 없다는 오류가 날 때 한 번만 */
const EXECUTION_POLICY_CODE =
  "Set-ExecutionPolicy -Scope CurrentUser RemoteSigned";

/** 받은 뒤 폴더 구조 */
const FOLDER_TREE_CODE = `workspace_aws/
├─ README.md        처음 받은 사람이 읽는 안내
├─ start-aws.ps1    로컬 실행
├─ front/           프론트 (서브모듈 → aws-front)
├─ back/            백엔드 (서브모듈 → aws-back, 아직 없음)
├─ scripts/         setup-aws.ps1 (PC 초기 설정)
├─ work/            디자인 작업물 (배포하지 않음)
├─ todo/            다음에 이어 갈 할 일 문서
├─ .claude/         AI(Claude Code) 작업 지침과 공용 설정
└─ .vscode/         편집기 설정, 추천 확장`;

/** 다른 사람의 변경을 받는 명령 */
const PULL_CODE = `# 워크스페이스 루트에서
git pull --recurse-submodules

# front에서 작업하기 전에 브랜치가 main인지 확인
cd front
git status`;

/**
 * 로컬 세팅 가이드 화면을 그린다.
 */
export default function StartSetup() {
  return (
    <GuidePage>
      <GuideSection title="사전 준비">
        <GuideDescription>
          Windows 기준입니다. 아래 프로그램을 먼저 설치합니다.
        </GuideDescription>

        <GuideTable title="설치할 프로그램">
          <thead>
            <tr>
              <th scope="col">프로그램</th>
              <th scope="col">버전</th>
              <th scope="col">비고</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Git</th>
              <td>최신</td>
              <td>Git for Windows</td>
            </tr>
            <tr>
              <th scope="row">Node.js</th>
              <td>22.12 이상</td>
              <td>https://nodejs.org</td>
            </tr>
            <tr>
              <th scope="row">VS Code</th>
              <td>최신</td>
              <td>
                폴더를 열면 추천 확장(Prettier, oxc, PowerShell) 설치를
                안내합니다.
              </td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>

      <GuideSection title="1. 저장소 받기">
        <GuideDescription>
          저장소는 세 개입니다. 워크스페이스(<code>aws</code>) 안의{" "}
          <code>front/</code>와 <code>back/</code>은 별도 저장소(
          <code>aws-front</code>, <code>aws-back</code>)를 가리키는
          서브모듈입니다.
        </GuideDescription>

        <GuideCode lang="text" title="PowerShell">
          {CLONE_CODE}
        </GuideCode>
        <GuideNote>
          <code>--recurse-submodules</code>를 빼고 받아서 <code>front/</code>가
          비어 있어도 괜찮습니다. 다음 단계의 스크립트가 채워 줍니다.
        </GuideNote>
        <GuideCode lang="text" title="받은 뒤 폴더">
          {FOLDER_TREE_CODE}
        </GuideCode>
      </GuideSection>

      <GuideSection title="2. PC 초기 설정">
        <GuideDescription>
          git으로 옮길 수 없는 PC별 설정을 스크립트 하나가 처리합니다.
          워크스페이스 루트에서 실행하고, 여러 번 실행해도 안전합니다.
        </GuideDescription>

        <GuideCode lang="text" title="PowerShell — 워크스페이스 루트에서">
          {".\scripts\setup-aws.ps1"}
        </GuideCode>
        <GuideTable title="PC 초기 설정 단계">
          <thead>
            <tr>
              <th scope="col">단계</th>
              <th scope="col">하는 일</th>
              <th scope="col">이미 돼 있으면</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1/6</th>
              <td>
                <>
                  서브모듈(<code>front/</code>, <code>back/</code>) 내려받기.
                  받은 커밋이 <code>main</code> 최신이면 <code>main</code>{" "}
                  브랜치로 바꿔 둡니다.
                </>
              </td>
              <td>건너뜀. 작업 중인 커밋을 건드리지 않습니다.</td>
            </tr>
            <tr>
              <th scope="row">2/6</th>
              <td>Node.js 버전 확인. 22.12보다 낮으면 멈춥니다.</td>
              <td>-</td>
            </tr>
            <tr>
              <th scope="row">3/6</th>
              <td>
                <>
                  mkcert 설치(winget)와 로컬 루트 인증서 등록.{" "}
                  <b>Windows 보안 경고 창에서 "예"</b>
                </>
              </td>
              <td>그대로 통과</td>
            </tr>
            <tr>
              <th scope="row">4/6</th>
              <td>
                <>
                  로컬 HTTPS 인증서 생성 → <code>front/certs/</code>
                </>
              </td>
              <td>건너뜀</td>
            </tr>
            <tr>
              <th scope="row">5/6</th>
              <td>
                <>
                  hosts 파일에 <code>127.0.0.1 local.aws.amdg.kr</code> 등록.{" "}
                  <b>관리자 권한(UAC) 창에서 "예"</b>
                </>
              </td>
              <td>건너뜀</td>
            </tr>
            <tr>
              <th scope="row">6/6</th>
              <td>
                <>
                  프론트 의존성 설치 (<code>npm install</code>)
                </>
              </td>
              <td>다시 설치</td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideNote type="warn">
          실행 중에 확인 창이 두 번 뜰 수 있습니다. 로컬 인증서를 신뢰하도록
          등록하는 <b>Windows 보안 경고</b>와, hosts 파일을 고치는{" "}
          <b>관리자 권한(UAC)</b> 창입니다. 둘 다 <b>"예"</b>를 누릅니다.
          mkcert가 Java 인증서 저장소 등록에 실패했다는 메시지는 브라우저 접속과
          상관없으므로 무시합니다.
        </GuideNote>
        <p className="text-sm leading-relaxed text-text-muted">
          "스크립트를 실행할 수 없습니다"라는 오류가 나면 아래 명령을 한 번
          실행한 뒤 다시 시도합니다.
        </p>
        <GuideCode lang="text" title="PowerShell — 한 번만">
          {EXECUTION_POLICY_CODE}
        </GuideCode>
        <GuideNote>
          인증서는 PC마다 만들고 저장소에 올리지 않습니다. (
          <code>front/certs/</code>는 커밋되지 않음) 인증서는{" "}
          <code>local.aws.amdg.kr</code>, <code>localhost</code>,{" "}
          <code>127.0.0.1</code>, <code>::1</code>에 쓸 수 있게 만들어집니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="3. VS Code에서 폴더 열기">
        <GuideDescription>
          <code>workspace_aws</code> 폴더를 엽니다. <code>front</code> 폴더만
          따로 열면 워크스페이스 설정(저장할 때 포맷, 린트 고침, <code>@/</code>{" "}
          자동 import)이 적용되지 않습니다. 추천 확장 설치 안내가 뜨면
          설치합니다.
        </GuideDescription>

        <GuideNote>
          설정과 확장의 내용은 "개발 환경" 메뉴의 "편집기 (VS Code)"에 있습니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="4. 실행">
        <GuideDescription>
          매일 이 명령으로 띄웁니다. 브라우저가 자동으로 열리고 주소는{" "}
          <b>https://local.aws.amdg.kr</b>입니다. 종료는 터미널에서{" "}
          <code>Ctrl + C</code>입니다.
        </GuideDescription>

        <GuideCode lang="text" title="PowerShell — 워크스페이스 루트에서">
          {".\start-aws.ps1"}
        </GuideCode>
        <GuideTable title="실행 순서">
          <thead>
            <tr>
              <th scope="col">순서</th>
              <th scope="col">스크립트가 하는 일</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1</th>
              <td>
                <>
                  <code>front/package.json</code>이 있는지 확인합니다.
                  스크립트를 다른 곳에 복사해 실행하면 멈춥니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">2</th>
              <td>
                <>
                  로컬 인증서(<code>front/certs/local.aws.amdg.kr.pem</code>)가
                  있는지 확인합니다. 없으면 초기 설정을 먼저 하라고 알리고
                  멈춥니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">3</th>
              <td>
                <>
                  <code>node_modules</code>가 없으면 <code>npm install</code>을
                  먼저 합니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">4</th>
              <td>
                <>
                  <code>front/</code>에서 <code>npm run dev</code>를 실행합니다.{" "}
                  <code>.env.localhost</code>를 읽어 443 포트로 뜨고 브라우저를
                  엽니다.
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideNote>
          <code>/api</code>로 시작하는 요청은 개발 서버가 로컬 백엔드(
          <code>.env.localhost</code>의 <code>API_PROXY_TARGET</code>, 지금은{" "}
          <code>http://localhost:8080</code>으로 가정)로 전달합니다. 백엔드가
          없어도 화면은 뜹니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="변경 받기">
        <GuideDescription>
          다른 사람의 변경은 워크스페이스 루트에서 서브모듈과 함께 받습니다.
          서브모듈은 브랜치가 아닌 특정 커밋 상태로 받아질 수 있으므로,{" "}
          <code>front/</code>에서 작업하기 전에 브랜치가 <code>main</code>
          인지 확인합니다.
        </GuideDescription>

        <GuideCode lang="text" title="PowerShell">
          {PULL_CODE}
        </GuideCode>
        <GuideNote type="warn">
          <code>front/</code>를 고쳤다면 커밋을 두 번 합니다.{" "}
          <code>front/</code>에서 커밋·push해 <code>aws-front</code>에 올린 뒤,
          루트에서 <code>git add front</code>로 가리키는 커밋을 갱신해{" "}
          <code>aws</code>에도 커밋합니다. 순서는 항상 서브모듈 먼저입니다. 뒤의
          커밋을 빼먹으면 다른 PC는 예전 버전의 <code>front</code>를 받습니다.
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
              <th scope="row">스크립트를 실행할 수 없습니다</th>
              <td>
                <>
                  PowerShell 실행 정책 때문입니다.{" "}
                  <code>
                    Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
                  </code>
                  를 한 번 실행한 뒤 다시 시도합니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <>
                  <code>front</code> 폴더가 비어 있음
                </>
              </th>
              <td>
                <>
                  서브모듈을 받지 않았습니다.{" "}
                  <code>.\scripts\setup-aws.ps1</code>을 실행합니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">서브모듈을 받지 못했습니다</th>
              <td>
                해당 저장소(aws-front, aws-back)의 접근 권한이 없습니다. 권한을
                받은 뒤 다시 실행합니다.
              </td>
            </tr>
            <tr>
              <th scope="row">로컬 인증서가 없습니다</th>
              <td>
                <>
                  <code>.\scripts\setup-aws.ps1</code>을 아직 실행하지
                  않았습니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">Port 443 is already in use</th>
              <td>
                다른 프로그램(IIS, 다른 로컬 웹서버 등)이 443 포트를 쓰고
                있습니다. 그 프로그램을 종료합니다.
              </td>
            </tr>
            <tr>
              <th scope="row">사이트에 연결할 수 없음</th>
              <td>
                <>
                  hosts 등록이 빠졌습니다. <code>setup-aws.ps1</code>을 다시
                  실행합니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">인증서 경고</th>
              <td>
                Firefox는 Windows 인증서 저장소를 쓰지 않아 경고가 뜰 수
                있습니다. Chrome이나 Edge를 씁니다.
              </td>
            </tr>
            <tr>
              <th scope="row">API 호출이 502로 실패</th>
              <td>
                <>
                  로컬 백엔드가 떠 있지 않습니다. 프록시 대상은{" "}
                  <code>front/.env.localhost</code>의{" "}
                  <code>API_PROXY_TARGET</code>
                  입니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">알 수 없는 mode</th>
              <td>
                <>
                  <code>vite</code>를 직접 실행했습니다.{" "}
                  <code>npm run dev</code>, <code>build:dev</code>,{" "}
                  <code>build:prod</code>로 실행합니다.
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>
    </GuidePage>
  );
}
