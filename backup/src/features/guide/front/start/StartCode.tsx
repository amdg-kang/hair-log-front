/**
 * 프론트 가이드의 코드 규칙 화면(`/guide/front/start/code`)을 정의한다.
 *
 * 코드 규칙과 주석 규칙을 맞는 예·틀린 예와 함께 보여준다.
 */
import { Badge } from "@/components/common/Badge";
import { GuideCode } from "@/features/guide/GuideCode";
import {
  GuideDescription,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
import { GuideNote, GuideTable } from "@/features/guide/GuideTable";
import { GuideBad, GuideGood, GuideUsage } from "@/features/guide/GuideUsage";

/** 린트가 에러로 검사하는 규칙에 붙이는 표시 */
const LINT_BADGE = <Badge color="danger">린트</Badge>;

/** 함수에 다는 주석의 예 */
const COMMENT_CODE = `/**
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
 * @param path 찾을 경로 (예: \`/system/user/list\`)
 * @returns 찾은 메뉴. 없으면 \`undefined\`
 * - \`menuId\`: 메뉴 id
 * - \`menuNm\`: 메뉴 이름
 * - \`path\`: 메뉴 경로
 */
export function findMenuByPath(menuList: MenuType[], path: string) {
  // 홈은 메뉴 목록에 없으므로 찾지 않음
  if (path === ROUTES.HOME) return undefined;

  return menuList.find((menu) => menu.path === path);
}`;

/**
 * 코드 규칙 가이드 화면을 그린다.
 */
export default function StartCode() {
  return (
    <GuidePage>
      <GuideSection title="코드 규칙">
        <GuideDescription>
          규칙의 원본은 <code>front/CLAUDE.md</code>입니다. 이 화면은 그
          요약입니다. 5년차 프론트 개발자가 설명 없이 읽고 고칠 수 있게 씁니다.
          짧은 코드보다 읽히는 코드를 고릅니다. {LINT_BADGE} 표시는{" "}
          <code>npm run lint</code>가 에러로 알려주는 규칙입니다.
        </GuideDescription>

        <GuideTable title="코드 규칙">
          <thead>
            <tr>
              <th scope="col">규칙</th>
              <th scope="col">검사</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <>
                  import는 상대 경로(<code>./</code>, <code>../</code>) 대신{" "}
                  <code>@/</code> 별칭 (<code>@/</code> = <code>src/</code>)
                </>
              </td>
              <td>{LINT_BADGE}</td>
            </tr>
            <tr>
              <td>
                <>
                  이름이 있는 함수는 <code>function</code>으로 선언. 화살표
                  함수는 다른 함수에 바로 넘기는 콜백에만
                </>
              </td>
              <td>{LINT_BADGE}</td>
            </tr>
            <tr>
              <td>
                <>
                  API 호출은 <code>@/api/axios</code>의 <code>axios</code>.
                  axios 라이브러리와 <code>fetch</code>를 직접 쓰지 않음
                </>
              </td>
              <td>{LINT_BADGE}</td>
            </tr>
            <tr>
              <td>중첩 삼항을 쓰지 않음</td>
              <td>{LINT_BADGE}</td>
            </tr>
            <tr>
              <td>
                <>
                  화면은 폴더로 된 공통 컴포넌트를 진입 파일(
                  <code>form/Form</code>, <code>layerModal/LayerModal</code>{" "}
                  등)에서만 가져옴
                </>
              </td>
              <td>{LINT_BADGE}</td>
            </tr>
            <tr>
              <td>
                <>
                  고정 화면(홈 등)의 경로는 <code>src/router/routes.ts</code>의{" "}
                  <code>ROUTES</code>
                </>
              </td>
              <td></td>
            </tr>
            <tr>
              <td>
                <>
                  환경 분기는 <code>src/constants/env.ts</code>의{" "}
                  <code>IS_LOCAL</code>, <code>IS_DEV</code>,{" "}
                  <code>IS_PROD</code>
                </>
              </td>
              <td></td>
            </tr>
            <tr>
              <td>
                <>
                  조건이 길면 변수로 빼서 이름을 붙임 (
                  <code>const isEditable = ...</code>)
                </>
              </td>
              <td></td>
            </tr>
            <tr>
              <td>
                복잡한 제네릭·조건부 타입, 여러 단계의 reduce, 과한 추상화를
                쓰지 않음. 꼭 필요하면 이유를 주석으로
              </td>
              <td></td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideUsage>
          <GuideGood
            title="function 선언, 콜백만 화살표"
            code={
              "function handleSave() {\n  const nameList = userList.map((user) => user.userNm);\n}"
            }
          >
            이름이 있는 함수는 모두 function으로 선언합니다.
          </GuideGood>
          <GuideBad
            title="이름 붙인 화살표 함수"
            code={
              "const handleSave = () => {\n  const nameList = userList.map((user) => user.userNm);\n};"
            }
          >
            린트 에러가 납니다.
          </GuideBad>
        </GuideUsage>
        <GuideNote>
          같은 패턴의 화면은 파일 구성, 화면 구성, 코드 순서, 이름이 모두 같아야
          합니다. 새 화면은 같은 패턴의 기존 화면을 그대로 옮기고 대상만
          바꿉니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="주석">
        <GuideDescription>
          주석은 JSDoc(/** ... */)으로, 한국어로 씁니다.
        </GuideDescription>

        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted">
          <li>
            <b>파일 주석:</b> 모든 파일의 맨 위(import보다 위)에 이 파일이
            무엇인지 씁니다.
          </li>
          <li>
            <b>대상:</b> export하는 것(컴포넌트, 함수, 훅, 상수, 타입)과 파일
            안의 함수. 타입과 props는 필드마다 답니다.
          </li>
          <li>
            <b>문장 끝:</b> 파일 주석과 함수 주석은 문장(<code>~한다</code>
            )으로, 그 밖의 주석은 명사형(<code>~함</code>, <code>~음</code>,{" "}
            <code>~ 여부</code>)으로 끝냅니다.
          </li>
          <li>
            <b>함수:</b> 한 줄 설명 뒤에 <code>@param</code>,{" "}
            <code>@returns</code>, 던지면 <code>@throws</code>. 타입은 다시 쓰지
            않습니다. 객체·배열은 항목마다 (<code>@param options.id</code>,{" "}
            <code>@param menuList[].path</code>)
          </li>
          <li>
            <b>배치:</b> 대상 바로 윗줄에 달고, 주석이 달린 항목 사이에는 빈
            줄을 하나 둡니다. JSX도 같습니다.
          </li>
          <li>
            <b>코드 중간:</b> 조건문(<code>if</code>, 삼항, <code>&&</code>{" "}
            렌더링, <code>switch</code>)에는 왜 갈라지는지 <code>//</code>{" "}
            주석을 꼭 답니다. 코드를 그대로 읽은 주석은 쓰지 않습니다.
          </li>
        </ul>
        <GuideCode title="menuUtil.ts">{COMMENT_CODE}</GuideCode>
        <GuideUsage>
          <GuideGood
            title="윗줄에 JSDoc"
            code={
              "type ButtonProps = {\n  /** 모양. 기본 `line` */\n  variant?: ButtonVariantType;\n\n  /** 처리 중 여부 */\n  loading?: boolean;\n};"
            }
          >
            편집기에서 마우스를 올리면 툴팁으로 보이고, 빈 줄로 항목 이름이 눈에
            들어옵니다.
          </GuideGood>
          <GuideBad
            title="같은 줄 끝 주석"
            code={
              "type ButtonProps = {\n  variant?: ButtonVariantType; // 모양\n  loading?: boolean; // 처리 중\n};"
            }
          >
            VS Code가 툴팁으로 보여주지 않습니다.
          </GuideBad>
        </GuideUsage>
      </GuideSection>
    </GuidePage>
  );
}
