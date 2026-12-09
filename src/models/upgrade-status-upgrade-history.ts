import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the upgrade. The status can take one of the following values: In Progress
 * Succeeded Succeeded with Issues Failed
 */
export const UpgradeStatusUpgradeHistory = {
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  SucceededWithIssues: "SUCCEEDED_WITH_ISSUES",
  Failed: "FAILED",
} as const;
export type UpgradeStatusUpgradeHistory =
  | (typeof UpgradeStatusUpgradeHistory)[keyof typeof UpgradeStatusUpgradeHistory]
  | (string & {});

export const upgradeStatusUpgradeHistorySchema: EnumSchema<UpgradeStatusUpgradeHistory> =
  s.enumOf<UpgradeStatusUpgradeHistory>(UpgradeStatusUpgradeHistory);
