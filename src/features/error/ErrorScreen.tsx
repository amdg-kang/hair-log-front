/**
 * 에러 화면(404, 화면 파일 없음, 잘못된 접근)이 함께 쓰는 틀을 정의한다.
 *
 * 아이콘, 에러 이름, 제목, 설명, 홈으로 가는 버튼을 가운데에 세로로 놓는다.
 * 에러 화면은 이 틀에 문구만 넘기고, 더 보여줄 것이 있으면 children으로 넘긴다.
 */
import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { Button } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { ROUTES } from "@/router/routes";

/** 에러 화면의 강조색 */
type ErrorScreenToneType = "primary" | "warning" | "danger";

/** `ErrorScreen`의 props */
type ErrorScreenProps = {
  /** 제목 위의 큰 아이콘. Lucide 아이콘 이름 */
  icon: string;

  /** 아이콘 바탕색. 없는 주소 `primary`, 준비 중 `warning`, 잘못된 사용 `danger` */
  tone: ErrorScreenToneType;

  /** 제목 위의 작은 에러 이름 (예: `404`, `NOT READY`) */
  code: string;

  /** 제목 */
  title: string;

  /** 무엇이 문제이고 어떻게 하면 되는지 */
  description: string;

  /** 설명 아래에 더 보여줄 것 (개발용 정보 등) */
  children?: ReactNode;
};

/** 강조색별 아이콘 바탕 클래스 */
const TONE_CLASS: Record<ErrorScreenToneType, string> = {
  primary: "bg-primary-soft text-primary",
  warning: "bg-warning-soft text-warning-ink",
  danger: "bg-danger-soft text-danger-ink",
};

/**
 * 에러 화면의 틀을 그린다.
 */
export function ErrorScreen({
  icon,
  tone,
  code,
  title,
  description,
  children,
}: ErrorScreenProps) {
  const navigate = useNavigate();

  return (
    <section className="flex animate-fade-in flex-col items-center px-4 py-16 text-center lg:py-24">
      <span
        className={`grid size-18 place-items-center rounded-3xl ${TONE_CLASS[tone]}`}
      >
        <Icon name={icon} width={34} />
      </span>
      <p className="mt-6 text-xs font-bold tracking-widest text-text-subtle">
        {code}
      </p>
      <h1 className="mt-1.5 text-2xl font-bold">{title}</h1>
      <p className="mt-2.5 max-w-md text-sm leading-relaxed text-text-muted">
        {description}
      </p>

      {/* 더 보여줄 것이 있는 에러 화면만 */}
      {children && <div className="mt-6 w-full max-w-md">{children}</div>}

      <Button
        variant="fill"
        icon="house"
        className="mt-8"
        onClick={() => navigate(ROUTES.HOME)}
      >
        홈으로 가기
      </Button>
    </section>
  );
}
