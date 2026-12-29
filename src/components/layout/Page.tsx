/**
 * 업무 화면 전체를 감싸는 틀을 정의한다.
 *
 * 맨 위에 화면 머리말(`PageHeader`)을 그리고, 그 아래 내용 사이의 간격과 화면 아래에 고정하는 버튼 줄을 정한다.
 * 간격과 버튼 줄의 모양을 이 파일 한 곳에서 정해, 업무 화면은 배치용 클래스를 쓰지 않는다.
 */
import type { ReactNode } from "react";
import { Button, ButtonGroup } from "@/components/common/Button";
import type { GridButtonType } from "@/components/common/Grid";
import { PageHeader } from "@/components/layout/PageHeader";
import { useDevice } from "@/hooks/useDevice";

/** 화면 머리말과 아래 버튼 줄의 버튼. `Grid`의 제목 영역 버튼과 같은 모양 */
export type PageButtonType = GridButtonType;

/** `Page`의 props */
type PageProps = {
  /** 제목 오른쪽 버튼. 화면 전체에 대한 동작이나 다른 화면으로 가는 버튼 (등록, 엑셀 다운로드) */
  buttons?: PageButtonType[];

  /**
   * 화면 아래에 고정할 버튼. 입력한 값을 처리하는 버튼 (취소, 저장).
   *
   * 스크롤해도 화면 아래에 붙어 있음. PC는 오른쪽에 모으고, 모바일은 크게 줄을 채움
   */
  footerButtons?: PageButtonType[];

  /** 화면 내용 (조회 조건, 그리드, 폼). 순서대로 같은 간격을 두고 쌓음 */
  children: ReactNode;
};

/**
 * 업무 화면의 머리말, 내용, 아래 버튼 줄을 그린다. 제목과 설명은 메뉴 데이터에서 그린다.
 *
 * @example
 * <Page buttons={[{ id: "add", label: "등록", action: "add", onClick: handleAdd }]}>
 *   <SearchPanel onSearch={handleSearch}>...</SearchPanel>
 *   <Grid title="사용자 목록">...</Grid>
 * </Page>
 */
export function Page({ buttons, footerButtons, children }: PageProps) {
  const { isPC, isMobile } = useDevice();
  const hasButton = buttons !== undefined && buttons.length > 0;
  const hasFooterButton =
    footerButtons !== undefined && footerButtons.length > 0;

  // PC는 버튼을 오른쪽에 모으고, 모바일은 큰 버튼이 줄을 나눠 채움
  const footerAlign = isPC ? "right" : "left";
  const footerButtonSize = isMobile ? "lg" : "md";

  return (
    <>
      {/* 머리말과 내용 사이는 내용의 영역 사이보다 좁게 두어 제목이 내용에 붙어 보이게 함 */}
      <div className="flex flex-col gap-4">
        <PageHeader>
          {/* 버튼을 넘긴 화면만 버튼 자리를 둠 */}
          {hasButton &&
            buttons.map(({ id, label, ...button }) => (
              <Button key={id} {...button}>
                {label}
              </Button>
            ))}
        </PageHeader>

        <div className="flex flex-col gap-5">{children}</div>
      </div>

      {/* 아래 버튼 줄. 모바일은 하단 탭바(BottomMO) 위에 붙음 */}
      {hasFooterButton && (
        <div className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] z-20 mt-5 border-t border-border bg-bg/95 py-3 backdrop-blur-md lg:bottom-0">
          <ButtonGroup align={footerAlign} full={isMobile}>
            {footerButtons.map(({ id, label, ...button }) => (
              <Button key={id} size={footerButtonSize} {...button}>
                {label}
              </Button>
            ))}
          </ButtonGroup>
        </div>
      )}
    </>
  );
}
