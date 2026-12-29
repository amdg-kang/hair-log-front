/**
 * 이름 문자열로 Lucide 아이콘을 그리는 공통 아이콘 컴포넌트를 정의한다.
 *
 * 아이콘 이름은 https://lucide.dev/icons 에서 찾는다. (예: `plus`, `trash`, `settings`)
 * Lucide 아이콘 목록은 크기가 커서 앱을 처음 열 때 받는 파일에 넣지 않고, 아이콘을 처음 그릴 때 따로 받는다.
 */
import { lazy, Suspense } from "react";
import type { ReactNode } from "react";
import type { LucideProps } from "lucide-react";
import type { IconName } from "lucide-react/dynamic";

/** 아이콘 크기. `xs` 12px, `sm` 14px, `md` 16px, `lg` 20px, `xl` 24px */
export type IconSizeType = "xs" | "sm" | "md" | "lg" | "xl";

/** 크기 단계별 아이콘 크기(px) */
const ICON_SIZE_PX: Record<IconSizeType, number> = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
};

/** `Icon`의 props. 그 밖의 SVG 속성도 그대로 받음 */
type IconProps = Omit<LucideProps, "size" | "width" | "height"> & {
  /** Lucide 아이콘 이름. 소문자와 하이픈 형식 (예: `trash`). 없으면 `fallback`을 그림 */
  name?: string;

  /** 크기. 기본 `md` */
  size?: IconSizeType;

  /**
   * 너비. 숫자는 px. `size`보다 우선.
   *
   * 아이콘은 항상 정사각형이라 높이는 받지 않고, 높이도 이 값을 따름
   */
  width?: number | string;

  /** 이름이 없거나 Lucide에 없는 이름일 때 대신 그릴 것. 기본은 아무것도 그리지 않음 */
  fallback?: ReactNode;
};

/** 아이콘 목록을 받은 뒤 아이콘을 그리는 컴포넌트의 props */
type LucideIconProps = LucideProps & {
  /** Lucide 아이콘 이름 */
  name: string;

  /** Lucide에 없는 이름일 때 대신 그릴 것 */
  fallback: ReactNode;
};

/**
 * Lucide 아이콘 목록을 받은 뒤 아이콘을 그리는 컴포넌트.
 *
 * `lazy()`로 감싸 아이콘 목록이 별도 파일로 나뉘게 함. 처음 그릴 때 한 번만 받음
 */
const LazyLucideIcon = lazy(async () => {
  const { DynamicIcon, dynamicIconImports } =
    await import("lucide-react/dynamic");

  /**
   * 이름이 Lucide에 있으면 아이콘을 그리고, 없으면 대신 그릴 것을 그린다.
   */
  function LucideIcon({ name, fallback, ...props }: LucideIconProps) {
    const isIconName = Object.hasOwn(dynamicIconImports, name);

    // 메뉴처럼 서버에서 받은 이름도 들어오므로 없는 이름을 걸러냄
    if (!isIconName) {
      // 개발 중에는 잘못 쓴 이름을 찾을 수 있도록 콘솔에 경고
      if (import.meta.env.DEV) {
        console.warn(`[Icon] Lucide에 없는 아이콘 이름입니다: "${name}"`);
      }
      return <>{fallback}</>;
    }

    return <DynamicIcon name={name as IconName} {...props} />;
  }

  return { default: LucideIcon };
});

/**
 * 이름에 해당하는 아이콘을 그린다. 이름이 없거나 없는 이름이면 `fallback`을 그린다.
 *
 * 아이콘 파일은 처음 쓸 때 받아 오므로, 처음 한 번은 잠깐 빈칸으로 보일 수 있다.
 *
 * @param props 아이콘 이름과 SVG 속성
 * @param props.name Lucide 아이콘 이름
 * @param props.size 크기. 기본 `md`
 * @param props.width 너비. 숫자는 px. 높이도 이 값을 따름
 * @param props.fallback 이름이 없거나 없는 이름일 때 대신 그릴 것
 * @param props.className 배치(바깥 여백, 정렬)에 쓸 클래스
 *
 * @example
 * <Icon name="trash" />
 * <Icon name="trash" size="lg" />
 * <Icon name={menu.icon} fallback={menu.label.charAt(0)} />
 */
export function Icon({
  name,
  size = "md",
  width,
  fallback = null,
  ...props
}: IconProps) {
  // 너비를 직접 지정하면 크기 단계는 무시. Lucide의 size가 너비와 높이를 함께 정함
  const iconSize = width ?? ICON_SIZE_PX[size];

  // 이름이 없음. 메뉴에 아이콘을 지정하지 않은 경우 등
  if (!name) return <>{fallback}</>;

  // 아이콘 목록을 받는 동안은 같은 크기의 빈칸으로 자리만 잡음
  const placeholder = (
    <span
      className="inline-block shrink-0"
      style={{ width: iconSize, height: iconSize }}
      aria-hidden="true"
    />
  );

  // 장식용이므로 화면 낭독기에서는 읽지 않음. 아이콘만 있는 버튼은 버튼에 aria-label을 붙임
  return (
    <Suspense fallback={placeholder}>
      <LazyLucideIcon
        name={name}
        fallback={fallback}
        size={iconSize}
        aria-hidden="true"
        {...props}
      />
    </Suspense>
  );
}
