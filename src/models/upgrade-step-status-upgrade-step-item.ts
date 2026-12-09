import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the upgrade. The status can take one of the following values: In Progress
 * Succeeded Succeeded with Issues Failed
 */
export const UpgradeStepStatusUpgradeStepItem = {
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  SucceededWithIssues: "SUCCEEDED_WITH_ISSUES",
  Failed: "FAILED",
} as const;
export type UpgradeStepStatusUpgradeStepItem =
  | (typeof UpgradeStepStatusUpgradeStepItem)[keyof typeof UpgradeStepStatusUpgradeStepItem]
  | (string & {});

export const upgradeStepStatusUpgradeStepItemSchema: EnumSchema<UpgradeStepStatusUpgradeStepItem> =
  s.enumOf<UpgradeStepStatusUpgradeStepItem>(UpgradeStepStatusUpgradeStepItem);
