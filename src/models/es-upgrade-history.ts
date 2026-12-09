import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esUpgradeStepItemSchema, type EsUpgradeStepItem } from "./es-upgrade-step-item.js";
import { upgradeStatusSchema, type UpgradeStatus } from "./upgrade-status.js";

export type EsUpgradeHistory = {
  /** A string that describes the update briefly */
  upgradeName?: string;
  /** UTC Timestamp at which the Upgrade API call was made in "yyyy-MM-ddTHH:mm:ssZ" format. */
  startTimestamp?: Date;
  /**
   * The overall status of the update. The status can take one of the following values: In Progress
   * Succeeded Succeeded with Issues Failed
   */
  upgradeStatus?: UpgradeStatus;
  /**
   * A list of UpgradeStepItem s representing information about each step performed as pard of a
   * specific Upgrade or Upgrade Eligibility Check.
   */
  stepsList?: EsUpgradeStepItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esUpgradeHistorySchema: Schema<EsUpgradeHistory> = s.object<EsUpgradeHistory>(
  {
    upgradeName: s.optional(s.string()),
    startTimestamp: s.optional(s.dateTime()),
    upgradeStatus: s.optional(s.lazy(() => upgradeStatusSchema)),
    stepsList: s.optional(s.array(s.lazy(() => esUpgradeStepItemSchema))),
    _keysMap: {
      upgradeName: "UpgradeName",
      startTimestamp: "StartTimestamp",
      upgradeStatus: "UpgradeStatus",
      stepsList: "StepsList",
    },
  },
  { additionalProperties: s.json() },
);
