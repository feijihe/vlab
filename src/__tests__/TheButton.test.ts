import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { TheButton } from "@/components";

describe("TheButton", () => {
  it("renders default slot content", () => {
    const wrapper = mount(TheButton, {
      slots: { default: "Click me" },
    });
    expect(wrapper.text()).toBe("Click me");
  });

  it("has primary variant class by default", () => {
    const wrapper = mount(TheButton);
    expect(wrapper.classes()).toContain("vlab-the-button--primary");
  });

  it("applies variant class", () => {
    const wrapper = mount(TheButton, {
      props: { variant: "danger" },
    });
    expect(wrapper.classes()).toContain("vlab-the-button--danger");
  });

  it("disables button when disabled prop is true", () => {
    const wrapper = mount(TheButton, {
      props: { disabled: true },
    });
    expect(wrapper.attributes("disabled")).toBeDefined();
  });

  it("emits click event", async () => {
    const wrapper = mount(TheButton);
    await wrapper.trigger("click");
    expect(wrapper.emitted("click")).toHaveLength(1);
  });

  it("does not emit click when disabled", async () => {
    const wrapper = mount(TheButton, {
      props: { disabled: true },
    });
    await wrapper.trigger("click");
    expect(wrapper.emitted("click")).toBeUndefined();
  });
});
