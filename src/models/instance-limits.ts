import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceCountLimitsSchema, type InstanceCountLimits } from "./instance-count-limits.js";

export type InstanceLimits = {
  instanceCountLimits?: InstanceCountLimits;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceLimitsSchema: Schema<InstanceLimits> = s.object<InstanceLimits>(
  {
    instanceCountLimits: s.optional(s.lazy(() => instanceCountLimitsSchema)),
    _keysMap: {
      instanceCountLimits: "InstanceCountLimits",
    },
  },
  { additionalProperties: s.json() },
);
