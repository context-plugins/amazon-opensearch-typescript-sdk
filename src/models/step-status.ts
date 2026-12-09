import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * One of 4 statuses that a step can go through returned as part of the GetUpgradeStatusResponse
 * object. The status can take one of the following values: In Progress Succeeded Succeeded with
 * Issues Failed
 */
export const StepStatus = {
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  SucceededWithIssues: "SUCCEEDED_WITH_ISSUES",
  Failed: "FAILED",
} as const;
export type StepStatus = (typeof StepStatus)[keyof typeof StepStatus] | (string & {});

export const stepStatusSchema: EnumSchema<StepStatus> = s.enumOf<StepStatus>(StepStatus);
