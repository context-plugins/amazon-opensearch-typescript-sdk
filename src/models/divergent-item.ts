import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { divergentFieldSchema, type DivergentField } from "./divergent-field.js";

export type DivergentItem = {
  /** The name of the item. */
  name?: string;
  /** The fields of the item that differ. */
  fields?: DivergentField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const divergentItemSchema: Schema<DivergentItem> = s.object<DivergentItem>(
  {
    name: s.optional(s.string()),
    fields: s.optional(s.array(s.lazy(() => divergentFieldSchema))),
    _keysMap: {
      name: "Name",
      fields: "Fields",
    },
  },
  { additionalProperties: s.json() },
);
