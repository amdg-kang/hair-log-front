/**
 * 앱의 최상위 화면 컴포넌트를 정의한다.
 */
import { Route, Routes } from "react-router";
import { CustomerLayout } from "@/components/layout/CustomerLayout";
import { RoleSwitch } from "@/components/layout/RoleSwitch";
import CustomerHairLog from "@/features/customer/CustomerHairLog";
import CustomerReservation from "@/features/customer/CustomerReservation";
import CustomerReservationDone from "@/features/customer/CustomerReservationDone";
import { AutoRouter } from "@/router/AutoRouter";
import { ROUTES } from "@/router/routes";

/**
 * URL에 맞는 화면을 그린다.
 *
 * 고객 화면은 메뉴 없는 고객용 틀 안에 직접 연결한다.
 * 나머지 라우트는 메뉴 데이터로 자동으로 만든다. 새 화면은 메뉴 데이터에 화면을 넣고 화면 파일을 만들면 연결된다.
 */
export function App() {
  return (
    <>
      <Routes>
        <Route element={<CustomerLayout />}>
          <Route
            path={ROUTES.CUSTOMER_HAIR_LOG}
            element={<CustomerHairLog />}
          />
          <Route
            path={ROUTES.CUSTOMER_RESERVATION}
            element={<CustomerReservation />}
          />
          <Route
            path={ROUTES.CUSTOMER_RESERVATION_DONE}
            element={<CustomerReservationDone />}
          />
        </Route>

        <Route path="*" element={<AutoRouter />} />
      </Routes>

      {/* 로그인이 생기기 전에 쓰는 임시 역할 버튼. 직원 화면과 고객 화면에 모두 둠 */}
      <RoleSwitch />
    </>
  );
}
