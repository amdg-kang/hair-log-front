/**
 * Tab 가이드의 줄바꿈(wrap) 예제를 정의한다.
 */
// @guide-start
import { Tab, TabGroup } from "@/components/common/Tab";
// @guide-end

/** 예제의 분류 목록 */
const SAMPLE_CATEGORY_LIST = [
  "전체",
  "인사",
  "총무",
  "회계",
  "영업",
  "구매",
  "생산",
  "품질",
  "물류",
  "고객지원",
  "개발",
  "기획",
  "디자인",
  "법무",
  "감사",
];

/**
 * 분류가 많아 여러 줄로 감기는 칩 탭을 그린다.
 */
export function TabWrapExample() {
  return (
    // @guide-start
    <TabGroup variant="chip" wrap>
      {SAMPLE_CATEGORY_LIST.map((category) => (
        <Tab key={category} value={category} label={category} />
      ))}
    </TabGroup>
    // @guide-end
  );
}
