/**
 * Grid 가이드의 목록(ul) 그리드 예제를 정의한다.
 */
// @guide-start
import { Grid } from "@/components/common/Grid";
import { USER_LIST } from "@/temp/data/user";
// @guide-end

/**
 * 표 대신 `ul`로 그린 최근 가입 목록을 그린다.
 */
export function GridListExample() {
  return (
    // @guide-start
    <Grid title="최근 가입">
      <ul>
        {USER_LIST.slice(0, 4).map((user) => (
          <li key={user.userNo} className="border-t border-border px-4.5 py-3">
            <div className="flex items-center justify-between gap-3">
              <span className="truncate font-semibold text-text">
                {user.userNm}
              </span>
              <span className="shrink-0 text-sm text-text-subtle">
                {user.regDt}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Grid>
    // @guide-end
  );
}
