import FormBuilder, { type Template } from "./FormBuilder.js";
import Tag, { type TagAttributes } from "./Tag.js";

export type FormOptions = TagAttributes & {
  url?: string;
  method?: string;
};

export default class HexletCode {
  static formFor(
    template: Template,
    options: FormOptions = {},
    callback?: (f: FormBuilder) => void,
  ): string {
    const { url = "#", method = "post", ...rest } = options;
    const builder = new FormBuilder(template);
    callback?.(builder);

    const body = builder
      .getElements()
      .map(({ tag, attributes, body: elementBody }) =>
        new Tag(tag, attributes, elementBody).toString(),
      )
      .join("");

    return new Tag("form", { action: url, method, ...rest }, body).toString();
  }
}
