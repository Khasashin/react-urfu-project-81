import { describe, expect, it } from "vitest";
import Tag from "../src/Tag.ts";

describe("Tag", () => {
  it("renders single tags without attributes", () => {
    expect(new Tag("br").toString()).toBe("<br>");
    expect(new Tag("hr").toString()).toBe("<hr>");
  });

  it("renders single tags with attributes", () => {
    expect(new Tag("img", { src: "path/to/image" }).toString()).toBe('<img src="path/to/image">');
    expect(new Tag("input", { type: "submit", value: "Save" }).toString()).toBe(
      '<input type="submit" value="Save">',
    );
  });

  it("renders paired tags with and without body", () => {
    expect(new Tag("label", {}, "Email").toString()).toBe("<label>Email</label>");
    expect(new Tag("label", { for: "email" }, "Email").toString()).toBe(
      '<label for="email">Email</label>',
    );
    expect(new Tag("div").toString()).toBe("<div></div>");
  });

  it("skips false and undefined attributes and formats true boolean attributes", () => {
    expect(
      new Tag("input", {
        type: "checkbox",
        checked: true,
        disabled: false,
        title: undefined,
      }).toString(),
    ).toBe('<input type="checkbox" checked>');
  });
});
