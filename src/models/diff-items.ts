import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { divergentItemSchema, type DivergentItem } from "./divergent-item.js";

export type DiffItems = {
  /** The names of items that exist only on the source domain. */
  sourceOnly?: string[];
  /** The names of items that exist only on the target domain. */
  targetOnly?: string[];
  /** The items that exist on both domains but differ, with the diverging fields. */
  diverged?: DivergentItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diffItemsSchema: Schema<DiffItems> = s.object<DiffItems>(
  {
    sourceOnly: s.optional(s.array(s.string())),
    targetOnly: s.optional(s.array(s.string())),
    diverged: s.optional(s.array(s.lazy(() => divergentItemSchema))),
    _keysMap: {
      sourceOnly: "SourceOnly",
      targetOnly: "TargetOnly",
      diverged: "Diverged",
    },
  },
  { additionalProperties: s.json() },
);
