import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListDomainMaintenances = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
} as const;
export type StatusListDomainMaintenances =
  | (typeof StatusListDomainMaintenances)[keyof typeof StatusListDomainMaintenances]
  | (string & {});

export const statusListDomainMaintenancesSchema: EnumSchema<StatusListDomainMaintenances> =
  s.enumOf<StatusListDomainMaintenances>(StatusListDomainMaintenances);
