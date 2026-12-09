import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The overall status of the update. The status can take one of the following values: In Progress
 * Succeeded Succeeded with Issues Failed
 */
export const UpgradeStatus = {
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  SucceededWithIssues: "SUCCEEDED_WITH_ISSUES",
  Failed: "FAILED",
} as const;
export type UpgradeStatus = (typeof UpgradeStatus)[keyof typeof UpgradeStatus] | (string & {});

export const upgradeStatusSchema: EnumSchema<UpgradeStatus> = s.enumOf<UpgradeStatus>(UpgradeStatus);
