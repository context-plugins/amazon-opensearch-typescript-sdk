import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifecyclePolicyStats = {
  /** The number of retention lifecycle policies in the current account. */
  retentionPolicyCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyStatsSchema: Schema<LifecyclePolicyStats> = s.object<LifecyclePolicyStats>(
  {
    retentionPolicyCount: s.optional(s.int()),
    _keysMap: {
      retentionPolicyCount: "RetentionPolicyCount",
    },
  },
  { additionalProperties: s.json() },
);
