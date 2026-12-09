import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the current step that an upgrade is on. */
export const StepStatusGetUpgradeStatusResponse = {
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  SucceededWithIssues: "SUCCEEDED_WITH_ISSUES",
  Failed: "FAILED",
} as const;
export type StepStatusGetUpgradeStatusResponse =
  | (typeof StepStatusGetUpgradeStatusResponse)[keyof typeof StepStatusGetUpgradeStatusResponse]
  | (string & {});

export const stepStatusGetUpgradeStatusResponseSchema: EnumSchema<StepStatusGetUpgradeStatusResponse> =
  s.enumOf<StepStatusGetUpgradeStatusResponse>(StepStatusGetUpgradeStatusResponse);
