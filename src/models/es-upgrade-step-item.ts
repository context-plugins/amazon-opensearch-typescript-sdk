import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { upgradeStepStatusSchema, type UpgradeStepStatus } from "./upgrade-step-status.js";
import { upgradeStepSchema, type UpgradeStep } from "./upgrade-step.js";

export type EsUpgradeStepItem = {
  /**
   * Represents one of 3 steps that an Upgrade or Upgrade Eligibility Check does through:
   * PreUpgradeCheck Snapshot Upgrade
   */
  upgradeStep?: UpgradeStep;
  /**
   * The status of a particular step during an upgrade. The status can take one of the following
   * values: In Progress Succeeded Succeeded with Issues Failed
   */
  upgradeStepStatus?: UpgradeStepStatus;
  /**
   * A list of strings containing detailed information about the errors encountered in a particular
   * step.
   */
  issues?: string[];
  /** The Floating point value representing progress percentage of a particular step. */
  progressPercent?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esUpgradeStepItemSchema: Schema<EsUpgradeStepItem> = s.object<EsUpgradeStepItem>(
  {
    upgradeStep: s.optional(s.lazy(() => upgradeStepSchema)),
    upgradeStepStatus: s.optional(s.lazy(() => upgradeStepStatusSchema)),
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
