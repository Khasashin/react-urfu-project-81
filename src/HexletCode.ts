import Tag from "./Tag.js";

export type Template = Record<string, string | number | boolean | undefined>;

export type FormOptions = {
  url?: string;
  method?: string;
} & Record<string, string | number | boolean | undefined>;

export type FormBuilder = object;

export default class HexletCode {
  static formFor(
    _template: Template,
    options: FormOptions = {},
    _callback?: (f: FormBuilder) => void,
  ): string {
    const { url = "#", method = "post", ...rest } = options;
    return new Tag("form", { action: url, method, ...rest }).toString();
  }
}
