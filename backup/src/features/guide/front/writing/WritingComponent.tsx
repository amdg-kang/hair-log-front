/**
 * 프론트 가이드의 가이드 컴포넌트 화면(`/guide/front/writing/component`)을 정의한다.
 *
 * 가이드 화면을 만드는 가이드 컴포넌트(`src/features/guide/`)의 폴더·파일과 목록을 보여주고,
 * 폼 입력 화면처럼 컴포넌트마다 구역을 두어 화면의 위치, props, 예제를 보여준다. 맨 끝에 맞는 쓰임과 틀린 쓰임을 둔다.
 * 만드는 순서는 가이드 작성법 화면(`WritingMethod.tsx`)에 있다.
 */
import { GuideComponentSection } from "@/features/guide/GuideComponentPage";
import { GuideCode } from "@/features/guide/GuideCode";
import { GuideExample } from "@/features/guide/GuideExample";
import {
  GuideDescription,
  GuideHeading,
  GuideLink,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
import { GuideProp, GuidePropsTable } from "@/features/guide/GuidePropsTable";
import { GuideScreenLocator } from "@/features/guide/GuideScreenPicture";
import { GuideNote, GuideTable } from "@/features/guide/GuideTable";
import {
  GuideBad,
  GuideGood,
  GuideUsage,
  GuideUsageSection,
} from "@/features/guide/GuideUsage";

/** 가이드 컴포넌트의 폴더와 파일 */
const FOLDER_TREE_CODE = `src/features/guide/
├─ GuidePage.tsx            GuidePage, GuideSection, GuideDescription, GuideHeading, GuideLink
├─ GuideComponentPage.tsx   GuideComponentPage, GuidePropsSection, GuideComponentSection
├─ GuideUtilPage.tsx        GuideUtilPage
├─ GuidePropsTable.tsx      GuidePropsTable, GuideProp
├─ GuideFunction.tsx        GuideFunctionSection, GuideFunctionTable, GuideFunction,
│                           GuideParam, GuideReturn, GuideSee
├─ GuideExample.tsx         GuideExampleSection, GuideExample, GuideHint, GuideCase
├─ GuideUsage.tsx           GuideUsageSection, GuideUsage, GuideGood, GuideBad
├─ GuideTable.tsx           GuideTable, GuideNote
├─ GuideCode.tsx            GuideCode
├─ GuideArea.tsx            GuideAreaView, GuideAreaMap, GuideArea, GuideAreaLabel,
│                           GuideAreaNo, GuideBar, GuidePhone, GuideDeviceHead
├─ GuideScreenPicture.tsx   가이드 작성법·이 화면의 그림 (화면의 위치 등)
├─ GuideSummary.tsx         가져오기 구역 (틀이 안에서 씀)
├─ GuideExampleCell.tsx     표의 예제 칸 (표가 안에서 씀)
├─ guideXxxUtil.ts          가이드 컴포넌트가 쓰는 함수
└─ front/                   가이드 화면 파일과 예제 (example/<화면>/)
   ├─ start/                시작하기 (StartXxx.tsx)
   ├─ component/            공통 컴포넌트 (ComponentXxx.tsx)
   ├─ util/                 유틸 (UtilXxx.tsx)
   └─ writing/              가이드 작성 (가이드 작성법, 이 화면)`;

/**
 * 가이드 컴포넌트 화면을 그린다.
 */
export default function WritingComponent() {
  return (
    <GuidePage>
      <GuideSection title="가이드 컴포넌트 목록">
        <GuideDescription>
          가이드 화면은 아래 가이드 컴포넌트를 조합해 만듭니다. 쓰는 파일은
          개발자가 처음 여는 화면 파일(시작하기 <code>StartXxx.tsx</code>, 공통
          컴포넌트 <code>ComponentXxx.tsx</code>, 유틸 <code>UtilXxx.tsx</code>)
          중 그 컴포넌트를 직접 쓰는 곳입니다. 이름을 누르면 그 컴포넌트의
          구역(화면의 위치, props, 예제)으로 갑니다. 만드는 순서는 가이드 작성법
          화면에 있습니다.
        </GuideDescription>

        <GuideHeading>폴더와 파일</GuideHeading>
        <GuideCode lang="text" title="가이드 컴포넌트가 있는 곳">
          {FOLDER_TREE_CODE}
        </GuideCode>

        <GuideHeading>컴포넌트 목록</GuideHeading>
        <GuideTable title="가이드 컴포넌트 목록">
          <thead>
            <tr>
              <th scope="col">가이드 컴포넌트</th>
              <th scope="col">쓰는 파일</th>
              <th scope="col">하는 일</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <GuideLink target="GuidePage">GuidePage</GuideLink>
              </th>
              <td>
                <>
                  <code>StartXxx.tsx</code>
                </>
              </td>
              <td>
                <>
                  시작하기 화면의 맨 바깥. 화면 머리와 목차를 그림. 공통
                  컴포넌트·유틸 화면은 틀이 안에서 쓰므로{" "}
                  <code>ComponentXxx.tsx</code>·<code>UtilXxx.tsx</code>에는
                  쓰지 않음
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideComponentPage">
                  GuideComponentPage
                </GuideLink>
              </th>
              <td>
                <>
                  <code>ComponentXxx.tsx</code>
                </>
              </td>
              <td>
                <>
                  공통 컴포넌트 화면의 맨 바깥. 안에서 <code>GuidePage</code>를
                  쓰고 가져오기 구역을 그림
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideUtilPage">GuideUtilPage</GuideLink>
              </th>
              <td>
                <>
                  <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>
                  유틸 화면의 맨 바깥. 안에서 <code>GuidePage</code>를 쓰고
                  가져오기 구역을 그림
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideSection">GuideSection</GuideLink>
              </th>
              <td>
                <>
                  <code>StartXxx.tsx</code>
                </>
              </td>
              <td>
                <>
                  구역. <code>ComponentXxx.tsx</code>·<code>UtilXxx.tsx</code>
                  에서는 정해진 구역 컴포넌트(<code>
                    GuidePropsSection
                  </code>{" "}
                  등)가 안에서 씀
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideDescription">
                  GuideDescription
                </GuideLink>
              </th>
              <td>
                <>
                  <code>StartXxx.tsx</code>, <code>ComponentXxx.tsx</code>,{" "}
                  <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>제목 아래 설명</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideHeading">GuideHeading</GuideLink>
              </th>
              <td>
                <>
                  <code>StartXxx.tsx</code>
                </>
              </td>
              <td>
                <>구역 안의 소제목</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuidePropsSection">
                  GuidePropsSection
                </GuideLink>
              </th>
              <td>
                <>
                  <code>ComponentXxx.tsx</code>
                </>
              </td>
              <td>
                <>Props 구역</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideFunctionSection">
                  GuideFunctionSection
                </GuideLink>
              </th>
              <td>
                <>
                  <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>함수 구역</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideExampleSection">
                  GuideExampleSection
                </GuideLink>
              </th>
              <td>
                <>
                  <code>ComponentXxx.tsx</code>, <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>예제 구역</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideUsageSection">
                  GuideUsageSection
                </GuideLink>
              </th>
              <td>
                <>
                  <code>ComponentXxx.tsx</code>, <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>이렇게 쓰세요 구역</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideComponentSection">
                  GuideComponentSection
                </GuideLink>
              </th>
              <td>
                <>
                  <code>ComponentXxx.tsx</code>
                </>
              </td>
              <td>
                <>컴포넌트가 여러 개인 화면(폼 입력 등)의 컴포넌트별 구역</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuidePropsTable">GuidePropsTable</GuideLink>
              </th>
              <td>
                <>
                  <code>ComponentXxx.tsx</code>
                </>
              </td>
              <td>
                <>props 표</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideProp">GuideProp</GuideLink>
              </th>
              <td>
                <>
                  <code>ComponentXxx.tsx</code>
                </>
              </td>
              <td>
                <>props 표의 행</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideFunctionTable">
                  GuideFunctionTable
                </GuideLink>
              </th>
              <td>
                <>
                  <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>함수 표</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideFunction">GuideFunction</GuideLink>
              </th>
              <td>
                <>
                  <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>함수 표의 행</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideParam">GuideParam</GuideLink>
              </th>
              <td>
                <>
                  <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>행 안의 파라미터</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideReturn">GuideReturn</GuideLink>
              </th>
              <td>
                <>
                  <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>행 안의 반환값</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideSee">GuideSee</GuideLink>
              </th>
              <td>
                <>
                  <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>행 안의 함께 보기</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideExample">GuideExample</GuideLink>
              </th>
              <td>
                <>
                  <code>ComponentXxx.tsx</code>, <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>예제 파일을 실행하고 코드를 보여주는 카드</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideHint">GuideHint</GuideLink>
              </th>
              <td>
                <>
                  <code>ComponentXxx.tsx</code>, <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>카드 안의 한 줄 도움말</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideCase">GuideCase</GuideLink>
              </th>
              <td>
                <>
                  <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>카드 안의 동작 표 행</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideUsage">GuideUsage</GuideLink>
              </th>
              <td>
                <>
                  <code>ComponentXxx.tsx</code>, <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>맞는 예·틀린 예 한 쌍</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideGood">GuideGood</GuideLink>
              </th>
              <td>
                <>
                  <code>ComponentXxx.tsx</code>, <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>맞는 예</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideBad">GuideBad</GuideLink>
              </th>
              <td>
                <>
                  <code>ComponentXxx.tsx</code>, <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>틀린 예</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideNote">GuideNote</GuideLink>
              </th>
              <td>
                <>
                  <code>StartXxx.tsx</code>, <code>ComponentXxx.tsx</code>,{" "}
                  <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>안내·주의 상자</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideCode">GuideCode</GuideLink>
              </th>
              <td>
                <>
                  <code>StartXxx.tsx</code>, <code>ComponentXxx.tsx</code>,{" "}
                  <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>코드 상자</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideTable">GuideTable</GuideLink>
              </th>
              <td>
                <>
                  <code>StartXxx.tsx</code>, <code>ComponentXxx.tsx</code>,{" "}
                  <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>설명 표</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideLink">GuideLink</GuideLink>
              </th>
              <td>
                <>
                  <code>StartXxx.tsx</code>, <code>ComponentXxx.tsx</code>,{" "}
                  <code>UtilXxx.tsx</code>
                </>
              </td>
              <td>
                <>같은 화면 안의 링크</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideAreaView">GuideAreaView</GuideLink>
              </th>
              <td>
                <>그림이 필요한 화면</>
              </td>
              <td>
                <>그림과 영역 표</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideAreaMap">GuideAreaMap</GuideLink>
              </th>
              <td>
                <>그림이 필요한 화면</>
              </td>
              <td>
                <>영역 하나를 칠해 둔 그림</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideArea">GuideArea</GuideLink>
              </th>
              <td>
                <>그림이 필요한 화면</>
              </td>
              <td>
                <>그림의 영역</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideAreaLabel">GuideAreaLabel</GuideLink>
              </th>
              <td>
                <>그림이 필요한 화면</>
              </td>
              <td>
                <>영역의 번호와 이름</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideAreaNo">GuideAreaNo</GuideLink>
              </th>
              <td>
                <>그림이 필요한 화면</>
              </td>
              <td>
                <>영역 번호</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideBar">GuideBar</GuideLink>
              </th>
              <td>
                <>그림이 필요한 화면</>
              </td>
              <td>
                <>흉내 낸 내용(회색 막대)</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuidePhone">GuidePhone</GuideLink>
              </th>
              <td>
                <>그림이 필요한 화면</>
              </td>
              <td>
                <>휴대폰 틀</>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <GuideLink target="GuideDeviceHead">GuideDeviceHead</GuideLink>
              </th>
              <td>
                <>그림이 필요한 화면</>
              </td>
              <td>
                <>PC·모바일 고르기 줄</>
              </td>
            </tr>
            <tr>
              <th scope="row">안에서만 쓰는 것</th>
              <td>쓰지 않음</td>
              <td>
                <>
                  <code>GuideTitle</code>, <code>GuideTocNo</code>,{" "}
                  <code>GuideSummary</code>, <code>GuideExampleCell</code>,{" "}
                  <code>GuideCodeHighlight</code>,{" "}
                  <code>GuideScreenLocator</code> 등 그림. 다른 가이드
                  컴포넌트나 가이드 작성 화면이 안에서 씁니다. 구역을 두지
                  않습니다.
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>

      <GuideComponentSection component="GuidePage">
        <GuideDescription>
          시작하기 화면 파일(<code>StartXxx.tsx</code>)의 맨 바깥에 씁니다. 화면
          머리와 목차를 그립니다.
        </GuideDescription>
        <GuideScreenLocator screen="start" no={1} />
        <GuideNote>
          <code>ComponentXxx.tsx</code>·<code>UtilXxx.tsx</code>에는 쓰지
          않습니다. <code>GuideComponentPage</code>·<code>GuideUtilPage</code>가
          안에서 이 틀을 쓰고 <code>kind</code>·<code>pathList</code>를
          넘깁니다. 화면 파일에는 틀을 하나만 씁니다. 예제는 틀을 예제 결과 안에
          한 번 더 그린 것이라, 화면 머리에 지금 연 메뉴의 제목이 보입니다.
        </GuideNote>
        <GuidePropsTable>
          <GuideProp
            name="kind"
            type='"tag" | "call" | "util"'
            example="GuideComponentPageExample"
          >
            <b>틀이 넘김.</b> 화면의 종류입니다. <code>GuideComponentPage</code>
            ·<code>GuideUtilPage</code>가 안에서 넘기는 값이라{" "}
            <code>StartXxx.tsx</code>에서는 넘기지 않습니다.
          </GuideProp>
          <GuideProp
            name="pathList"
            type="string[]"
            defaultValue="[]"
            example="GuideComponentPageExample"
          >
            <b>틀이 넘김.</b> 화면이 보여주는 파일의 경로 목록입니다. 함수 표가
            유틸 파일을 읽을 때 씁니다. <code>StartXxx.tsx</code>에서는 넘기지
            않습니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuidePageExample"
          >
            구역들(<code>GuideSection</code>)입니다. <code>StartXxx.tsx</code>는
            이것만 넘깁니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuidePageExample"
          focus="GuidePage"
          title="시작하기 화면의 틀"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideComponentPage">
        <GuideDescription>
          공통 컴포넌트 화면의 맨 바깥입니다. 화면 머리, 목차, 가져오기 구역을
          그립니다.
        </GuideDescription>
        <GuideScreenLocator screen="component" no={1} />
        <GuidePropsTable>
          <GuideProp
            name="path"
            type="string | string[]"
            required
            example={[
              "GuideComponentPageExample",
              "GuideComponentPageImportExample",
            ]}
          >
            컴포넌트 파일의 경로입니다. <code>src/</code> 아래, 확장자는 뺍니다.
            파일이 여럿이면 배열로 적습니다. 가져오기 구역을 이 파일에서
            만듭니다.
          </GuideProp>
          <GuideProp
            name="importCode"
            type="string"
            example="GuideComponentPageImportExample"
          >
            import 줄입니다. 경로로 만든 줄이 맞지 않을 때만 직접 적습니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideComponentPageExample"
          >
            가져오기 구역의 설명(<code>GuideDescription</code>, 첫 번째 자식)과
            구역들입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideComponentPageExample"
          focus="GuideComponentPage"
          title="공통 컴포넌트 화면의 틀"
        >
          첫 번째 자식의 <code>GuideDescription</code>은 가져오기 구역의 설명이
          됩니다.
        </GuideExample>
        <GuideExample
          file="GuideComponentPageImportExample"
          focus="GuideComponentPage"
          title="import 줄 직접 적기"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideUtilPage">
        <GuideDescription>
          유틸 화면의 맨 바깥입니다. 화면 머리, 목차, 가져오기 구역을 그립니다.
        </GuideDescription>
        <GuideScreenLocator screen="util" no={1} />
        <GuidePropsTable>
          <GuideProp
            name="path"
            type="string"
            required
            example="GuideUtilPageExample"
          >
            유틸 파일의 경로입니다. (<code>utils/dateUtil</code>) 함수 표가 이
            파일의 함수와 행을 견줍니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideUtilPageExample"
          >
            가져오기 구역의 설명(<code>GuideDescription</code>, 첫 번째 자식)과
            구역들입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideUtilPageExample"
          focus="GuideUtilPage"
          title="유틸 화면의 틀"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideSection">
        <GuideDescription>
          구역입니다. 시작하기 화면은 이것으로 구역을 나눕니다. Props·예제 같은
          정해진 구역 컴포넌트도 안에서 이것을 씁니다.
        </GuideDescription>
        <GuideScreenLocator screen="start" no={2} />
        <GuidePropsTable>
          <GuideProp
            name="title"
            type="string"
            required
            example="GuideSectionExample"
          >
            제목입니다. 목차의 1단계 항목이자 바로가기 대상 이름이 되므로 한
            화면에서 겹치지 않게 합니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideSectionExample"
          >
            설명(<code>GuideDescription</code>, 첫 번째 자식)과 내용입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideSectionExample"
          focus="GuideSection"
          title="구역과 설명"
        >
          예제 결과 안의 제목은 이 화면의 목차에 들어가지 않습니다.
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="GuideDescription">
        <GuideDescription>
          제목 아래 설명입니다. 제목이 있는 가이드 컴포넌트(틀, 구역, 표)의 첫
          번째 자식으로 둡니다.
        </GuideDescription>
        <GuideScreenLocator screen="start" no={3} />
        <GuidePropsTable>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideDescriptionExample"
          >
            설명입니다. 구역의 공통 설명 뒤에 붙으므로 그 화면에만 해당하는
            설명만 씁니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideDescriptionExample"
          focus="GuideDescription"
          title="제목 아래 설명"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideHeading">
        <GuideDescription>
          구역 안의 소제목입니다. 목차의 2단계 항목이 됩니다.
        </GuideDescription>
        <GuideScreenLocator screen="start" no={4} />
        <GuidePropsTable>
          <GuideProp
            name="children"
            type="string"
            required
            example="GuideHeadingExample"
          >
            소제목입니다. 바로가기 대상 이름이 되므로 한 화면에서 겹치지 않게
            합니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideHeadingExample"
          focus="GuideHeading"
          title="소제목"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuidePropsSection">
        <GuideDescription>
          공통 컴포넌트 화면의 Props 구역입니다. 제목과 공통 설명을 넣습니다.
        </GuideDescription>
        <GuideScreenLocator screen="component" no={3} />
        <GuidePropsTable>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuidePropsSectionExample"
          >
            그 화면만의 설명(<code>GuideDescription</code>, 첫 번째 자식)과
            props 표들입니다. 제목은 Props(함수로 호출하는 컴포넌트는
            옵션)입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuidePropsSectionExample"
          focus="GuidePropsSection"
          title="Props 구역"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideFunctionSection">
        <GuideDescription>
          유틸 화면의 함수 구역입니다. 제목과 공통 설명을 넣습니다.
        </GuideDescription>
        <GuideScreenLocator screen="util" no={3} />
        <GuidePropsTable>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideFunctionSectionExample"
          >
            그 화면만의 설명과 함수 표입니다. 제목은 함수입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideFunctionSectionExample"
          focus="GuideFunctionSection"
          title="함수 구역"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideExampleSection">
        <GuideDescription>
          예제 구역입니다. 제목과 공통 설명(기기 고르기, 코드 펼치기)을
          넣습니다.
        </GuideDescription>
        <GuideScreenLocator screen="component" no={7} />
        <GuidePropsTable>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideExampleSectionExample"
          >
            그 화면만의 설명과 예제 카드들입니다. 제목은 예제입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideExampleSectionExample"
          focus="GuideExampleSection"
          title="예제 구역"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideUsageSection">
        <GuideDescription>
          이렇게 쓰세요 구역입니다. 리뷰에서 자주 고치는 것들이라는 공통 설명을
          넣습니다.
        </GuideDescription>
        <GuideScreenLocator screen="component" no={10} />
        <GuidePropsTable>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideUsageExample"
          >
            그 화면만의 설명과 맞는 예·틀린 예들(<code>GuideUsage</code>)입니다.
            제목은 이렇게 쓰세요입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideUsageExample"
          focus="GuideUsageSection"
          title="맞는 예와 틀린 예"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideComponentSection">
        <GuideDescription>
          컴포넌트가 여러 개인 화면(폼 입력, 조회 조건, 이 화면)에서 Props와
          예제 구역 대신 컴포넌트마다 두는 구역입니다.
        </GuideDescription>
        <GuideNote>
          Badge 화면에는 없어 위치 그림을 두지 않습니다. Props 구역(③)과 같은
          자리에 컴포넌트마다 하나씩 둡니다.
        </GuideNote>
        <GuidePropsTable>
          <GuideProp
            name="component"
            type="string"
            required
            example="GuideComponentSectionExample"
          >
            컴포넌트 이름입니다. 구역 제목이 되고, 안의 props 표가 이 이름을
            씁니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideComponentSectionExample"
          >
            설명, props 표, 그 컴포넌트의 예제입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideComponentSectionExample"
          focus="GuideComponentSection"
          title="컴포넌트별 구역"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuidePropsTable">
        <GuideDescription>
          공통 컴포넌트의 props 표입니다. 행은 <code>GuideProp</code>으로
          넣습니다.
        </GuideDescription>
        <GuideScreenLocator screen="component" no={5} />
        <GuidePropsTable>
          <GuideProp
            name="component"
            type="string"
            example="GuidePropsTableExample"
          >
            컴포넌트 이름입니다. 표 제목과 바로가기 대상 이름이 됩니다.{" "}
            <code>GuideComponentSection</code> 안에서는 생략하고, 제목이 Props가
            됩니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuidePropsTableExample"
          >
            설명(<code>GuideDescription</code>, 첫 번째 자식)과 행들(
            <code>GuideProp</code>)입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuidePropsTableExample"
          focus="GuidePropsTable"
          title="props 표"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideProp">
        <GuideDescription>
          props 표의 행입니다. <code>GuidePropsTable</code> 안에 둡니다.
        </GuideDescription>
        <GuideScreenLocator screen="component" no={6} />
        <GuidePropsTable>
          <GuideProp
            name="name"
            type="string"
            required
            example="GuidePropExample"
          >
            prop 이름입니다.
          </GuideProp>
          <GuideProp
            name="type"
            type="string"
            required
            example="GuidePropExample"
          >
            타입입니다. 컴포넌트 코드에 적힌 그대로 씁니다.
          </GuideProp>
          <GuideProp
            name="defaultValue"
            type="string"
            example="GuidePropExample"
          >
            기본값입니다. 문자열 값은 따옴표까지 씁니다. 없으면 —로 보입니다.
          </GuideProp>
          <GuideProp
            name="required"
            type="boolean"
            defaultValue="false"
            example="GuidePropExample"
          >
            꼭 넘겨야 하는 prop인지 여부입니다. 필수 표시가 붙습니다.
          </GuideProp>
          <GuideProp
            name="example"
            type="string | string[]"
            required
            example="GuidePropExample"
          >
            이 prop을 쓰는 예제의 파일 이름입니다. 여럿이면 배열입니다. 빠뜨리면
            빌드가 실패합니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuidePropExample"
          >
            설명입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuidePropExample"
          focus="GuideProp"
          title="props 표의 행"
        >
          표의 예제 칸이 이 카드를 가리키도록 예제 이름을 적었습니다.
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="GuideFunctionTable">
        <GuideDescription>
          유틸의 함수 표입니다. 표 제목은 유틸 파일 이름입니다. 유틸 파일이
          내보내는 함수와 행을 견줘, 빠뜨린 함수나 없는 함수를 표 위에 알립니다.
        </GuideDescription>
        <GuideScreenLocator screen="util" no={4} />
        <GuidePropsTable>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideFunctionTableExample"
          >
            설명(<code>GuideDescription</code>, 첫 번째 자식)과 행들(
            <code>GuideFunction</code>)입니다. 유틸 파일의 함수마다 행이 있어야
            합니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideFunctionTableExample"
          focus="GuideFunctionTable"
          title="함수 표"
        >
          함수 표는 틀의 <code>path</code>로 유틸 파일을 읽으므로 틀 안에
          그렸습니다. 코드에는 <code>formatDate</code> 행만 보입니다.
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="GuideFunction">
        <GuideDescription>
          함수 표의 행입니다. <code>GuideFunctionTable</code> 안에 둡니다.
        </GuideDescription>
        <GuideScreenLocator screen="util" no={5} />
        <GuidePropsTable>
          <GuideProp
            name="name"
            type="string"
            required
            example="GuideFunctionExample"
          >
            함수 이름입니다.
          </GuideProp>
          <GuideProp
            name="example"
            type="string | string[]"
            required
            example="GuideFunctionExample"
          >
            이 함수를 쓰는 예제의 파일 이름입니다. 여럿이면 배열입니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideFunctionExample"
          >
            한 줄 설명과 파라미터, 반환값, 함께 보기입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideFunctionExample"
          focus="GuideFunction"
          title="함수 표의 행"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideParam">
        <GuideDescription>
          함수의 파라미터입니다. <code>GuideFunction</code> 안에 둡니다.
        </GuideDescription>
        <GuideScreenLocator screen="util" no={6} />
        <GuidePropsTable>
          <GuideProp
            name="name"
            type="string"
            required
            example="GuideParamExample"
          >
            파라미터 이름입니다.
          </GuideProp>
          <GuideProp
            name="type"
            type="string"
            required
            example="GuideParamExample"
          >
            타입입니다.
          </GuideProp>
          <GuideProp
            name="defaultValue"
            type="string"
            example="GuideFunctionTableExample"
          >
            기본값입니다. 있으면 이름 뒤에 ?를 붙여 생략할 수 있는 파라미터로
            보여줍니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideParamExample"
          >
            설명입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideParamExample"
          focus="GuideParam"
          title="파라미터"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideReturn">
        <GuideDescription>
          함수의 반환값입니다. <code>GuideFunction</code> 안에 둡니다.
        </GuideDescription>
        <GuideScreenLocator screen="util" no={7} />
        <GuidePropsTable>
          <GuideProp
            name="type"
            type="string"
            required
            example="GuideReturnExample"
          >
            반환 타입입니다. 돌려주는 값이 없는 함수는 이 컴포넌트를 두지 않고,
            표에는 void로 보입니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideReturnExample"
          >
            설명입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideReturnExample"
          focus="GuideReturn"
          title="반환값"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideSee">
        <GuideDescription>
          함께 볼 함수입니다. <code>GuideFunction</code> 안에 둡니다.
        </GuideDescription>
        <GuideScreenLocator screen="util" no={8} />
        <GuidePropsTable>
          <GuideProp
            name="children"
            type="string"
            required
            example="GuideSeeExample"
          >
            함께 볼 같은 화면의 함수 이름입니다. 그 함수의 행으로 가는 링크가
            됩니다. 표에 없는 함수면 빨갛게 알립니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideSeeExample"
          focus="GuideSee"
          title="함께 보기"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideExample">
        <GuideDescription>
          예제 카드입니다. <code>file</code>의 예제 파일을 실행한 결과와 코드를
          보여줍니다. 제목 옆의 prop 버튼은 이 예제를 가리키는 표의 행에서
          자동으로 만듭니다.
        </GuideDescription>
        <GuideScreenLocator screen="component" no={8} />
        <GuidePropsTable>
          <GuideProp
            name="file"
            type="string"
            required
            example="GuideExampleBasicExample"
          >
            예제 파일 이름입니다. 확장자는 뺍니다. 화면의 예제 폴더에서
            찾습니다. 기기마다 파일이 다르면 <code>PC</code> / <code>MO</code>를
            붙이기 전 이름입니다.
          </GuideProp>
          <GuideProp
            name="title"
            type="string"
            required
            example="GuideExampleBasicExample"
          >
            제목입니다. 목차와 표의 예제 칸에도 보입니다.
          </GuideProp>
          <GuideProp
            name="device"
            type='"pc" | "mobile"'
            example="GuideExampleDeviceExample"
          >
            한 기기 전용이면 그 기기입니다. 없으면 PC·모바일 공통이고 결과
            위에서 골라 봅니다.
          </GuideProp>
          <GuideProp
            name="focus"
            type="string"
            example="GuideExampleFocusExample"
          >
            예제 코드에서 줄을 칠해 강조할 컴포넌트 이름입니다. 그 태그가
            시작하는 줄부터 닫는 줄까지 칠하고 이름 꼬리표를 붙입니다. 상위
            컴포넌트 안에 있는 컴포넌트의 예제에 줍니다. 코드를 고치면 칠하지
            않습니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            example={["GuideExampleBasicExample", "GuideCaseExample"]}
          >
            제목 아래 설명입니다. 안에 <code>GuideHint</code>와{" "}
            <code>GuideCase</code>를 둘 수 있습니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideExampleBasicExample"
          focus="GuideExample"
          title="예제 카드와 도움말"
        >
          예제 결과 안에 예제 카드를 한 번 더 그렸습니다.
        </GuideExample>
        <GuideExample
          file="GuideExampleDeviceExample"
          focus="GuideExample"
          title="한 기기 전용"
        />
        <GuideExample
          file="GuideExampleFocusExample"
          title="코드에서 컴포넌트 강조"
          focus="GuideExample"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideHint">
        <GuideDescription>
          예제 카드의 코드 위에 보여줄 한 줄 도움말입니다.{" "}
          <code>GuideExample</code> 안에 둡니다.
        </GuideDescription>
        <GuideScreenLocator screen="component" no={9} />
        <GuidePropsTable>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideHintExample"
          >
            도움말입니다. (예: color 값을 바꿔 보세요)
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideHintExample"
          focus="GuideHint"
          title="코드 위 도움말"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideCase">
        <GuideDescription>
          예제 카드 안의 동작 표의 행입니다. 유틸 함수의 경계에 있는 입력(말일,
          빈 값 등)의 결과를 보여줍니다. <code>GuideExample</code> 안에 둡니다.
        </GuideDescription>
        <GuideScreenLocator screen="util" no={11} />
        <GuidePropsTable>
          <GuideProp
            name="call"
            type="string"
            required
            example="GuideCaseExample"
          >
            호출 코드입니다.
          </GuideProp>
          <GuideProp
            name="result"
            type="string"
            required
            example="GuideCaseExample"
          >
            결과입니다. 함수를 실제로 불러 확인한 값을 씁니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideCaseExample"
          >
            왜 그 결과가 나오는지 씁니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideCaseExample"
          focus="GuideCase"
          title="동작 표"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideUsage">
        <GuideDescription>
          맞는 예와 틀린 예 한 쌍을 나란히 놓습니다. 좁은 화면에서는 위아래로
          놓습니다.
        </GuideDescription>
        <GuideScreenLocator screen="component" no={11} />
        <GuidePropsTable>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideUsagePairExample"
          >
            맞는 예(<code>GuideGood</code>)와 틀린 예(<code>GuideBad</code>)
            입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideUsagePairExample"
          focus="GuideUsage"
          title="맞는 예와 틀린 예 한 쌍"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideGood">
        <GuideDescription>
          맞는 예입니다. <code>GuideUsage</code> 안의 앞에 둡니다.
        </GuideDescription>
        <GuideScreenLocator screen="component" no={12} />
        <GuidePropsTable>
          <GuideProp
            name="title"
            type="string"
            required
            example="GuideGoodExample"
          >
            제목입니다.
          </GuideProp>
          <GuideProp
            name="code"
            type="string"
            required
            example="GuideGoodExample"
          >
            코드입니다. 실행하지 않습니다. 줄바꿈은 <code>\n</code>입니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideGoodExample"
          >
            코드 아래 설명입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideGoodExample"
          focus="GuideGood"
          title="맞는 예"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideBad">
        <GuideDescription>
          틀린 예입니다. <code>GuideUsage</code> 안의 뒤에 둡니다.
        </GuideDescription>
        <GuideScreenLocator screen="component" no={13} />
        <GuidePropsTable>
          <GuideProp
            name="title"
            type="string"
            required
            example="GuideBadExample"
          >
            제목입니다.
          </GuideProp>
          <GuideProp
            name="code"
            type="string"
            required
            example="GuideBadExample"
          >
            코드입니다. 실행하지 않습니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideBadExample"
          >
            왜 틀렸는지 씁니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample file="GuideBadExample" focus="GuideBad" title="틀린 예" />
      </GuideComponentSection>

      <GuideComponentSection component="GuideNote">
        <GuideDescription>
          안내나 주의 문구를 색이 있는 상자로 그립니다.
        </GuideDescription>
        <GuideScreenLocator screen="start" no={7} />
        <GuidePropsTable>
          <GuideProp
            name="type"
            type='"info" | "warn" | "error"'
            defaultValue='"info"'
            example="GuideNoteExample"
          >
            종류입니다. <code>error</code>는 가이드를 잘못 만든 곳을 알릴 때만
            씁니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideNoteExample"
          >
            내용입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideNoteExample"
          focus="GuideNote"
          title="안내 상자"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideCode">
        <GuideDescription>
          실행하지 않는 코드(명령, 폴더 구조, 코드 조각)를 짙은 상자에 그리고
          복사 버튼을 둡니다.
        </GuideDescription>
        <GuideScreenLocator screen="start" no={6} />
        <GuidePropsTable>
          <GuideProp
            name="lang"
            type='"tsx" | "text"'
            defaultValue='"tsx"'
            example="GuideCodeExample"
          >
            코드의 종류입니다. <code>text</code>는 색칠하지 않습니다. (명령,
            폴더 구조)
          </GuideProp>
          <GuideProp name="title" type="string" example="GuideCodeExample">
            코드 위에 보여줄 파일 이름이나 제목입니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="string"
            required
            example="GuideCodeExample"
          >
            보여줄 코드입니다. 길면 화면 파일 위쪽에 상수(<code>XXX_CODE</code>
            )로 둡니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideCodeExample"
          focus="GuideCode"
          title="코드 상자"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideTable">
        <GuideDescription>
          설명 표입니다. 업무 화면과 같은 표 모양과 모바일 카드를 씁니다.
        </GuideDescription>
        <GuideScreenLocator screen="start" no={5} />
        <GuidePropsTable>
          <GuideProp
            name="title"
            type="string"
            required
            example="GuideTableExample"
          >
            표 이름입니다. 화면에는 보이지 않고 화면 낭독기가 읽습니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideTableExample"
          >
            <code>&lt;thead&gt;</code>와 <code>&lt;tbody&gt;</code>입니다. 행은
            그 바로 아래에 두고, 행의 첫 칸이 항목 이름이면{" "}
            <code>&lt;th scope=&quot;row&quot;&gt;</code>로 씁니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideTableExample"
          focus="GuideTable"
          title="설명 표"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideLink">
        <GuideDescription>
          같은 화면의 바로가기 대상으로 옮겨 가는 링크입니다. 다른 화면으로는
          가지 않습니다.
        </GuideDescription>
        <GuideNote>
          화면의 정해진 자리가 없어 위치 그림을 두지 않습니다. 글 안 어디에나
          둡니다.
        </GuideNote>
        <GuidePropsTable>
          <GuideProp
            name="target"
            type="string"
            required
            example="GuideLinkExample"
          >
            옮겨 갈 바로가기 대상 이름입니다. 구역·소제목은 제목을 그대로
            적습니다.
          </GuideProp>
          <GuideProp
            name="variant"
            type='"chip" | "text"'
            defaultValue='"text"'
            example="GuideLinkExample"
          >
            모양입니다. <code>chip</code>은 둥근 꼬리표, <code>text</code>는
            글자 링크입니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideLinkExample"
          >
            링크 글자입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideLinkExample"
          focus="GuideLink"
          title="화면 안 링크"
        >
          누르면 이 화면의 그 구역으로 갑니다.
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="GuideAreaView">
        <GuideDescription>
          화면을 흉내 낸 그림과 그 영역 표를 함께 그립니다. 마우스를 올리면
          그림과 표에 같은 영역이 표시되고, 번호를 누르면 서로 옮겨 갑니다.
          가이드 작성법의 가이드 화면 구성과 화면 구성 화면이 씁니다.
        </GuideDescription>
        <GuideNote>
          화면의 정해진 자리가 없어 위치 그림을 두지 않습니다. 구역 안 어디에나
          둡니다.
        </GuideNote>
        <GuidePropsTable>
          <GuideProp
            name="group"
            type="string"
            required
            example="GuideAreaViewExample"
          >
            그림 이름입니다. 한 화면에 그림이 여럿이면 그림마다 다르게 줍니다.
          </GuideProp>
          <GuideProp
            name="title"
            type="string"
            required
            example="GuideAreaViewExample"
          >
            표 이름입니다. 화면 낭독기가 읽습니다.
          </GuideProp>
          <GuideProp
            name="columnList"
            type="ReactNode[]"
            required
            example="GuideAreaViewExample"
          >
            번호 열 뒤 열의 제목 목록입니다.
          </GuideProp>
          <GuideProp
            name="rowList"
            type="GuideAreaRowType[]"
            required
            example="GuideAreaViewExample"
          >
            표의 행 목록입니다. 행마다 <code>no</code>(그림의 영역 번호),{" "}
            <code>dev</code>, <code>cellList</code>(번호 뒤의 칸들)를 줍니다.
          </GuideProp>
          <GuideProp
            name="tableFirst"
            type="boolean"
            defaultValue="false"
            example="GuideAreaTableFirstExample"
          >
            표를 그림보다 먼저 그리는지 여부입니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideAreaViewExample"
          >
            그림입니다. 안에 <code>GuideArea</code>를 둡니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideAreaViewExample"
          focus="GuideAreaView"
          title="그림과 영역 표"
        >
          그림이나 표에 마우스를 올리면 같은 영역이 표시됩니다.
        </GuideExample>
        <GuideExample
          file="GuideAreaTableFirstExample"
          focus="GuideAreaView"
          title="표를 먼저"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideAreaMap">
        <GuideDescription>
          표 없이 그림만 그리고, 정한 영역 하나를 늘 칠해 둡니다. 번호는 링크가
          아니고 바로가기 대상도 붙이지 않아, 같은 그림을 한 화면에 여러 번
          그려도 됩니다. 이 화면의 화면의 위치가 씁니다.
        </GuideDescription>
        <GuideNote>
          화면의 정해진 자리가 없어 위치 그림을 두지 않습니다. 구역 안 어디에나
          둡니다.
        </GuideNote>
        <GuidePropsTable>
          <GuideProp
            name="markedNo"
            type="number"
            required
            example="GuideAreaMapExample"
          >
            늘 칠해 둘 영역의 번호입니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideAreaMapExample"
          >
            그림입니다. 안에 <code>GuideArea</code>를 둡니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideAreaMapExample"
          focus="GuideAreaMap"
          title="영역 하나 칠하기"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideArea">
        <GuideDescription>
          그림의 영역 하나입니다. <code>GuideAreaView</code>나{" "}
          <code>GuideAreaMap</code> 안에 둡니다.
        </GuideDescription>
        <GuideNote>
          화면의 정해진 자리가 없어 위치 그림을 두지 않습니다.{" "}
          <code>GuideAreaView</code>나 <code>GuideAreaMap</code> 안에 둡니다.
        </GuideNote>
        <GuidePropsTable>
          <GuideProp
            name="no"
            type="number"
            required
            example="GuideAreaViewExample"
          >
            영역 번호입니다. 표의 행과 같은 번호를 줍니다.
          </GuideProp>
          <GuideProp name="tag" type="string" example="GuideAreaViewExample">
            마우스를 올렸을 때 오른쪽 위에 보여줄 꼬리표(파일 이름 등)입니다.
          </GuideProp>
          <GuideProp
            name="tagClassName"
            type="string"
            defaultValue='"top-1.5 right-1.5"'
            example="GuideAreaViewExample"
          >
            꼬리표의 위치 클래스입니다.
          </GuideProp>
          <GuideProp
            name="dev"
            type="boolean"
            defaultValue="false"
            example="GuideAreaViewExample"
          >
            강조할 영역(개발하는 영역 등)인지 여부입니다. 강조색 점선으로
            그립니다.
          </GuideProp>
          <GuideProp
            name="mirror"
            type="boolean"
            defaultValue="false"
            example="GuideAreaMirrorExample"
          >
            같은 번호의 영역이 이미 있는 두 번째 자리인지 여부입니다. 바로가기
            대상을 붙이지 않습니다.
          </GuideProp>
          <GuideProp
            name="className"
            type="string"
            example="GuideAreaViewExample"
          >
            배치, 테두리를 둘 변, 크기에 쓸 클래스입니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            example="GuideAreaViewExample"
          >
            영역 안의 내용입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideAreaMirrorExample"
          focus="GuideArea"
          title="한 영역을 두 곳에"
        >
          목차 항목과 본문 제목처럼 한 영역이 두 곳에 있을 때 씁니다.
        </GuideExample>
      </GuideComponentSection>

      <GuideComponentSection component="GuideAreaLabel">
        <GuideDescription>
          영역 안 왼쪽 위의 번호와 이름입니다. 번호를 누르면 표의 그 행으로
          갑니다.
        </GuideDescription>
        <GuideNote>
          화면의 정해진 자리가 없어 위치 그림을 두지 않습니다.{" "}
          <code>GuideArea</code> 안에 둡니다.
        </GuideNote>
        <GuidePropsTable>
          <GuideProp
            name="no"
            type="number"
            required
            example="GuideAreaLabelExample"
          >
            번호입니다.
          </GuideProp>
          <GuideProp
            name="name"
            type="string"
            required
            example="GuideAreaLabelExample"
          >
            영역 이름입니다.
          </GuideProp>
          <GuideProp
            name="dev"
            type="boolean"
            defaultValue="false"
            example="GuideAreaLabelExample"
          >
            강조할 영역인지 여부입니다. 개발 영역 표시를 붙입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideAreaLabelExample"
          focus="GuideAreaLabel"
          title="영역 이름과 번호"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideAreaNo">
        <GuideDescription>
          그림의 영역과 표의 행을 오가는 둥근 번호입니다. 이름 없이 번호만 둘 때
          씁니다.
        </GuideDescription>
        <GuideNote>
          화면의 정해진 자리가 없어 위치 그림을 두지 않습니다.{" "}
          <code>GuideArea</code> 안에 둡니다.
        </GuideNote>
        <GuidePropsTable>
          <GuideProp
            name="no"
            type="number"
            required
            example="GuideAreaNoExample"
          >
            영역 번호입니다.
          </GuideProp>
          <GuideProp
            name="to"
            type='"area" | "row"'
            required
            example="GuideAreaNoExample"
          >
            옮겨 갈 곳입니다. <code>area</code>는 그림의 영역, <code>row</code>
            는 표의 행입니다.
          </GuideProp>
          <GuideProp
            name="dev"
            type="boolean"
            defaultValue="false"
            example="GuideAreaNoExample"
          >
            강조할 영역의 번호인지 여부입니다. 강조색으로 그립니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideAreaNoExample"
          focus="GuideAreaNo"
          title="번호만 두기"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideBar">
        <GuideDescription>
          그림 안의 흉내 낸 내용(회색 막대)입니다.
        </GuideDescription>
        <GuideNote>
          화면의 정해진 자리가 없어 위치 그림을 두지 않습니다. 그림 안 어디에나
          둡니다.
        </GuideNote>
        <GuidePropsTable>
          <GuideProp
            name="className"
            type="string"
            defaultValue='"w-full"'
            example="GuideBarExample"
          >
            너비와 바깥 여백 클래스입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideBarExample"
          focus="GuideBar"
          title="회색 막대"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuidePhone">
        <GuideDescription>
          모바일 그림을 담는 휴대폰 모양의 틀입니다.
        </GuideDescription>
        <GuideNote>
          화면의 정해진 자리가 없어 위치 그림을 두지 않습니다.{" "}
          <code>GuideAreaView</code> 안이나 그림을 둘 곳에 둡니다.
        </GuideNote>
        <GuidePropsTable>
          <GuideProp
            name="className"
            type="string"
            defaultValue='"h-150"'
            example="GuidePhoneExample"
          >
            높이 클래스입니다. 내용에 맞추려면 <code>h-auto</code>를 줍니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuidePhoneExample"
          >
            휴대폰 화면 안의 내용입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuidePhoneExample"
          focus="GuidePhone"
          title="휴대폰 틀과 기기 고르기"
        />
      </GuideComponentSection>

      <GuideComponentSection component="GuideDeviceHead">
        <GuideDescription>
          왼쪽에 설명, 오른쪽에 PC·모바일 고르기를 둔 줄입니다. 그림을 기기마다
          바꿔 보여줄 때 그림 위에 둡니다.
        </GuideDescription>
        <GuideNote>
          화면의 정해진 자리가 없어 위치 그림을 두지 않습니다. 그림 위에 둡니다.
        </GuideNote>
        <GuidePropsTable>
          <GuideProp
            name="device"
            type='"pc" | "mobile"'
            required
            example="GuideDeviceHeadExample"
          >
            고른 기기입니다.
          </GuideProp>
          <GuideProp
            name="onChangeDevice"
            type="(device) => void"
            required
            example="GuideDeviceHeadExample"
          >
            기기를 바꿀 때 고른 기기를 받습니다.
          </GuideProp>
          <GuideProp
            name="className"
            type="string"
            example="GuideDeviceHeadExample"
          >
            배치(바깥 여백)에 쓸 클래스입니다.
          </GuideProp>
          <GuideProp
            name="children"
            type="ReactNode"
            required
            example="GuideDeviceHeadExample"
          >
            왼쪽 설명입니다.
          </GuideProp>
        </GuidePropsTable>
        <GuideExample
          file="GuideDeviceHeadExample"
          focus="GuideDeviceHead"
          title="기기 고르기 줄"
        />
      </GuideComponentSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="설명은 첫 번째 자식으로"
            code={
              '<GuideSection title="기술 구성">\n  <GuideDescription>버전은 개발 환경에 있습니다.</GuideDescription>\n  <p>…</p>\n</GuideSection>'
            }
          >
            구역이 설명을 제목 바로 아래에 그립니다.
          </GuideGood>
          <GuideBad
            title="내용 뒤에 설명"
            code={
              '<GuideSection title="기술 구성">\n  <p>…</p>\n  <GuideDescription>버전은 개발 환경에 있습니다.</GuideDescription>\n</GuideSection>'
            }
          >
            그 자리에 빨간 상자로 알립니다. 첫 번째 자식만 설명으로 읽습니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="화면에 보이는 글은 children으로"
            code={
              '<GuidePropsTable component="Badge">\n  <GuideProp name="dot" type="boolean" example="BadgeDotExample">\n    글자 앞에 점을 둡니다.\n  </GuideProp>\n</GuidePropsTable>'
            }
          >
            화면 파일만 읽어도 화면의 모양을 알 수 있습니다.
          </GuideGood>
          <GuideBad
            title="내용을 변수에 모아 그리기"
            code={
              'const PROP_LIST = [{ name: "dot", text: "점" }];\n\nPROP_LIST.map((prop) => <GuideProp key={prop.name} … />);'
            }
          >
            화면 순서와 코드 순서가 달라져 읽기 어렵습니다. 그림의 영역 표(
            <code>rowList</code>)만 예외입니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="표의 행은 표 바로 안에"
            code={
              '<GuidePropsTable component="Badge">\n  <GuideProp name="color" … />\n  <GuideProp name="dot" … />\n</GuidePropsTable>'
            }
          >
            표가 children의 행을 읽어 <code>&lt;tr&gt;</code>을 만듭니다.
          </GuideGood>
          <GuideBad
            title="행을 보조 컴포넌트로 감싸기"
            code={
              'function ColorRow() {\n  return <GuideProp name="color" … />;\n}\n\n<GuidePropsTable component="Badge">\n  <ColorRow />\n</GuidePropsTable>'
            }
          >
            표가 행을 찾지 못해 행이 그려지지 않습니다. 여러 표가 같은 행을 쓰면
            Fragment 상수로 둡니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="목차에 넣을 제목은 GuideHeading"
            code={"<GuideHeading>로컬</GuideHeading>"}
          >
            목차에 들어가고 순번이 붙습니다.
          </GuideGood>
          <GuideBad
            title="제목 태그를 직접 쓰기"
            code={'<h3 className="font-bold">로컬</h3>'}
          >
            목차에 들어가지 않고 바로가기로 갈 수 없습니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuidePage>
  );
}
