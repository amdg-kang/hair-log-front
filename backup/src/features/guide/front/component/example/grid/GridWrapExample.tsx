/**
 * Grid 가이드의 긴 글자 줄바꿈(wrap) 예제를 정의한다.
 */
// @guide-start
import { Grid } from "@/components/common/Grid";
// @guide-end

// @guide-start
/** 권한 하나 */
type RoleType = {
  /** 권한 코드 */
  roleCd: string;

  /** 권한 이름 */
  roleNm: string;

  /** 권한 설명 */
  roleDesc: string;
};

/** 권한 목록 */
const ROLE_LIST: RoleType[] = [
  {
    roleCd: "ADMIN",
    roleNm: "관리자",
    roleDesc:
      "모든 메뉴를 보고 고칠 수 있습니다. 사용자와 권한, 메뉴 설정을 바꿀 수 있으므로 꼭 필요한 사람에게만 줍니다.",
  },
  {
    roleCd: "MANAGER",
    roleNm: "담당자",
    roleDesc:
      "맡은 업무의 메뉴를 보고 고칠 수 있습니다. 시스템 설정 메뉴는 볼 수 없습니다.",
  },
  {
    roleCd: "VIEWER",
    roleNm: "조회자",
    roleDesc: "맡은 업무의 메뉴를 보기만 합니다.",
  },
];
// @guide-end

/**
 * 설명이 긴 권한 목록을 줄을 바꿔 다 보여주는 그리드로 그린다.
 */
export function GridWrapExample() {
  return (
    // @guide-start
    <Grid title="권한 목록" wrap>
      <table>
        <thead>
          <tr>
            <th scope="col">코드</th>
            <th scope="col">이름</th>
            <th scope="col">설명</th>
          </tr>
        </thead>
        <tbody>
          {ROLE_LIST.map((role) => (
            <tr key={role.roleCd}>
              <td className="font-semibold whitespace-nowrap text-text">
                {role.roleCd}
              </td>
              <td className="whitespace-nowrap">{role.roleNm}</td>
              <td>{role.roleDesc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Grid>
    // @guide-end
  );
}
