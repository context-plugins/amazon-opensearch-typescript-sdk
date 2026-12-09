import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stepStatusSchema, type StepStatus } from "./step-status.js";
import { upgradeStepSchema, type UpgradeStep } from "./upgrade-step.js";

export type EsGetUpgradeStatusResponse = {
  /**
   * Represents one of 3 steps that an Upgrade or Upgrade Eligibility Check does through:
   * PreUpgradeCheck Snapshot Upgrade
   */
  upgradeStep?: UpgradeStep;
  /**
   * One of 4 statuses that a step can go through returned as part of the GetUpgradeStatusResponse
   * object. The status can take one of the following values: In Progress Succeeded Succeeded with
   * Issues Failed
   */
  stepStatus?: StepStatus;
  /** A string that describes the update briefly */
  upgradeName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esGetUpgradeStatusResponseSchema: Schema<EsGetUpgradeStatusResponse> =
  s.object<EsGetUpgradeStatusResponse>(
    {
      upgradeStep: s.optional(s.lazy(() => upgradeStepSchema)),
      stepStatus: s.optional(s.lazy(() => stepStatusSchema)),
      upgradeName: s.optional(s.string()),
      _keysMap: {
        upgradeStep: "UpgradeStep",
        stepStatus: "StepStatus",
        upgradeName: "UpgradeName",
      },
    },
    { additionalProperties: s.json() },
  );
