/**
 * 프론트 가이드의 API 호출 화면(`/guide/front/start/api`)을 정의한다.
 *
 * 호출 흐름, 메서드와 인자, 공통 응답, 옵션, 공통 에러 처리, 실패를 직접 처리하는 방법, 목록 페이징, 백엔드와의 약속을 보여준다.
 */
import { GuideCode } from "@/features/guide/GuideCode";
import {
  GuideDescription,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
import { GuideNote, GuideTable } from "@/features/guide/GuideTable";
import { GuideBad, GuideGood, GuideUsage } from "@/features/guide/GuideUsage";

/** 호출 흐름 */
const FLOW_CODE = `화면 (UserList.tsx)
  │  getUserList(filter, paging)
  ▼
업무 API (userApi.ts)
  │  axios.post<UserType[]>("/system/user/list", filter, { paging })
  ▼
공통 래퍼 (src/api/axios.ts)       로딩 표시, 공통 에러 알림, 응답 모양 통일
  │  POST /api/system/user/list
  ▼
백엔드                              로컬은 개발 서버가 API_PROXY_TARGET으로 전달`;

/** 업무 API 파일의 예 */
const API_FILE_CODE = `/**
 * 사용자 API 함수를 제공한다.
 */
import { axios } from "@/api/axios";
import type { PagingType } from "@/components/common/paging/Paging";
import type { UserFilterType, UserType } from "@/features/system/user/userType";

/**
 * 사용자 목록을 조회한다.
 *
 * @param filter 조회 조건
 * @param filter.keyword 검색어
 * @param filter.statusCd 상태 코드
 * @param paging 페이징 정보. 응답의 \`paging\`을 그대로 넘겨도 됨
 * @returns 공통 응답. \`data\`는 사용자 목록
 */
export function getUserList(filter: UserFilterType, paging: Partial<PagingType>) {
  return axios.post<UserType[]>("/system/user/list", filter, { paging });
}

/**
 * 사용자 한 명을 조회한다.
 *
 * @param userNo 사용자 번호
 * @returns 공통 응답. \`data\`는 사용자
 */
export function getUser(userNo: number) {
  return axios.get<UserType>("/system/user/detail", { userNo });
}

/**
 * 사용자를 삭제한다.
 *
 * @param userNo 사용자 번호
 * @returns 공통 응답
 */
export function deleteUser(userNo: number) {
  return axios.delete("/system/user", { userNo });
}`;

/** 화면에서 업무 API를 부르는 코드 */
const SCREEN_CODE = `import { toast } from "@/components/common/toast/Toast";
import { deleteUser, getUserList } from "@/features/system/user/userApi";

/**
 * 삭제를 누르면 사용자를 지우고 목록의 첫 페이지를 다시 받는다.
 *
 * @param userNo 지울 사용자의 번호
 */
async function handleDelete(userNo: number) {
  // 실패하면 공통 알림을 띄우고 여기서 멈추므로 성공만 처리
  await deleteUser(userNo);
  toast("삭제했습니다.");

  const { data: userList, paging: newPaging } = await getUserList(filter, {});
  setUserList(userList);
  setPaging(newPaging);
}`;

/** 실패를 화면에서 직접 처리하는 코드 */
const ERROR_FALSE_CODE = `// userApi.ts — 이 등록은 실패를 화면이 직접 처리함
export function addUser(form: UserFormType) {
  return axios.post<number>("/system/user", form, { error: false });
}

// 화면
const res = await addUser(form);

// 실패면 data가 null이므로 success를 먼저 확인
if (!res.success) {
  setFormError({ email: res.resMsg });
  return;
}

toast("등록했습니다.");`;

/** 목록 조회와 페이징 코드 */
const PAGING_CODE = `import type { PagingType } from "@/components/common/paging/Paging";

const [userList, setUserList] = useState<UserType[]>([]);
const [paging, setPaging] = useState<PagingType>();

/**
 * 조회를 누르면 첫 페이지를 받는다.
 */
async function handleSearch() {
  // 빈 객체면 1페이지, 10행, 10페이지씩
  const res = await getUserList(filter, {});
  setUserList(res.data);
  setPaging(res.paging);
}

/**
 * 페이지를 바꾸면 바뀐 페이징 정보로 다시 받는다.
 *
 * @param nextPaging 바뀐 페이징 정보
 */
async function handleChangePage(nextPaging: PagingType) {
  const res = await getUserList(filter, nextPaging);
  setUserList(res.data);
  setPaging(res.paging);
}

<Grid title="사용자 목록" paging={paging} onChangePage={handleChangePage}>
  ...
</Grid>;`;

/** 백엔드와 주고받는 본문의 예 */
const CONTRACT_CODE = `// 목록 조회 요청: POST /api/system/user/list
{
  "keyword": "김",
  "_paging": { "pageNo": 2, "pageSize": 10, "pageGroupSize": 10 }
}

// 성공 응답: 받은 _paging 세 값을 그대로 돌려주고 total을 채움
{
  "resCd": "",
  "resMsg": "",
  "success": true,
  "data": [{ "userNo": 15, "userNm": "김민수" }],
  "paging": { "pageNo": 2, "pageSize": 10, "pageGroupSize": 10, "total": 123 }
}

// 업무 에러: HTTP 200 + success: false
{
  "resCd": "",
  "resMsg": "이미 등록된 이메일입니다.",
  "success": false,
  "data": null
}`;

/**
 * API 호출 가이드 화면을 그린다.
 */
export default function StartApi() {
  return (
    <GuidePage>
      <GuideSection title="호출 흐름">
        <GuideDescription>
          화면 → <code>xxxApi.ts</code> → <code>axios</code> 순서로 부릅니다.
          화면에서 <code>axios</code>를 직접 부르지 않고 업무 폴더의{" "}
          <code>xxxApi.ts</code> 함수를 씁니다.
        </GuideDescription>

        <GuideCode lang="text" title="호출 흐름">
          {FLOW_CODE}
        </GuideCode>
        <GuideNote>
          <code>axios</code>는 <code>src/api/axios.ts</code>의 것을 씁니다.
          axios 라이브러리나 <code>fetch</code>를 직접 쓰면 린트 에러가 납니다.
          주소의 <code>/api</code>는 공통이 붙이므로 빼고 씁니다. (
          <code>/system/user/list</code>)
        </GuideNote>
      </GuideSection>

      <GuideSection title="xxxApi.ts">
        <GuideDescription>
          업무 하나에 하나만 둡니다. API 함수만 두고, 함수는 응답 전체를
          돌려줍니다. 저장 뒤 목록을 다시 받는 것 같은 흐름은 화면에서 정합니다.
          이름은 가져오기 <code>get</code>, 추가 <code>add</code>, 수정{" "}
          <code>update</code>, 삭제 <code>delete</code>, 저장 <code>save</code>
          입니다.
        </GuideDescription>

        <GuideCode title="src/features/system/user/userApi.ts (예)">
          {API_FILE_CODE}
        </GuideCode>
        <GuideCode title="화면">{SCREEN_CODE}</GuideCode>
        <GuideNote>
          지금은 백엔드가 없어 실제 <code>xxxApi.ts</code>는 메뉴(
          <code>features/system/menu/menuApi.ts</code>)뿐이고, 목업을 공통 응답
          모양으로 감싸 돌려줍니다. 화면에 들어올 때 데이터를 받는 방식(
          <code>useEffect</code> 등)은 첫 업무 화면을 만들 때 정합니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="메서드와 인자">
        <GuideDescription>
          모두 <code>(url, data, options)</code>를 받고, <code>&lt;T&gt;</code>
          에는 응답의 <code>data</code> 타입을 지정합니다. 결과는{" "}
          <code>await</code> 또는 <code>.then()</code>
          으로 받습니다. 콜백 옵션은 없습니다.
        </GuideDescription>

        <GuideTable title="메서드와 인자">
          <thead>
            <tr>
              <th scope="col">호출</th>
              <th scope="col">data가 가는 곳</th>
              <th scope="col">쓰는 곳</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">axios.get</th>
              <td>쿼리스트링</td>
              <td>한 건 조회, 조건이 단순한 조회</td>
            </tr>
            <tr>
              <th scope="row">axios.post</th>
              <td>본문</td>
              <td>
                <>
                  등록, <b>목록 조회</b> (페이징을 본문의 <code>_paging</code>
                  으로 보냄)
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">axios.put</th>
              <td>본문</td>
              <td>수정</td>
            </tr>
            <tr>
              <th scope="row">axios.delete</th>
              <td>본문</td>
              <td>삭제</td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>

      <GuideSection title="공통 응답">
        <GuideDescription>
          반환값은 응답 전체(<code>ApiResponseType&lt;T&gt;</code>)입니다.{" "}
          <code>data</code>는 이름을 붙여서 받습니다. (
          <code>const {"{ data: userList }"} = res</code>)
        </GuideDescription>

        <GuideTable title="공통 응답 항목">
          <thead>
            <tr>
              <th scope="col">항목</th>
              <th scope="col">타입</th>
              <th scope="col">내용</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">resCd</th>
              <td>
                <code>string</code>
              </td>
              <td>
                <>
                  응답 코드. 서버가 주지 않은 실패는 HTTP 상태 코드(
                  <code>"500"</code>), <code>TIMEOUT</code>,{" "}
                  <code>NETWORK</code>, <code>INVALID_RESPONSE</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">resMsg</th>
              <td>
                <code>string</code>
              </td>
              <td>응답 메시지. 실패면 사용자에게 보여줄 메시지</td>
            </tr>
            <tr>
              <th scope="row">success</th>
              <td>
                <code>boolean</code>
              </td>
              <td>성공 여부</td>
            </tr>
            <tr>
              <th scope="row">data</th>
              <td>
                <code>T</code>
              </td>
              <td>
                <>
                  API 데이터. <code>&lt;T&gt;</code>로 지정한 타입. 실패면{" "}
                  <code>null</code>
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">paging</th>
              <td>
                <code>PagingType</code>
              </td>
              <td>
                <>
                  목록 조회에만 있음. <code>Grid</code>·<code>Paging</code>에
                  그대로 넘김
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>

      <GuideSection title="옵션">
        <GuideDescription>
          <code>options</code>(<code>ApiOptions</code>)는 axios 옵션에 아래 공통
          옵션을 더한 것입니다.
        </GuideDescription>

        <GuideTable title="공통 옵션">
          <thead>
            <tr>
              <th scope="col">옵션</th>
              <th scope="col">기본</th>
              <th scope="col">내용</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">loading</th>
              <td>
                <code>true</code>
              </td>
              <td>
                요청하는 동안 화면을 잠그는 로딩 표시. 화면을 잠글 필요가 없는
                요청만 false로 줍니다.
              </td>
            </tr>
            <tr>
              <th scope="row">loadingMessage</th>
              <td>없음</td>
              <td>
                <>
                  로딩 스피너 아래에 보여줄 문구. 오래 걸리는 요청에 씁니다. (
                  <code>"엑셀을 올리는 중입니다."</code>)
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">error</th>
              <td>
                <code>true</code>
              </td>
              <td>
                <>
                  공통 에러 처리. <code>false</code>면 알림 없이 실패 응답을
                  돌려줍니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">paging</th>
              <td>없음</td>
              <td>
                <>
                  목록 조회의 페이징 정보(<code>PagingType</code>). 응답의{" "}
                  <code>paging</code>을 그대로 넘겨도 됩니다.{" "}
                  <code>pageNo</code>, <code>pageSize</code>,{" "}
                  <code>pageGroupSize</code>를 본문의 <code>_paging</code>으로
                  보내고, 빠진 값은 1, 10, 10으로 채웁니다. <code>get</code>에
                  넘기면 에러가 납니다.
                </>
              </td>
            </tr>
            <tr>
              <th scope="row">timeout</th>
              <td>5분</td>
              <td>axios 옵션. 오래 걸리는 요청만 늘립니다. (ms)</td>
            </tr>
            <tr>
              <th scope="row">그 밖의 axios 옵션</th>
              <td>-</td>
              <td>
                <>
                  <code>headers</code>, <code>signal</code> 등을 그대로
                  받습니다. <code>signal</code>로 취소한 요청은 알림 없이 이후
                  처리만 멈춥니다.
                </>
              </td>
            </tr>
          </tbody>
        </GuideTable>
      </GuideSection>

      <GuideSection title="공통 에러 처리">
        <GuideDescription>
          실패하면 알림을 띄우고 에러(<code>ApiStopError</code>)를 던져 이후
          처리를 멈춥니다. 여러 요청이 함께 실패해도 알림은 하나만 뜹니다. 이
          에러는 브라우저 콘솔에 찍히지 않으므로 화면에서 <code>try/catch</code>
          로 감싸지 않습니다.
        </GuideDescription>

        <GuideTable title="공통 에러 처리">
          <thead>
            <tr>
              <th scope="col">경우</th>
              <th scope="col">알림 문구</th>
              <th scope="col">콘솔에 남기는 것</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <>
                  업무 에러 (HTTP 200 + <code>success: false</code>)
                </>
              </th>
              <td>
                <>
                  서버의 <code>resMsg</code>
                </>
              </td>
              <td>남기지 않음</td>
            </tr>
            <tr>
              <th scope="row">HTTP 에러 (4xx·5xx)</th>
              <td>
                <>
                  서버가 공통 응답 모양으로 보냈으면 그 <code>resMsg</code>,
                  아니면 "요청을 처리하지 못했습니다. (HTTP 500)"
                </>
              </td>
              <td>요청(메서드, URL, 상태)과 서버 본문</td>
            </tr>
            <tr>
              <th scope="row">서버에 닿지 못함</th>
              <td>서버에 연결할 수 없습니다. 네트워크 상태를 확인해 주세요.</td>
              <td>-</td>
            </tr>
            <tr>
              <th scope="row">시간 초과</th>
              <td>응답 시간이 초과되었습니다. 잠시 후 다시 시도해 주세요.</td>
              <td>-</td>
            </tr>
            <tr>
              <th scope="row">공통 응답 모양이 아닌 200 응답</th>
              <td>서버 응답을 처리하지 못했습니다.</td>
              <td>요청(메서드, URL)과 받은 본문</td>
            </tr>
          </tbody>
        </GuideTable>
        <GuideUsage>
          <GuideGood
            title="성공만 처리"
            code={'await deleteUser(userNo);\ntoast("삭제했습니다.");'}
          >
            실패하면 첫 줄에서 멈추므로 다음 줄은 성공일 때만 실행됩니다.
          </GuideGood>
          <GuideBad
            title="try/catch로 감싸기"
            code={
              'try {\n  await deleteUser(userNo);\n} catch {\n  alertLayer("삭제하지 못했습니다.");\n}'
            }
          >
            알림이 두 번 뜹니다. 실패를 직접 처리하려면 error: false를 씁니다.
          </GuideBad>
        </GuideUsage>
        <GuideNote type="warn">
          실패한 요청은 다시 시도하지 않습니다. 다시 시도하면 알림이 두 번
          뜹니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="실패를 직접 처리">
        <GuideDescription>
          실패를 화면에서 직접 처리할 때만 <code>error: false</code>를 주고{" "}
          <code>if (!res.success)</code>로 나눕니다. 이때 HTTP 에러, 시간 초과
          등도 <code>success: false</code> 응답으로 바뀌어 옵니다.
        </GuideDescription>

        <GuideCode title="error: false">{ERROR_FALSE_CODE}</GuideCode>
        <GuideNote type="warn">
          실패면 <code>data</code>가 <code>null</code>이지만 타입은{" "}
          <code>T</code>라 편집기가 알려주지 않습니다. <code>success</code>를
          확인하기 전에 <code>data</code>를 쓰지 않습니다.
        </GuideNote>
      </GuideSection>

      <GuideSection title="목록과 페이징">
        <GuideDescription>
          목록 조회는 <code>post</code>로 하고 페이징은{" "}
          <code>options.paging</code>으로 넘깁니다. 받은 <code>paging</code>을
          그대로 <code>Grid</code>에 넘기고, 페이지를 바꾸면 바뀐 값을 그대로
          다시 넘깁니다.
        </GuideDescription>

        <GuideCode title="화면">{PAGING_CODE}</GuideCode>
        <GuideUsage>
          <GuideGood
            title="페이징은 options.paging"
            code={
              'axios.post<UserType[]>("/system/user/list", filter, {\n  paging,\n});'
            }
          >
            공통이 본문에 <code>_paging</code>으로 붙여 보냅니다.
          </GuideGood>
          <GuideBad
            title="조회 조건에 페이징 값 넣기"
            code={
              'axios.post<UserType[]>("/system/user/list", {\n  ...filter,\n  pageNo: 1,\n});'
            }
          >
            업무 항목과 섞입니다. <code>axios.get</code>에 <code>paging</code>을
            넘겨도 에러가 납니다.
          </GuideBad>
        </GuideUsage>
      </GuideSection>

      <GuideSection title="백엔드와의 약속">
        <GuideDescription>
          백엔드를 만들 때 지킬 것입니다. 공통 래퍼가 이 모양을 전제로
          동작합니다.
        </GuideDescription>

        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-text-muted">
          <li>
            모든 응답은 공통 응답 모양(<code>resCd</code>, <code>resMsg</code>,{" "}
            <code>success</code>, <code>data</code>, <code>paging</code>
            )으로 보냅니다. 본문이 없는 응답(204)도 쓰지 않습니다.
          </li>
          <li>
            업무 에러는 HTTP 200 + <code>success: false</code>로 보냅니다. HTTP
            4xx·5xx는 브라우저가 콘솔에 직접 찍는 한 줄을 코드로 막을 수
            없습니다.
          </li>
          <li>
            목록 조회의 페이징 정보는 본문의 <code>_paging</code>(
            <code>pageNo</code>, <code>pageSize</code>,{" "}
            <code>pageGroupSize</code>)으로 받습니다. 응답의 <code>paging</code>
            에는 받은 세 값을 그대로 돌려주고 전체 건수 <code>total</code>을
            채웁니다.
          </li>
          <li>
            <code>_</code>로 시작하는 본문 항목은 공통이 붙이는 값입니다. 업무
            항목은 컬럼명을 camelCase로 바꾼 것이라 겹치지 않습니다.
          </li>
        </ul>
        <GuideCode lang="text" title="주고받는 본문 (예)">
          {CONTRACT_CODE}
        </GuideCode>
        <GuideNote>
          아직 정하지 않은 것: 성공·실패 응답 코드(<code>resCd</code>)의 값,
          인증 정보를 붙이는 방법(요청 인터셉터에 자리만 있음), 401일 때 로그인
          화면으로 보내기, 개발·운영 백엔드 주소(지금은 같은 도메인의{" "}
          <code>/api</code>로 가정)
        </GuideNote>
      </GuideSection>
    </GuidePage>
  );
}
