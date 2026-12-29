/**
 * 상담할 예약이 없을 때 보여줄 안내를 정의한다.
 */
import { useNavigate } from "react-router";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";

/**
 * 예약을 고르라는 안내와 캘린더로 가는 버튼을 그린다. 오늘 남은 예약이 없거나 그 사이 예약이 취소됐을 때 쓴다.
 */
export function ConsultEmpty() {
  const navigate = useNavigate();

  return (
    <Card title="예약을 선택해 주세요">
      <p className="text-text-muted">
        상담할 예약이 없어요. 예약 캘린더에서 고객을 선택해 주세요.
      </p>
      <Button
        variant="fill"
        size="lg"
        icon="calendar"
        className="mt-5"
        onClick={() => navigate("/salon/reservation/calendar")}
      >
        캘린더 열기
      </Button>
    </Card>
  );
}
