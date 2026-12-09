import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  upgradeStepStatusUpgradeStepItemSchema,
  type UpgradeStepStatusUpgradeStepItem,
} from "./upgrade-step-status-upgrade-step-item.js";
import {
  upgradeStepUpgradeStepItemSchema,
  type UpgradeStepUpgradeStepItem,
} from "./upgrade-step-upgrade-step-item.js";

export type UpgradeStepItem = {
  /**
   * One of three steps that an upgrade or upgrade eligibility check goes through: PreUpgradeCheck
   * Snapshot Upgrade
   */
  upgradeStep?: UpgradeStepUpgradeStepItem;
  /**
   * The current status of the upgrade. The status can take one of the following values: In Progress
   * Succeeded Succeeded with Issues Failed
   */
  upgradeStepStatus?: UpgradeStepStatusUpgradeStepItem;
  /**
   * A list of strings containing detailed information about the errors encountered in a particular
   * step.
   */
  issues?: string[];
  /** The floating point value representing the progress percentage of a particular step. */
  progressPercent?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const upgradeStepItemSchema: Schema<UpgradeStepItem> = s.object<UpgradeStepItem>(
  {
    upgradeStep: s.optional(s.lazy(() => upgradeStepUpgradeStepItemSchema)),
    upgradeStepStatus: s.optional(s.lazy(() => upgradeStepStatusUpgradeStepItemSchema)),
    issues: s.optional(s.array(s.string())),
    progressPercent: s.optional(s.float64()),
    _keysMap: {
      upgradeStep: "UpgradeStep",
      upgradeStepStatus: "UpgradeStepStatus",
      issues: "Issues",
      progressPercent: "ProgressPercent",
    },
  },
  { additionalProperties: s.json() },
);
