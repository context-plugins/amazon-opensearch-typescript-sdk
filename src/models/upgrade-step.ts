import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Represents one of 3 steps that an Upgrade or Upgrade Eligibility Check does through:
 * PreUpgradeCheck Snapshot Upgrade
 */
export const UpgradeStep = {
  PreUpgradeCheck: "PRE_UPGRADE_CHECK",
  Snapshot: "SNAPSHOT",
  Upgrade: "UPGRADE",
} as const;
export type UpgradeStep = (typeof UpgradeStep)[keyof typeof UpgradeStep] | (string & {});

export const upgradeStepSchema: EnumSchema<UpgradeStep> = s.enumOf<UpgradeStep>(UpgradeStep);
