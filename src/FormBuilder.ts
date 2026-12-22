import type { TagAttributes } from "./Tag.js";

export type TemplateValue = string | number | boolean | undefined;
export type Template = Record<string, TemplateValue>;

export type FormElement = {
  tag: string;
  attributes: TagAttributes;
  body?: string;
};

export type InputOptions = TagAttributes & {
  as?: "input" | "textarea";
  label?: string;
  labelHtml?: TagAttributes;
};

const capitalize = (text: string): string => (text ? text[0].toUpperCase() + text.slice(1) : text);

export default class FormBuilder {
  private readonly template: Template;

  private readonly elements: FormElement[] = [];

  constructor(template: Template) {
    this.template = template;
  }

  input(name: string, options: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const { as = "input", label, labelHtml = {}, ...rest } = options;
    const fieldAttributes = rest as TagAttributes;
    const value = String(this.template[name] ?? "");

    this.elements.push({
      tag: "label",
      attributes: { for: name, ...labelHtml },
      body: label ?? capitalize(name),
    });

    if (as === "textarea") {
      this.elements.push({
        tag: "textarea",
        attributes: {
          cols: 20,
          rows: 40,
          name,
          ...fieldAttributes,
        },
        body: value,
      });
      return;
    }

    this.elements.push({
      tag: "input",
      attributes: {
        name,
        type: "text",
        value,
        ...fieldAttributes,
      },
    });
  }

  submit(value = "Save"): void {
    this.elements.push({
      tag: "input",
      attributes: {
        type: "submit",
        value,
      },
    });
  }

  getElements(): FormElement[] {
    return [...this.elements];
  }
}
