import { describe, expect, it } from "vitest";
import { useCounter } from "../composables/useCounter/useCounter";

describe("useCounter", () => {
  it("initializes with default value 0", () => {
    const { count } = useCounter();
    expect(count.value).toBe(0);
  });

  it("initializes with given value", () => {
    const { count } = useCounter(10);
    expect(count.value).toBe(10);
  });

  it("inc increments count", () => {
    const { count, inc } = useCounter(0);
    inc();
    expect(count.value).toBe(1);
  });

  it("dec decrements count", () => {
    const { count, dec } = useCounter(5);
    dec();
    expect(count.value).toBe(4);
  });
});
