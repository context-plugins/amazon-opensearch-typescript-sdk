import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the action. */
export const StatusDomainMaintenanceDetails = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
} as const;
export type StatusDomainMaintenanceDetails =
  | (typeof StatusDomainMaintenanceDetails)[keyof typeof StatusDomainMaintenanceDetails]
  | (string & {});

export const statusDomainMaintenanceDetailsSchema: EnumSchema<StatusDomainMaintenanceDetails> =
  s.enumOf<StatusDomainMaintenanceDetails>(StatusDomainMaintenanceDetails);
