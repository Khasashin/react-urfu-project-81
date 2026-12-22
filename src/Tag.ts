const SINGLE_TAGS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
]);

export type TagAttributes = Record<string, string | number | boolean | undefined>;

export default class Tag {
  private readonly name: string;

  private readonly attributes: TagAttributes;

  private readonly body: string;

  constructor(name: string, attributes: TagAttributes = {}, body = "") {
    this.name = name;
    this.attributes = attributes;
    this.body = body;
  }

  toString(): string {
    const attrs = Object.entries(this.attributes)
      .filter(([, value]) => value !== undefined && value !== false)
      .map(([key, value]) => (value === true ? key : `${key}="${value}"`))
      .join(" ");
    const openTag = attrs ? `<${this.name} ${attrs}>` : `<${this.name}>`;

    if (SINGLE_TAGS.has(this.name)) {
      return openTag;
    }

    return `${openTag}${this.body}</${this.name}>`;
  }
}
