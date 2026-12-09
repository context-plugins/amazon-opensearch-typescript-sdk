import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { zoneStatusSchema, type ZoneStatus } from "./zone-status.js";

export type AvailabilityZoneInfo = {
  /** The name of the Availability Zone. */
  availabilityZoneName?: string;
  /**
   * The current state of the Availability Zone. Current options are Active and StandBy. Active -
   * Data nodes in the Availability Zone are in use. StandBy - Data nodes in the Availability Zone
   * are in a standby state. NotAvailable - Unable to retrieve information.
   */
  zoneStatus?: ZoneStatus;
  /** The total number of data nodes configured in the Availability Zone. */
  configuredDataNodeCount?: string;
  /** The number of data nodes active in the Availability Zone. */
  availableDataNodeCount?: string;
  /** The total number of primary and replica shards in the Availability Zone. */
  totalShards?: string;
  /**
   * The total number of primary and replica shards that aren't allocated to any of the nodes in the
   * Availability Zone.
   */
  totalUnAssignedShards?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availabilityZoneInfoSchema: Schema<AvailabilityZoneInfo> = s.object<AvailabilityZoneInfo>(
  {
    availabilityZoneName: s.optional(s.string()),
    zoneStatus: s.optional(s.lazy(() => zoneStatusSchema)),
    configuredDataNodeCount: s.optional(s.string()),
    availableDataNodeCount: s.optional(s.string()),
    totalShards: s.optional(s.string()),
    totalUnAssignedShards: s.optional(s.string()),
    _keysMap: {
      availabilityZoneName: "AvailabilityZoneName",
      zoneStatus: "ZoneStatus",
      configuredDataNodeCount: "ConfiguredDataNodeCount",
      availableDataNodeCount: "AvailableDataNodeCount",
      totalShards: "TotalShards",
      totalUnAssignedShards: "TotalUnAssignedShards",
    },
  },
  { additionalProperties: s.json() },
);
