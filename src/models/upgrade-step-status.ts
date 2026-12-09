import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of a particular step during an upgrade. The status can take one of the following
 * values: In Progress Succeeded Succeeded with Issues Failed
 */
export const UpgradeStepStatus = {
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  SucceededWithIssues: "SUCCEEDED_WITH_ISSUES",
  Failed: "FAILED",
} as const;
export type UpgradeStepStatus = (typeof UpgradeStepStatus)[keyof typeof UpgradeStepStatus] | (string & {});

export const upgradeStepStatusSchema: EnumSchema<UpgradeStepStatus> =
  s.enumOf<UpgradeStepStatus>(UpgradeStepStatus);
