/**
 * Tab 가이드의 모양(variant) 예제를 정의한다.
 */
// @guide-start
import { Tab, TabGroup } from "@/components/common/Tab";
// @guide-end

/**
 * 모양 네 가지의 탭 묶음을 위아래로 그린다. 모양 이름표와 테두리는 예제용 틀이다.
 */
export function TabVariantExample() {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-col gap-2 rounded-xl border border-dashed border-border-strong bg-surface p-3">
        <code className="self-start">line</code>

        {/* @guide-start */}
        <TabGroup variant="line">
          <Tab value="basic" label="기본 정보">
            <p className="text-sm text-text-muted">기본 정보 영역</p>
          </Tab>
          <Tab value="role" label="권한">
            <p className="text-sm text-text-muted">권한 영역</p>
          </Tab>
        </TabGroup>

        {/* @guide-end */}
      </div>
      <div className="flex flex-col gap-2 rounded-xl border border-dashed border-border-strong bg-surface p-3">
        <code className="self-start">seg</code>

        {/* @guide-start */}
        <TabGroup variant="seg">
          <Tab value="day" label="일" />
          <Tab value="week" label="주" />
          <Tab value="month" label="월" />
        </TabGroup>

        {/* @guide-end */}
      </div>
      <div className="flex flex-col gap-2 rounded-xl border border-dashed border-border-strong bg-surface p-3">
        <code className="self-start">chip</code>

        {/* @guide-start */}
        <TabGroup variant="chip">
          <Tab value="all" label="전체" />
          <Tab value="active" label="활성" />
          <Tab value="dormant" label="휴면" />
        </TabGroup>

        {/* @guide-end */}
      </div>
      <div className="flex flex-col gap-2 rounded-xl border border-dashed border-border-strong bg-surface p-3">
        <code className="self-start">box</code>

        {/* @guide-start */}
        <TabGroup variant="box">
          <Tab value="basic" label="기본 정보">
            <p className="text-sm text-text-muted">기본 정보 영역</p>
          </Tab>
          <Tab value="role" label="권한">
            <p className="text-sm text-text-muted">권한 영역</p>
          </Tab>
        </TabGroup>

        {/* @guide-end */}
      </div>
    </div>
  );
}
