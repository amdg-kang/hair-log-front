/**
 * Button 가이드의 크기(size) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
// @guide-end

/**
 * 크기 다섯 단계를 나란히 그린다.
 */
export function ButtonSizeExample() {
  return (
    // @guide-start
    <ButtonGroup>
      <Button size="xs">xs 28</Button>
      <Button size="sm">sm 32</Button>
      <Button size="md">md 38</Button>
      <Button size="lg">lg 44</Button>
      <Button size="xl">xl 52</Button>
    </ButtonGroup>
    // @guide-end
  );
}
