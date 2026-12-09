import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySchema, type Policy } from "./policy.js";

export type DivergentField = {
  /** The location of the field within the item. */
  path?: string;
  /** The field's value on the source domain. */
  sourceValue?: string;
  /** The field's value on the target domain. */
  targetValue?: string;
  /** How the comparison treats this field. */
  policy?: Policy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const divergentFieldSchema: Schema<DivergentField> = s.object<DivergentField>(
  {
    path: s.optional(s.string()),
    sourceValue: s.optional(s.string()),
    targetValue: s.optional(s.string()),
    policy: s.optional(s.lazy(() => policySchema)),
    _keysMap: {
      path: "Path",
      sourceValue: "SourceValue",
      targetValue: "TargetValue",
      policy: "Policy",
    },
  },
  { additionalProperties: s.json() },
);
