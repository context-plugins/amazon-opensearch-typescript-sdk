import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether the action was scheduled manually (CUSTOMER, or by OpenSearch Service automatically
 * (SYSTEM).
 */
export const ScheduledBy = {
  Customer: "CUSTOMER",
  System: "SYSTEM",
} as const;
export type ScheduledBy = (typeof ScheduledBy)[keyof typeof ScheduledBy] | (string & {});

export const scheduledBySchema: EnumSchema<ScheduledBy> = s.enumOf<ScheduledBy>(ScheduledBy);
