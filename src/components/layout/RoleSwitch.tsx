/**
 * 화면 맨 아래에 고정하는 역할 버튼을 정의한다. 누른 역할의 메뉴와 첫 화면으로 바뀐다.
 *
 * 로그인 기능이 생기기 전에 쓰는 임시 기능이다. 로그인이 생기면 `theme.css`의 `--spacing-role`과 함께 지운다.
 */
import { useNavigate } from "react-router";
import { Tab, TabGroup } from "@/components/common/Tab";
import { loadMenuList } from "@/components/layout/menuStore";
import {
  ROLE_NM,
  selectRole,
  useRoleStore,
} from "@/components/layout/roleStore";
import type { RoleCdType } from "@/components/layout/roleStore";
import { ROUTES } from "@/router/routes";

/**
 * 역할 버튼을 그린다.
 */
export function RoleSwitch() {
  const navigate = useNavigate();
  const roleCd = useRoleStore((state) => state.roleCd);

  /**
   * 역할을 누르면 그 역할의 메뉴를 받고 첫 화면으로 간다.
   *
   * @param value 누른 역할 코드
   */
  async function handleChangeRole(value: string) {
    selectRole(value as RoleCdType);
    await loadMenuList();

    // 역할마다 다른 첫 화면은 라우터(AutoRouter)가 정함
    navigate(ROUTES.HOME);
  }

  return (
    <div
      role="group"
      aria-label="역할 전환"
      className="fixed inset-x-0 bottom-0 z-30 flex h-role items-center justify-center border-t border-border bg-surface pb-[env(safe-area-inset-bottom)]"
    >
      <TabGroup
        variant="seg"
        size="sm"
        value={roleCd}
        onChange={handleChangeRole}
      >
        {Object.entries(ROLE_NM).map(([value, label]) => (
          <Tab key={value} value={value} label={label} />
        ))}
      </TabGroup>
    </div>
  );
}
