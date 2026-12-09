import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  upgradeStatusUpgradeHistorySchema,
  type UpgradeStatusUpgradeHistory,
} from "./upgrade-status-upgrade-history.js";
import { upgradeStepItemSchema, type UpgradeStepItem } from "./upgrade-step-item.js";

export type UpgradeHistory = {
  /** A string that describes the upgrade. */
  upgradeName?: string;
  /** UTC timestamp at which the upgrade API call was made, in the format yyyy-MM-ddTHH:mm:ssZ. */
  startTimestamp?: Date;
  /**
   * The current status of the upgrade. The status can take one of the following values: In Progress
   * Succeeded Succeeded with Issues Failed
   */
  upgradeStatus?: UpgradeStatusUpgradeHistory;
  /** A list of each step performed as part of a specific upgrade or upgrade eligibility check. */
  stepsList?: UpgradeStepItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const upgradeHistorySchema: Schema<UpgradeHistory> = s.object<UpgradeHistory>(
  {
    upgradeName: s.optional(s.string()),
    startTimestamp: s.optional(s.dateTime()),
    upgradeStatus: s.optional(s.lazy(() => upgradeStatusUpgradeHistorySchema)),
    stepsList: s.optional(s.array(s.lazy(() => upgradeStepItemSchema))),
    _keysMap: {
      upgradeName: "UpgradeName",
      startTimestamp: "StartTimestamp",
      upgradeStatus: "UpgradeStatus",
      stepsList: "StepsList",
    },
  },
  { additionalProperties: s.json() },
);
