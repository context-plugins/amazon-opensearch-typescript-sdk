import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the maintenance action. */
export const StatusGetDomainMaintenanceStatusResponse = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
} as const;
export type StatusGetDomainMaintenanceStatusResponse =
  | (typeof StatusGetDomainMaintenanceStatusResponse)[keyof typeof StatusGetDomainMaintenanceStatusResponse]
  | (string & {});

export const statusGetDomainMaintenanceStatusResponseSchema: EnumSchema<StatusGetDomainMaintenanceStatusResponse> =
  s.enumOf<StatusGetDomainMaintenanceStatusResponse>(StatusGetDomainMaintenanceStatusResponse);
