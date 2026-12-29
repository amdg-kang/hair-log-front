/**
 * 프론트 가이드의 네이밍 규칙 화면(`/guide/front/start/naming`)을 정의한다.
 *
 * 파일·함수·변수·타입과 그 밖의 이름 규칙을 맞는 예·틀린 예와 함께 보여준다.
 */
import { Badge } from "@/components/common/Badge";
import {
  GuideDescription,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
import { GuideTable } from "@/features/guide/GuideTable";
import { GuideBad, GuideGood, GuideUsage } from "@/features/guide/GuideUsage";

/** 린트가 에러로 검사하는 규칙에 붙이는 표시 */
const LINT_BADGE = <Badge color="danger">린트</Badge>;

/**
 * 네이밍 규칙 가이드 화면을 그린다.
 */
export default function StartNaming() {
  return (
    <GuidePage>
      <GuideSection title="파일명">
        <GuideDescription>
          규칙의 원본은 <code>front/CLAUDE.md</code>입니다. 이 화면은 그
          요약입니다. 개발자는 폴더가 아니라 파일명을 보고 가져다 씁니다. 그래서
          파일명에 종류를 나타내는 접미어를 붙입니다. 컴포넌트 파일(
          <code>.tsx</code>
          )은 PascalCase, 그 밖의 파일(<code>.ts</code>)은 camelCase입니다.
        </GuideDescription>

        <GuideTable title="파일명">
          <thead>
            <tr>
              <th scope="col">종류</th>
              <th scope="col">규칙</th>
              <th scope="col">설명</th>
              <th scope="col">예</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">화면</th>
              <td>없음</td>
              <td>업무 이름 + 화면 이름</td>
              <td>
                <>
                  <code>UserList.tsx</code>, <code>UserDetail.tsx</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">버튼, 입력 요소, 창</th>
              <td>없음</td>
              <td></td>
              <td>
                <>
                  <code>Button.tsx</code>, <code>Input.tsx</code>,{" "}
                  <code>Alert.tsx</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">화면 틀, 내비게이션</th>
              <td>없음</td>
              <td>
                <>
                  부품 이름 그대로. <code>components/layout/</code>의 파일
                </>
              </td>
              <td>
                <>
                  <code>Header.tsx</code>, <code>MenuTreePC.tsx</code>,{" "}
                  <code>Page.tsx</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">그 밖의 공통 UI</th>
              <td>그 부품의 종류</td>
              <td></td>
              <td>
                <>
                  <code>SplitView.tsx</code>, <code>SaveBar.tsx</code>,{" "}
                  <code>StatusBadge.tsx</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">유틸</th>
              <td>
                <>
                  접미어 <code>Util</code>
                </>
              </td>
              <td></td>
              <td>
                <>
                  <code>menuUtil.ts</code>, <code>dateUtil.ts</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">API</th>
              <td>
                <>
                  접미어 <code>Api</code>
                </>
              </td>
              <td></td>
              <td>
                <>
                  <code>userApi.ts</code>, <code>menuApi.ts</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">타입</th>
              <td>
                <>
                  접미어 <code>Type</code>
                </>
              </td>
              <td></td>
              <td>
                <>
                  <code>userType.ts</code>, <code>pagingType.ts</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">팝업</th>
              <td>
                <>
                  접미어 <code>Popup</code>
                </>
              </td>
              <td></td>
              <td>
                <code>UserSelectPopup.tsx</code>
              </td>
            </tr>
            <tr>
              <th scope="row">스토어</th>
              <td>
                <>
                  접미어 <code>Store</code>
                </>
              </td>
              <td></td>
              <td>
                <>
                  <code>layoutStore.ts</code>, <code>menuTabStore.ts</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">훅</th>
              <td>
                <>
                  접두어 <code>use</code>
                </>
              </td>
              <td></td>
              <td>
                <code>useCurrentMenu.ts</code>
              </td>
            </tr>
            <tr>
              <th scope="row">상수</th>
              <td>없음</td>
              <td></td>
              <td>
                <>
                  <code>routes.ts</code>, <code>env.ts</code>
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted">
          <li>
            파일명의 대상은 단수형으로 씁니다. (<code>userApi.ts</code>) URL도
            단수형입니다.
          </li>
          <li>
            PC 전용, 모바일 전용으로 나눈 컴포넌트는 이름 끝에 <code>PC</code> /{" "}
            <code>MO</code>를 붙입니다. (<code>LeftPC.tsx</code>,{" "}
            <code>MenuMO.tsx</code>) 반응형으로 한 파일이면 붙이지 않습니다.
          </li>
          <li>
            아이콘만 있는 버튼은 따로 만들지 않고 <code>Button</code>의 옵션으로
            넣습니다.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="함수명">
        <GuideDescription>
          동사 + 역할로 짓습니다. (메뉴 저장 → <code>saveMenu</code>) 표에 없는
          이름이 필요하면 임의로 짓지 않고 표에 먼저 추가합니다.
        </GuideDescription>

        <GuideTable title="함수명의 동사">
          <thead>
            <tr>
              <th scope="col">구분</th>
              <th scope="col">동사</th>
              <th scope="col">설명</th>
              <th scope="col">예</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">가져오기</th>
              <td>
                <code>get</code>
              </td>
              <td>
                <>
                  값을 구해 돌려줍니다. <code>fetch</code>는 쓰지 않습니다.
                </>
              </td>
              <td>
                <>
                  <code>getUserList</code>, <code>getTotalPage</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">불러오기</th>
              <td>
                <code>load</code>
              </td>
              <td>
                <>
                  데이터·화면을 불러와 쓸 수 있게 합니다. 돌려받은 값을 바로
                  쓰면 <code>get</code>입니다.
                </>
              </td>
              <td>
                <>
                  <code>loadMenuList</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">조회</th>
              <td>
                <code>search</code>
              </td>
              <td>
                조회 조건으로 목록을 다시 받습니다. 조회 버튼의 처리 함수와
                props에 씁니다.
              </td>
              <td>
                <>
                  <code>handleSearch</code>, <code>onSearch</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">요청</th>
              <td>
                <code>request</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>request</code>, <code>requestGet</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">보내기</th>
              <td>
                <code>send</code>
              </td>
              <td></td>
              <td>
                <code>sendRequest</code>
              </td>
            </tr>
            <tr>
              <th scope="row">추가</th>
              <td>
                <code>add</code>
              </td>
              <td>
                <>
                  <code>create</code>, <code>insert</code>, <code>regist</code>,{" "}
                  <code>register</code>는 쓰지 않습니다.
                </>
              </td>
              <td>
                <>
                  <code>addUser</code>, <code>addCodeRow</code>,{" "}
                  <code>addTab</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">수정</th>
              <td>
                <code>update</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>updateMenu</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">삭제</th>
              <td>
                <code>delete</code>
              </td>
              <td>
                <>
                  <code>remove</code>는 쓰지 않습니다.
                </>
              </td>
              <td>
                <>
                  <code>deleteCode</code>, <code>deleteLayer</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">저장</th>
              <td>
                <code>save</code>
              </td>
              <td>추가·수정·삭제를 구분하지 않고 저장합니다.</td>
              <td>
                <>
                  <code>saveMenu</code>, <code>savePermissionList</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">찾기</th>
              <td>
                <code>find</code>
              </td>
              <td>목록에서 하나를 찾습니다.</td>
              <td>
                <>
                  <code>findMenuByPath</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">걸러내기</th>
              <td>
                <code>filter</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>filterVisibleMenuList</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">정렬</th>
              <td>
                <code>sort</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>sortRowByKeyList</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">만들기</th>
              <td>
                <code>build</code>
              </td>
              <td>새 구조(트리 등)를 만듭니다.</td>
              <td>
                <>
                  <code>buildMenuTree</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">그리기</th>
              <td>
                <code>render</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>renderTable</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">포맷</th>
              <td>
                <code>format</code>
              </td>
              <td>
                <>
                  같은 값의 모양을 바꿉니다. (<code>yyyyMMdd</code> →{" "}
                  <code>yyyy.MM.dd</code>, <code>12345</code> →{" "}
                  <code>12,345</code>)
                </>
              </td>
              <td>
                <>
                  <code>formatDate</code>, <code>formatNumberText</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">변환</th>
              <td>
                <code>to</code>
              </td>
              <td>
                <>
                  데이터의 타입이나 구조를 바꿉니다. (JSON 문자열 → 객체,{" "}
                  <code>Date</code> → <code>yyyyMMdd</code>)
                </>
              </td>
              <td>
                <>
                  <code>toDate</code>, <code>toMenuOption</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">검증</th>
              <td>
                <code>validate</code>
              </td>
              <td>오류 정보를 돌려줍니다.</td>
              <td>
                <>
                  <code>validateCodeForm</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">여부</th>
              <td>
                <code>is</code>
              </td>
              <td>
                <>
                  <code>boolean</code>을 돌려줍니다.
                </>
              </td>
              <td>
                <>
                  <code>isLeafMenu</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">포함 여부</th>
              <td>
                <code>has</code>
              </td>
              <td>
                <>
                  <code>boolean</code>을 돌려줍니다.
                </>
              </td>
              <td>
                <>
                  <code>hasChildren</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">가능 여부</th>
              <td>
                <code>can</code>
              </td>
              <td>
                <>
                  <code>boolean</code>을 돌려줍니다.
                </>
              </td>
              <td>
                <>
                  <code>canEdit</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">열기</th>
              <td>
                <code>open</code>
              </td>
              <td>팝업 같은 창을 엽니다.</td>
              <td>
                <>
                  <code>openCalendar</code>, <code>openErrorAlert</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">닫기</th>
              <td>
                <code>close</code>
              </td>
              <td>팝업 같은 창을 닫습니다.</td>
              <td>
                <>
                  <code>closeMenuTab</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">전환</th>
              <td>
                <code>toggle</code>
              </td>
              <td>두 상태를 오갑니다. (열기 ↔ 닫기 등)</td>
              <td>
                <>
                  <code>toggleGroup</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">보이기</th>
              <td>
                <code>show</code>
              </td>
              <td>
                <>
                  숨겨 둔 것을 보이게 합니다. 팝업은 <code>open</code>입니다.
                </>
              </td>
              <td>
                <>
                  <code>showHelp</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">숨기기</th>
              <td>
                <code>hide</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>hideHelp</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">이동</th>
              <td>
                <code>move</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>moveToTab</code>, <code>movePage</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">선택</th>
              <td>
                <code>select</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>selectRole</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">초기화</th>
              <td>
                <code>reset</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>resetFilter</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">복원</th>
              <td>
                <code>restore</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>restoreFocus</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">재시작</th>
              <td>
                <code>restart</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>restartTargetScrollTimer</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">다운로드</th>
              <td>
                <code>download</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>downloadUserExcel</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">업로드</th>
              <td>
                <code>upload</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>uploadUserExcel</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">스크롤</th>
              <td>
                <code>scroll</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>scrollToTarget</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">복사</th>
              <td>
                <code>copy</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>copyCode</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">실행</th>
              <td>
                <code>run</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>runExample</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">대기</th>
              <td>
                <code>wait</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>waitSample</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">경고</th>
              <td>
                <code>warn</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>warnMissingScreenFile</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">값 세팅</th>
              <td>
                <code>set</code>
              </td>
              <td></td>
              <td>
                <>
                  <code>setIsOpen</code>
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted">
          <li>
            이벤트 props는 <code>on</code> + 이벤트 + 대상입니다. (
            <code>onClickMenu</code>, <code>onChangePage</code>) 그 이벤트가
            하나뿐이면 대상 없이 씁니다. (<code>onChange</code>)
          </li>
          <li>
            이벤트 처리 함수는 <code>handle</code> 뒤에 표의 동사가 오면{" "}
            <code>handle</code> + 업무(<code>handleSave</code>), 아니면{" "}
            <code>handle</code> + 이벤트 + 대상(<code>handleClickTab</code>
            )입니다. 같은 대상에 이벤트가 여럿일 때도 이벤트를 붙이고(
            <code>handleKeyDownResize</code>), 대상이 없으면 <code>handle</code>{" "}
            + 이벤트(<code>handleChange</code>)입니다.
          </li>
          <li>
            예외: 공통 알림 함수는 <code>alertLayer()</code>,{" "}
            <code>confirmLayer()</code>, <code>popupLayer()</code>,{" "}
            <code>toast()</code>, <code>loadingbar()</code>, 오늘 날짜는{" "}
            <code>today()</code>로 씁니다.
          </li>
          <li>
            예외: 동작을 막는 함수는 <code>prevent</code>로 씁니다. (
            <code>preventClose</code>)
          </li>
        </ul>
        <GuideUsage>
          <GuideGood
            title="표의 동사"
            code={"getUserList()\naddUser(form)\nfunction handleSave() {}"}
          >
            가져오기는 <code>get</code>, 추가는 <code>add</code>로 통일합니다.
          </GuideGood>
          <GuideBad
            title="뜻이 겹치거나 흐린 동사"
            code={
              "fetchUserList()\nregisterUser(form) / createUser(form)\nfunction doSave() {}"
            }
          >
            <code>fetch</code>, <code>create</code>, <code>insert</code>,{" "}
            <code>regist</code>, <code>register</code>, <code>do</code>,{" "}
            <code>process</code>, <code>manage</code>, <code>exec</code>는 쓰지
            않습니다.
          </GuideBad>
        </GuideUsage>
      </GuideSection>

      <GuideSection title="변수명">
        <GuideDescription>
          테이블 컬럼에 해당하는 값은 컬럼명을 camelCase로 바꿔 그대로 씁니다. (
          <code>reg_dtm</code> → <code>regDtm</code>) 타입 필드, 폼 필드,
          조회조건, API 요청·응답에 같은 이름을 씁니다.
        </GuideDescription>

        <GuideUsage>
          <GuideGood
            title="컬럼명 그대로"
            code={"const { useYn, regDtm } = user;"}
          >
            화면부터 API까지 같은 이름이라 찾기 쉽습니다.
          </GuideGood>
          <GuideBad
            title="프론트에서 이름·형태 바꾸기"
            code={
              'const isUsed = user.useYn === "Y";\nconst createdAt = user.regDtm;'
            }
          >
            <code>useYn</code>을 <code>isUsed</code>로 바꾸면 서버의 같은 값을
            두 이름으로 부르게 됩니다.
          </GuideBad>
        </GuideUsage>
        <p className="text-sm leading-relaxed text-text-muted">
          줄임말은 써도 되지만 같은 단어는 항상 같은 줄임말로 씁니다. 표에 없는
          줄임말을 쓰게 되면 표에 추가합니다. 예외로 <code>today</code>,{" "}
          <code>birthday</code>는 그대로 쓰고, 페이징 전체 건수는 백엔드와 정한{" "}
          <code>total</code>로 씁니다.
        </p>
        <GuideTable title="줄임말">
          <thead>
            <tr>
              <th scope="col">뜻</th>
              <th scope="col">줄임말</th>
              <th scope="col">예</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">번호</th>
              <td>
                <code>no</code>
              </td>
              <td>
                <code>userNo</code>
              </td>
            </tr>
            <tr>
              <th scope="row">이름</th>
              <td>
                <code>nm</code>
              </td>
              <td>
                <code>menuNm</code>
              </td>
            </tr>
            <tr>
              <th scope="row">코드</th>
              <td>
                <code>cd</code>
              </td>
              <td>
                <code>statusCd</code>
              </td>
            </tr>
            <tr>
              <th scope="row">날짜</th>
              <td>
                <code>dt</code>
              </td>
              <td>
                <code>startDt, endDt</code>
              </td>
            </tr>
            <tr>
              <th scope="row">일시</th>
              <td>
                <code>dtm</code>
              </td>
              <td>
                <code>regDtm, modDtm, loginDtm</code>
              </td>
            </tr>
            <tr>
              <th scope="row">여부</th>
              <td>
                <code>yn</code>
              </td>
              <td>
                <code>useYn</code>
              </td>
            </tr>
            <tr>
              <th scope="row">개수</th>
              <td>
                <code>cnt</code>
              </td>
              <td>
                <code>userCnt, totalCnt</code>
              </td>
            </tr>
            <tr>
              <th scope="row">순서</th>
              <td>
                <code>seq</code>
              </td>
              <td>
                <code>sortSeq</code>
              </td>
            </tr>
            <tr>
              <th scope="row">등록 / 수정</th>
              <td>
                <code>reg / mod</code>
              </td>
              <td>
                <code>regDtm, modDtm</code>
              </td>
            </tr>
            <tr>
              <th scope="row">PC / 모바일</th>
              <td>
                <code>PC / MO</code>
              </td>
              <td>
                <code>LeftPC, MenuMO</code>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <p className="text-sm leading-relaxed text-text-muted">
          컬럼에 없는 값(화면 상태, 계산 결과)은 아래를 따릅니다.
        </p>
        <GuideTable title="컬럼에 없는 값의 이름">
          <thead>
            <tr>
              <th scope="col">대상</th>
              <th scope="col">규칙</th>
              <th scope="col">설명</th>
              <th scope="col">예</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">배열</th>
              <td>
                <>
                  대상 + <code>List</code>
                </>
              </td>
              <td></td>
              <td>
                <code>userList</code>
              </td>
            </tr>
            <tr>
              <th scope="row">단건</th>
              <td>대상 이름 그대로</td>
              <td></td>
              <td>
                <code>user</code>
              </td>
            </tr>
            <tr>
              <th scope="row">선택된 것 / 현재 것</th>
              <td>
                <>
                  <code>selected</code> / <code>current</code> + 대상
                </>
              </td>
              <td></td>
              <td>
                <>
                  <code>selectedRoleId</code>, <code>currentMenu</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">불리언</th>
              <td>
                <>
                  <code>is</code> / <code>has</code> / <code>can</code> /{" "}
                  <code>should</code>
                </>
              </td>
              <td>긍정형으로 씁니다.</td>
              <td>
                <>
                  <code>isOpen</code>, <code>isDirty</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">불리언 props·옵션</th>
              <td>접두어 없음</td>
              <td>
                <>
                  상태 단어 그대로, 긍정형으로 씁니다. HTML 속성(
                  <code>disabled</code>
                  )처럼 씁니다.
                </>
              </td>
              <td>
                <>
                  <code>loading</code>, <code>full</code>,{" "}
                  <code>draggable</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">state</th>
              <td>
                <>
                  <code>[값, set값]</code> 한 쌍
                </>
              </td>
              <td></td>
              <td>
                <code>[isOpen, setIsOpen]</code>
              </td>
            </tr>
            <tr>
              <th scope="row">조회조건</th>
              <td>
                <>
                  객체는 <code>filter</code>, 검색어는 <code>keyword</code>,
                  검색어 종류는 <code>keywordType</code>, 페이지는{" "}
                  <code>pageNo</code>·<code>pageSize</code>
                </>
              </td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">폼 / 원본</th>
              <td>
                <>
                  입력 중인 값은 <code>form</code>, 처음 값은{" "}
                  <code>initial</code> + 대상
                </>
              </td>
              <td></td>
              <td>
                <code>initialPermissionList</code>
              </td>
            </tr>
            <tr>
              <th scope="row">콜백 인자</th>
              <td>대상의 단수형</td>
              <td>
                <>
                  반복문의 <code>i</code>는 허용합니다.
                </>
              </td>
              <td>
                <code>userList.map((user) =&gt; ...)</code>
              </td>
            </tr>
            <tr>
              <th scope="row">이벤트 객체</th>
              <td>
                <code>event</code>
              </td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">API 응답의 데이터</th>
              <td>
                <>
                  <code>data</code> 대신 이름을 붙여서 받음
                </>
              </td>
              <td></td>
              <td>
                <code>const {"{ data: userList }"} = ...</code>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideUsage>
          <GuideGood
            title="불리언 props는 접두어 없이"
            code={
              "type ButtonProps = {\n  /** 처리 중 여부 */\n  loading?: boolean;\n};"
            }
          >
            <code>disabled</code>, <code>checked</code>처럼 HTML 속성과 같은
            모양입니다. 변수와 함수에만 <code>is</code>를 붙입니다.
          </GuideGood>
          <GuideBad
            title="props에 is 붙이기"
            code={
              "type ButtonProps = {\n  /** 처리 중 여부 */\n  isLoading?: boolean;\n};"
            }
          >
            넘기는 설정값이라 접두어를 붙이지 않습니다. Claude Code 훅도 이
            이름을 알립니다.
          </GuideBad>
        </GuideUsage>
      </GuideSection>

      <GuideSection title="타입명">
        <GuideDescription>
          PascalCase이고 아래 접미어 중 하나로 끝납니다. <code>I</code>·
          <code>T</code> 접두사는 붙이지 않습니다. 판단하지 않고 쓰이는 곳으로
          정합니다.
        </GuideDescription>

        <GuideTable title="타입명의 접미어">
          <thead>
            <tr>
              <th scope="col">접미어</th>
              <th scope="col">붙이는 곳</th>
              <th scope="col">설명</th>
              <th scope="col">예</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>Props</code>
              </th>
              <td>컴포넌트의 props</td>
              <td></td>
              <td>
                <code>ButtonProps, PopupLayerProps</code>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>Options</code>
              </th>
              <td>함수의 옵션 인자</td>
              <td></td>
              <td>
                <code>AlertLayerOptions, ApiOptions</code>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>State</code>
              </th>
              <td>store의 상태</td>
              <td></td>
              <td>
                <code>LayerModalState, LoadingBarState</code>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>Type</code>
              </th>
              <td>그 밖의 모든 타입</td>
              <td>props·옵션 인자·store 상태가 아니면 모두 Type입니다.</td>
              <td>
                <code>UserType, PagingType, ButtonSizeType</code>
              </td>
            </tr>
          </tbody>
        </GuideTable>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted">
          <li>
            속성 값의 타입은 대상 + 속성 이름 + <code>Type</code>입니다. (
            <code>size</code> → <code>ButtonSizeType</code>) 속성 이름이{" "}
            <code>type</code>이어도 그대로 붙입니다. (<code>LayerTypeType</code>
            )
          </li>
          <li>
            화면이 넘겨받는 <code>state</code>의 타입은 화면 이름 +{" "}
            <code>StateType</code>입니다. (<code>UserDetailStateType</code>)
          </li>
          <li>
            제네릭의 타입 매개변수(<code>T</code>)와 라이브러리가 정한 이름(
            <code>ImportMetaEnv</code>)은 예외입니다.
          </li>
        </ul>
        <GuideUsage>
          <GuideGood
            title="쓰이는 곳의 접미어"
            code={
              "type UserType = { userNo: number };\ntype PagingType = { pageNo: number };"
            }
          >
            컴포넌트 <code>Paging</code>과 타입 <code>PagingType</code>의 이름이
            겹치지 않습니다.
          </GuideGood>
          <GuideBad
            title="접미어 없음, I 접두사"
            code={
              "type User = { userNo: number };\ninterface IPaging { pageNo: number }"
            }
          >
            이름만 보고 타입인지 컴포넌트인지 알 수 없습니다.
          </GuideBad>
        </GuideUsage>
      </GuideSection>

      <GuideSection title="그 밖의 이름">
        <GuideTable title="그 밖의 이름">
          <thead>
            <tr>
              <th scope="col">대상</th>
              <th scope="col">규칙</th>
              <th scope="col">설명</th>
              <th scope="col">예</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">컴포넌트</th>
              <td>PascalCase</td>
              <td></td>
              <td>
                <code>Button, UserList</code>
              </td>
            </tr>
            <tr>
              <th scope="row">상수</th>
              <td>UPPER_SNAKE_CASE</td>
              <td></td>
              <td>
                <code>MAX_MENU_DEPTH</code>
              </td>
            </tr>
            <tr>
              <th scope="row">store 훅</th>
              <td>
                <code>useXxxStore</code>
              </td>
              <td></td>
              <td>
                <code>useLayoutStore</code>
              </td>
            </tr>
            <tr>
              <th scope="row">export</th>
              <td>
                <>
                  화면은 <code>export default</code>, 나머지는 이름 붙여 export
                </>
              </td>
              <td>
                <>컴포넌트도 이름 붙여 export합니다. {LINT_BADGE}</>
              </td>
              <td>
                <code>export function Button</code>
              </td>
            </tr>
            <tr>
              <th scope="row">디자인 토큰</th>
              <td>종류를 접두사로</td>
              <td>
                <>
                  <code>--color-</code>, <code>--radius-</code>,{" "}
                  <code>--shadow-</code>, <code>--size-</code>
                </>
              </td>
              <td>
                <code>--color-primary</code>
              </td>
            </tr>
            <tr>
              <th scope="row">폴더</th>
              <td>소문자로 시작</td>
              <td>
                일반 폴더는 kebab-case, 컴포넌트 폴더는 컴포넌트 이름을
                camelCase로 씁니다.
              </td>
              <td>
                <code>common/layerModal/</code>
              </td>
            </tr>
            <tr>
              <th scope="row">URL</th>
              <td>소문자, 단수형</td>
              <td>여러 단어는 kebab-case로 잇습니다.</td>
              <td>
                <code>/system/code-group/list</code>
              </td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>
    </GuidePage>
  );
}
