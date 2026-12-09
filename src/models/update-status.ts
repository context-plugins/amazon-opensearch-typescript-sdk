import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of your service software update. This field can take the following values: ELIGIBLE,
 * PENDING_UPDATE, IN_PROGRESS, COMPLETED, and NOT_ELIGIBLE.
 */
export const UpdateStatus = {
  PendingUpdate: "PENDING_UPDATE",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  NotEligible: "NOT_ELIGIBLE",
  Eligible: "ELIGIBLE",
} as const;
export type UpdateStatus = (typeof UpdateStatus)[keyof typeof UpdateStatus] | (string & {});

export const updateStatusSchema: EnumSchema<UpdateStatus> = s.enumOf<UpdateStatus>(UpdateStatus);
