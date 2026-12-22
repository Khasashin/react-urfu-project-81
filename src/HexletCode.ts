import FormBuilder, { type Template } from "./FormBuilder.js";
import Tag from "./Tag.js";

export type FormOptions = {
  url?: string;
  method?: string;
} & Record<string, string | number | boolean | undefined>;

export default class HexletCode {
  static formFor(
    template: Template,
    options: FormOptions = {},
    callback?: (f: FormBuilder) => void,
  ): string {
    const { url = "#", method = "post", ...rest } = options;
    const builder = new FormBuilder(template);
    callback?.(builder);
    return new Tag("form", { action: url, method, ...rest }, builder.render()).toString();
  }
}
