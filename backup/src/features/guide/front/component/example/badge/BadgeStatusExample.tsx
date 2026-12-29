/**
 * Badge 가이드의 상태 코드 배지 예제를 정의한다.
 */
// @guide-start
import { Badge } from "@/components/common/Badge";
import type { BadgeColorType } from "@/components/common/Badge";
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

/** 목록에 보여줄 사용자 */
type UserType = {
  /** 사용자 이름 */
  userNm: string;

  /** 상태 코드 */
  statusCd: UserStatusCdType;
};

/** 사용자 목록 */
const USER_LIST: UserType[] = [
  { userNm: "김민준", statusCd: "ACTIVE" },
  { userNm: "이서연", statusCd: "DORMANT" },
  { userNm: "박지호", statusCd: "BANNED" },
];
// @guide-end

/**
 * 사용자마다 상태 코드에 맞는 색의 배지를 그린다.
 */
export function BadgeStatusExample() {
  return (
    // @guide-start
    <ul className="flex flex-col gap-2 text-sm">
      {USER_LIST.map((user) => {
        const status = USER_STATUS[user.statusCd];
        return (
          <li key={user.userNm} className="flex items-center gap-2">
            <span className="w-16">{user.userNm}</span>
            <Badge color={status.color} dot>
              {status.label}
            </Badge>
          </li>
        );
      })}
    </ul>
    // @guide-end
  );
}
