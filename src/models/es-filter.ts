import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsFilter = {
  /** Specifies the name of the filter. */
  name?: string;
  /** Contains one or more values for the filter. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esFilterSchema: Schema<EsFilter> = s.object<EsFilter>(
  {
    name: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
    _keysMap: {
      name: "Name",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
