import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AossTag = {
  /** The key to use in the tag. */
  key: string;
  /** The value of the tag. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aossTagSchema: Schema<AossTag> = s.object<AossTag>(
  {
    key: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
