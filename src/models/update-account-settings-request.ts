import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityLimitsSchema, type CapacityLimits } from "./capacity-limits.js";

export type UpdateAccountSettingsRequest = {
  capacityLimits?: CapacityLimits;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAccountSettingsRequestSchema: Schema<UpdateAccountSettingsRequest> =
  s.object<UpdateAccountSettingsRequest>(
    {
      capacityLimits: s.optional(s.lazy(() => capacityLimitsSchema)),
    },
    { additionalProperties: s.json() },
  );
