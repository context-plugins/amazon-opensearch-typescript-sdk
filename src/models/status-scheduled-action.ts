import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the scheduled action. */
export const StatusScheduledAction = {
  PendingUpdate: "PENDING_UPDATE",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Completed: "COMPLETED",
  NotEligible: "NOT_ELIGIBLE",
  Eligible: "ELIGIBLE",
} as const;
export type StatusScheduledAction =
  | (typeof StatusScheduledAction)[keyof typeof StatusScheduledAction]
  | (string & {});

export const statusScheduledActionSchema: EnumSchema<StatusScheduledAction> =
  s.enumOf<StatusScheduledAction>(StatusScheduledAction);
