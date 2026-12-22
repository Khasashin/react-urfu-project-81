import { describe, expect, it } from "vitest";
import HexletCode from "../src/index.js";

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
});
