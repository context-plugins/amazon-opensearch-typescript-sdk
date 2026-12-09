import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stepStatusGetUpgradeStatusResponseSchema,
  type StepStatusGetUpgradeStatusResponse,
} from "./step-status-get-upgrade-status-response.js";
import {
  upgradeStepGetUpgradeStatusResponseSchema,
  type UpgradeStepGetUpgradeStatusResponse,
} from "./upgrade-step-get-upgrade-status-response.js";

export type GetUpgradeStatusResponse = {
  /** One of three steps that an upgrade or upgrade eligibility check goes through. */
  upgradeStep?: UpgradeStepGetUpgradeStatusResponse;
  /** The status of the current step that an upgrade is on. */
  stepStatus?: StepStatusGetUpgradeStatusResponse;
  /** A string that describes the update. */
  upgradeName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUpgradeStatusResponseSchema: Schema<GetUpgradeStatusResponse> =
  s.object<GetUpgradeStatusResponse>(
    {
      upgradeStep: s.optional(s.lazy(() => upgradeStepGetUpgradeStatusResponseSchema)),
      stepStatus: s.optional(s.lazy(() => stepStatusGetUpgradeStatusResponseSchema)),
      upgradeName: s.optional(s.string()),
      _keysMap: {
        upgradeStep: "UpgradeStep",
        stepStatus: "StepStatus",
        upgradeName: "UpgradeName",
      },
    },
    { additionalProperties: s.json() },
  );
