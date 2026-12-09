import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the Availability Zone. Current options are Active and StandBy. Active - Data
 * nodes in the Availability Zone are in use. StandBy - Data nodes in the Availability Zone are in a
 * standby state. NotAvailable - Unable to retrieve information.
 */
export const ZoneStatus = {
  Active: "Active",
  StandBy: "StandBy",
  NotAvailable: "NotAvailable",
} as const;
export type ZoneStatus = (typeof ZoneStatus)[keyof typeof ZoneStatus] | (string & {});

export const zoneStatusSchema: EnumSchema<ZoneStatus> = s.enumOf<ZoneStatus>(ZoneStatus);
