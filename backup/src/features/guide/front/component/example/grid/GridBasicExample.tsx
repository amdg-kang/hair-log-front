/**
 * Grid 가이드의 기본 예제를 정의한다.
 */
// @guide-start
import { Badge } from "@/components/common/Badge";
import type { BadgeColorType } from "@/components/common/Badge";
import { Grid } from "@/components/common/Grid";
import { USER_LIST } from "@/temp/data/user";
// @guide-end

// @guide-start
/** 사용자 상태 코드 */
type UserStatusCdType = "ACTIVE" | "DORMANT" | "BANNED";

/** 사용자 상태 하나를 보여줄 방법 */
type UserStatusInfoType = {
  /** 상태 이름 */
  label: string;

  /** 배지 색 */
  color: BadgeColorType;
};

/** 상태 코드별 이름과 배지 색 */
const USER_STATUS: Record<UserStatusCdType, UserStatusInfoType> = {
  ACTIVE: { label: "활성", color: "success" },
  DORMANT: { label: "휴면", color: "gray" },
  BANNED: { label: "정지", color: "danger" },
};
// @guide-end

/**
 * 사용자 목록을 표 그리드로 그린다.
 */
export function GridBasicExample() {
  return (
    // @guide-start
    <Grid title="사용자 목록">
      <table className="min-w-160">
        <thead>
          <tr>
            <th scope="col" className="w-28">
              이름
            </th>
            <th scope="col" className="w-28">
              부서
            </th>
            <th scope="col">이메일</th>
            <th scope="col" className="w-24 text-center">
              상태
            </th>
          </tr>
        </thead>
        <tbody>
          {USER_LIST.map((user) => {
            const status = USER_STATUS[user.statusCd];

            return (
              <tr key={user.userNo}>
                <td>{user.userNm}</td>
                <td>{user.deptNm}</td>
                <td>{user.email}</td>
                <td className="text-center">
                  <Badge color={status.color} dot>
                    {status.label}
                  </Badge>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Grid>
    // @guide-end
  );
}
