import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsZoneAwarenessConfig = {
  /**
   * An integer value to indicate the number of availability zones for a domain when zone awareness
   * is enabled. This should be equal to number of subnets if VPC endpoints is enabled
   */
  availabilityZoneCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esZoneAwarenessConfigSchema: Schema<EsZoneAwarenessConfig> = s.object<EsZoneAwarenessConfig>(
  {
    availabilityZoneCount: s.optional(s.int()),
    _keysMap: {
      availabilityZoneCount: "AvailabilityZoneCount",
    },
  },
  { additionalProperties: s.json() },
);
