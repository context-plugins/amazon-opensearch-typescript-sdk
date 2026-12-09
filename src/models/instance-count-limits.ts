import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceCountLimits = {
  /** The maximum allowed number of instances. */
  minimumInstanceCount?: number;
  /** The minimum allowed number of instances. */
  maximumInstanceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceCountLimitsSchema: Schema<InstanceCountLimits> = s.object<InstanceCountLimits>(
  {
    minimumInstanceCount: s.optional(s.int()),
    maximumInstanceCount: s.optional(s.int()),
    _keysMap: {
      minimumInstanceCount: "MinimumInstanceCount",
      maximumInstanceCount: "MaximumInstanceCount",
    },
  },
  { additionalProperties: s.json() },
);
