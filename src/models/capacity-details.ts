import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityDetails = {
  /** The current capacity in OpenSearch Compute Units (OCUs). */
  capacityInOcu?: number;
  /** The current autoscaling status for the collection group. */
  autoscalingStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityDetailsSchema: Schema<CapacityDetails> = s.object<CapacityDetails>(
  {
    capacityInOcu: s.optional(s.float64()),
    autoscalingStatus: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
