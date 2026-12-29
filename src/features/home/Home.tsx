/**
 * 홈 화면(`/`)을 정의한다.
 */

/**
 * 홈 화면을 그린다.
 */
export default function Home() {
  return (
    // 메인 화면은 메뉴가 아니므로 화면 이름(제목)을 두지 않음
    <section className="flex flex-col gap-8">
      <p>대시보드</p>
    </section>
  );
}
