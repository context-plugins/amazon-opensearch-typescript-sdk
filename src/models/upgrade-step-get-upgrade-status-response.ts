import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** One of three steps that an upgrade or upgrade eligibility check goes through. */
export const UpgradeStepGetUpgradeStatusResponse = {
  PreUpgradeCheck: "PRE_UPGRADE_CHECK",
  Snapshot: "SNAPSHOT",
  Upgrade: "UPGRADE",
} as const;
export type UpgradeStepGetUpgradeStatusResponse =
  | (typeof UpgradeStepGetUpgradeStatusResponse)[keyof typeof UpgradeStepGetUpgradeStatusResponse]
  | (string & {});

export const upgradeStepGetUpgradeStatusResponseSchema: EnumSchema<UpgradeStepGetUpgradeStatusResponse> =
  s.enumOf<UpgradeStepGetUpgradeStatusResponse>(UpgradeStepGetUpgradeStatusResponse);
