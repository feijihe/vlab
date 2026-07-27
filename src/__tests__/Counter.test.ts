import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { Counter } from "@/components";

describe("Counter", () => {
  it("renders initial value", () => {
    const wrapper = mount(Counter, {
      props: { initial: 5 },
    });
    expect(wrapper.find(".vlab-counter__value").text()).toBe("5");
  });

  it("renders 0 by default", () => {
    const wrapper = mount(Counter);
    expect(wrapper.find(".vlab-counter__value").text()).toBe("0");
  });

  it("increments value", async () => {
    const wrapper = mount(Counter);
    const buttons = wrapper.findAll(".vlab-counter__btn");
    await buttons[1]?.trigger("click");
    expect(wrapper.find(".vlab-counter__value").text()).toBe("1");
  });

  it("decrements value", async () => {
    const wrapper = mount(Counter, {
      props: { initial: 3 },
    });
    const buttons = wrapper.findAll(".vlab-counter__btn");
    await buttons[0]?.trigger("click");
    expect(wrapper.find(".vlab-counter__value").text()).toBe("2");
  });
});
