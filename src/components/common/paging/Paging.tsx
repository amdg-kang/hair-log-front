/**
 * 목록 아래에 두는 공통 페이징(`Paging`)을 정의한다.
 *
 * 응답의 `paging`을 그대로 받아 그리고, 페이지나 크기를 바꾸면 바뀐 페이징 정보를 화면에 알린다.
 * 다시 조회하는 일은 화면이 한다.
 *
 * - PC: 전체 건수, 페이지 크기 선택, 처음·이전 그룹·페이지 번호·다음 그룹·마지막 버튼
 * - 모바일: 전체 건수, 다음 페이지를 이어 붙이는 더보기 버튼
 *
 * 화면은 이 파일에서만 가져온다. (`components/common/paging/` 안의 다른 파일을 직접 가져오면 린트 에러)
 *
 * @example
 * import { Paging } from "@/components/common/paging/Paging";
 * import type { PagingType } from "@/components/common/paging/Paging";
 */
import { useEffect, useRef } from "react";
import { Button } from "@/components/common/Button";
import { Select } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";
import { useDevice } from "@/hooks/useDevice";
import type { PagingType } from "@/components/common/paging/pagingType";
import { formatNumber } from "@/utils/formatUtil";

export type { PagingType } from "@/components/common/paging/pagingType";

/** `Paging`의 props */
type PagingProps = {
  /** 페이징 정보. 응답의 `paging`을 그대로 넘김 */
  paging: PagingType;

  /**
   * 페이지나 크기를 바꿀 때.
   *
   * 바뀐 페이징 정보와, 받은 목록을 이어 붙일지 여부를 받음. 모바일 더보기면 `true`, 그 밖에는 `false`
   */
  onChange: (paging: PagingType, append: boolean) => void;

  /** 전체 건수를 보여주는지 여부. 기본 `true` */
  showTotal?: boolean;

  /** 페이지 크기 선택을 보여주는지 여부 (PC만). 기본 `true` */
  showPageSize?: boolean;

  /** 페이지 크기 선택지. 기본 `[10, 20, 50, 100]` */
  pageSizeList?: number[];

  /** 배치(바깥 여백, 너비)에 쓸 클래스 */
  className?: string;
};

/** 페이지 크기 선택지의 기본값 */
const DEFAULT_PAGE_SIZE_LIST = [10, 20, 50, 100];

/** 응답에 `pageGroupSize`가 없거나 잘못된 값일 때 쓰는 그룹 크기 */
const DEFAULT_PAGE_GROUP_SIZE = 10;

/** 페이지 번호 버튼 */
const PAGE_NUMBER_CLASS =
  "inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-1.5 text-control-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary";

/** 선택된 페이지 번호 버튼의 색 */
const SELECTED_PAGE_CLASS = "bg-primary-soft text-primary-ink";

/** 선택되지 않은 페이지 번호 버튼의 색 */
const UNSELECTED_PAGE_CLASS =
  "text-text-muted hover:bg-surface-strong hover:text-text";

/**
 * 전체 페이지 수를 구한다.
 *
 * @param total 전체 건수
 * @param pageSize 한 페이지의 행 수
 * @returns 전체 페이지 수. 0건이어도 `1`
 */
function getTotalPage(total: number, pageSize: number) {
  // 행 수가 잘못 오면 나눌 수 없으므로 한 페이지로 봄
  if (pageSize < 1) return 1;

  return Math.max(1, Math.ceil(total / pageSize));
}

/**
 * 현재 페이지가 속한 그룹의 첫 페이지와 마지막 페이지를 구한다.
 *
 * @param pageNo 현재 페이지
 * @param pageGroupSize 한 그룹의 페이지 수
 * @param totalPage 전체 페이지 수
 * @returns 그룹의 범위
 * - `startPage`: 그룹의 첫 페이지
 * - `endPage`: 그룹의 마지막 페이지. 전체 페이지 수를 넘지 않음
 */
function getPageGroup(
  pageNo: number,
  pageGroupSize: number,
  totalPage: number,
) {
  const startPage =
    Math.floor((pageNo - 1) / pageGroupSize) * pageGroupSize + 1;
  const endPage = Math.min(startPage + pageGroupSize - 1, totalPage);

  return { startPage, endPage };
}

/**
 * 첫 페이지부터 마지막 페이지까지의 번호 목록을 만든다.
 *
 * @param startPage 첫 페이지
 * @param endPage 마지막 페이지
 * @returns 페이지 번호 목록
 */
function buildPageNoList(startPage: number, endPage: number) {
  const pageNoList: number[] = [];

  for (let pageNo = startPage; pageNo <= endPage; pageNo++) {
    pageNoList.push(pageNo);
  }

  return pageNoList;
}

/**
 * 페이징을 그린다. 0건이면 아무것도 그리지 않는다.
 *
 * PC에서 받은 페이지가 마지막 페이지보다 크면(마지막 페이지의 행을 모두 지운 뒤 다시 조회한 경우)
 * 마지막 페이지를 다시 요청한다.
 *
 * @param props 페이징 속성
 * @param props.paging 페이징 정보
 * @param props.onChange 페이지나 크기를 바꿀 때. 바뀐 페이징 정보와 이어 붙일지 여부를 받음
 * @param props.showTotal 전체 건수를 보여주는지 여부. 기본 `true`
 * @param props.showPageSize 페이지 크기 선택을 보여주는지 여부. 기본 `true`
 * @param props.pageSizeList 페이지 크기 선택지. 기본 `[10, 20, 50, 100]`
 * @param props.className 배치(바깥 여백, 너비)에 쓸 클래스
 *
 * @example
 * <Paging paging={paging} onChange={handleChangePage} />
 */
export function Paging({
  paging,
  onChange,
  showTotal = true,
  showPageSize = true,
  pageSizeList = DEFAULT_PAGE_SIZE_LIST,
  className = "",
}: PagingProps) {
  const { isMobile } = useDevice();

  // 마지막 페이지를 다시 요청한 응답. 같은 응답으로 두 번 요청하지 않게 함
  const requestedPagingRef = useRef<PagingType | null>(null);

  const { pageNo, pageSize, total } = paging;
  const totalPage = getTotalPage(total, pageSize);

  // 백엔드가 그룹 크기를 돌려주지 않아도 페이지 번호를 그릴 수 있게 기본값을 씀
  const pageGroupSize =
    paging.pageGroupSize > 0 ? paging.pageGroupSize : DEFAULT_PAGE_GROUP_SIZE;
  const { startPage, endPage } = getPageGroup(
    Math.min(pageNo, totalPage),
    pageGroupSize,
    totalPage,
  );
  const pageNoList = buildPageNoList(startPage, endPage);

  const isFirstGroup = startPage === 1;
  const isLastGroup = endPage === totalPage;
  const isOverLastPage = total > 0 && pageNo > totalPage;

  // 마지막 페이지의 행을 지워 빈 페이지가 됨. 모바일은 받은 목록을 이어 붙이고 있어 한 페이지로 바꾸지 않음
  useEffect(() => {
    const isRequested = requestedPagingRef.current === paging;

    if (isMobile || !isOverLastPage || isRequested) return;

    requestedPagingRef.current = paging;
    onChange({ ...paging, pageNo: totalPage }, false);
  }, [isMobile, isOverLastPage, paging, totalPage, onChange]);

  /**
   * 페이지를 옮긴다. 지금 페이지면 다시 요청하지 않는다.
   *
   * @param nextPageNo 옮길 페이지
   */
  function movePage(nextPageNo: number) {
    // 지금 페이지를 다시 누름
    if (nextPageNo === pageNo) return;

    onChange({ ...paging, pageNo: nextPageNo }, false);
  }

  /**
   * 페이지 크기를 바꾸면 1페이지부터 다시 보여준다. 보던 페이지가 새 크기에서는 없을 수 있기 때문이다.
   *
   * @param value 고른 페이지 크기
   */
  function handleChangePageSize(value: string) {
    const nextPageSize = Number(value);

    onChange({ ...paging, pageNo: 1, pageSize: nextPageSize }, false);
  }

  /**
   * 더보기를 누르면 다음 페이지를 이어 붙이도록 요청한다.
   */
  function handleClickMore() {
    onChange({ ...paging, pageNo: pageNo + 1 }, true);
  }

  // 조회된 데이터가 없으면 목록이 빈 목록 안내를 보여주므로 페이징을 숨김
  if (total <= 0) return null;

  const pageSizeOptionList: OptionType[] = pageSizeList.map((size) => ({
    value: String(size),
    label: `${size}개씩`,
  }));

  const totalNode = showTotal && (
    <span className="text-control-sm text-text-subtle">
      총 <b className="font-semibold text-text">{formatNumber(total)}</b>건
    </span>
  );

  // 모바일은 받은 목록 아래에 다음 페이지를 이어 붙임
  if (isMobile) {
    const hasNextPage = pageNo < totalPage;

    return (
      <div className={`flex flex-col items-center gap-2 ${className}`}>
        {totalNode}

        {/* 마지막 페이지까지 받았으면 더보기를 숨김 */}
        {hasNextPage && (
          <Button className="w-full" onClick={handleClickMore}>
            더보기 ({formatNumber(pageNo)} / {formatNumber(totalPage)})
          </Button>
        )}
      </div>
    );
  }

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 ${className}`}
    >
      <div className="flex items-center gap-3">
        {totalNode}

        {/* 페이지 크기 선택을 끈 목록은 기본 크기로만 봄 */}
        {showPageSize && (
          <Select
            name="pageSize"
            aria-label="페이지당 행 수"
            size="sm"
            width={96}
            options={pageSizeOptionList}
            value={String(pageSize)}
            onChange={handleChangePageSize}
          />
        )}
      </div>

      <nav aria-label="페이지" className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          icon="chevrons-left"
          aria-label="첫 페이지"
          disabled={pageNo <= 1}
          onClick={() => movePage(1)}
        />

        <Button
          variant="ghost"
          size="sm"
          icon="chevron-left"
          aria-label="이전 페이지 묶음"
          disabled={isFirstGroup}
          onClick={() => movePage(startPage - 1)}
        />

        {pageNoList.map((number) => {
          const isSelected = number === pageNo;
          const colorClass = isSelected
            ? SELECTED_PAGE_CLASS
            : UNSELECTED_PAGE_CLASS;

          return (
            <button
              key={number}
              type="button"
              aria-current={isSelected ? "page" : undefined}
              className={`${PAGE_NUMBER_CLASS} ${colorClass}`}
              onClick={() => movePage(number)}
            >
              {formatNumber(number)}
            </button>
          );
        })}

        <Button
          variant="ghost"
          size="sm"
          icon="chevron-right"
          aria-label="다음 페이지 묶음"
          disabled={isLastGroup}
          onClick={() => movePage(endPage + 1)}
        />

        <Button
          variant="ghost"
          size="sm"
          icon="chevrons-right"
          aria-label="마지막 페이지"
          disabled={pageNo >= totalPage}
          onClick={() => movePage(totalPage)}
        />
      </nav>
    </div>
  );
}
