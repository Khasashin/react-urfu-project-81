import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import HexletCode from "../src/index.js";

const fixturesDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "__fixtures__");

const readFixture = (name: string): string =>
  readFileSync(path.join(fixturesDir, name), "utf8").trim();

describe("HexletCode.formFor", () => {
  const template = { name: "rob", job: "hexlet", gender: "m" };

  it("generates an empty form with default action and method", () => {
    expect(HexletCode.formFor(template)).toBe('<form action="#" method="post"></form>');
    expect(HexletCode.formFor(template, {}, () => {})).toBe(
      '<form action="#" method="post"></form>',
    );
  });

  it("uses provided url as action attribute", () => {
    expect(HexletCode.formFor(template, { url: "/users" }, () => {})).toBe(
      '<form action="/users" method="post"></form>',
    );
  });

  it("supports custom method and extra attributes", () => {
    expect(HexletCode.formFor(template, { url: "/users", method: "get", class: "form" })).toBe(
      '<form action="/users" method="get" class="form"></form>',
    );
  });

  it("generates input and default textarea fields with labels", () => {
    const html = HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name");
      f.input("job", { as: "textarea" });
    });

    expect(html).toBe(readFixture("form-fields.html"));
  });

  it("passes extra attributes to input fields", () => {
    const html = HexletCode.formFor(template, {}, (f) => {
      f.input("name", { class: "user-input" });
      f.input("job");
    });

    expect(html).toBe(readFixture("form-attrs.html"));
  });

  it("overrides default textarea attributes", () => {
    const html = HexletCode.formFor(template, { url: "#" }, (f) => {
      f.input("job", { as: "textarea", rows: 50, cols: 50 });
    });

    expect(html).toBe(readFixture("form-textarea-override.html"));
  });

  it("renders a full form with default submit button", () => {
    const html = HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name");
      f.input("job", { as: "textarea" });
      f.submit();
    });

    expect(html).toBe(readFixture("form-full.html"));
  });

  it("supports custom label, labelHtml, and custom submit text", () => {
    const html = HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("job", { label: "Profession", labelHtml: { class: "label-lg" } });
      f.submit("Wow");
    });

    expect(html).toBe(readFixture("form-label-options.html"));
  });

  it("renders empty value for undefined template fields", () => {
    const html = HexletCode.formFor({ bio: undefined, name: undefined }, {}, (f) => {
      f.input("name");
      f.input("bio", { as: "textarea" });
    });

    expect(html).toBe(
      '<form action="#" method="post"><label for="name">Name</label><input name="name" type="text" value=""><label for="bio">Bio</label><textarea cols="20" rows="40" name="bio"></textarea></form>',
    );
  });

  it("throws when field does not exist in template", () => {
    expect(() =>
      HexletCode.formFor(template, { url: "/users" }, (f) => {
        f.input("name");
        f.input("job", { as: "textarea" });
        f.input("age");
      }),
    ).toThrow("Field 'age' does not exist in the template.");
  });
});
