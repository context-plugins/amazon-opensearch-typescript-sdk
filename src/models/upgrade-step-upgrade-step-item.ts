import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * One of three steps that an upgrade or upgrade eligibility check goes through: PreUpgradeCheck
 * Snapshot Upgrade
 */
export const UpgradeStepUpgradeStepItem = {
  PreUpgradeCheck: "PRE_UPGRADE_CHECK",
  Snapshot: "SNAPSHOT",
  Upgrade: "UPGRADE",
} as const;
export type UpgradeStepUpgradeStepItem =
  | (typeof UpgradeStepUpgradeStepItem)[keyof typeof UpgradeStepUpgradeStepItem]
  | (string & {});

export const upgradeStepUpgradeStepItemSchema: EnumSchema<UpgradeStepUpgradeStepItem> =
  s.enumOf<UpgradeStepUpgradeStepItem>(UpgradeStepUpgradeStepItem);
