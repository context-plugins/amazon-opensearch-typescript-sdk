import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ZoneAwarenessConfig = {
  /**
   * If you enabled multiple Availability Zones, this value is the number of zones that you want the
   * domain to use. Valid values are 2 and 3. If your domain is provisioned within a VPC, this value
   * be equal to number of subnets.
   */
  availabilityZoneCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const zoneAwarenessConfigSchema: Schema<ZoneAwarenessConfig> = s.object<ZoneAwarenessConfig>(
  {
    availabilityZoneCount: s.optional(s.int()),
    _keysMap: {
      availabilityZoneCount: "AvailabilityZoneCount",
    },
  },
  { additionalProperties: s.json() },
);
