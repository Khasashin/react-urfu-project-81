import Tag from "./Tag.js";

export type TemplateValue = string | number | boolean | undefined;
export type Template = Record<string, TemplateValue>;

export type InputOptions = {
  as?: "input" | "textarea";
} & Record<string, TemplateValue>;

export default class FormBuilder {
  private readonly template: Template;

  private readonly fields: string[] = [];

  constructor(template: Template) {
    this.template = template;
  }

  input(name: string, options: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const { as = "input", ...rest } = options;
    const value = this.template[name];

    if (as === "textarea") {
      const attrs = {
        cols: 20,
        rows: 40,
        name,
        ...rest,
      };
      this.fields.push(new Tag("textarea", attrs, String(value ?? "")).toString());
      return;
    }

    const attrs = {
      name,
      type: "text",
      value: String(value ?? ""),
      ...rest,
    };
    this.fields.push(new Tag("input", attrs).toString());
  }

  render(): string {
    return this.fields.join("");
  }
}
