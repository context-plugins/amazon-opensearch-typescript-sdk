import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OsisTag = {
  /** The tag key. Tag keys must be unique for the pipeline to which they are attached. */
  key: string;
  /**
   * The value assigned to the corresponding tag key. Tag values can be null and don't have to be
   * unique in a tag set. For example, you can have a key value pair in a tag set of project :
   * Trinity and cost-center : Trinity
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osisTagSchema: Schema<OsisTag> = s.object<OsisTag>(
  {
    key: s.string(),
    value: s.string(),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
