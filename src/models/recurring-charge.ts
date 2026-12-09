import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecurringCharge = {
  /** The monetary amount of the recurring charge. */
  recurringChargeAmount?: number;
  /** The frequency of the recurring charge. */
  recurringChargeFrequency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recurringChargeSchema: Schema<RecurringCharge> = s.object<RecurringCharge>(
  {
    recurringChargeAmount: s.optional(s.float64()),
    recurringChargeFrequency: s.optional(s.string()),
    _keysMap: {
      recurringChargeAmount: "RecurringChargeAmount",
      recurringChargeFrequency: "RecurringChargeFrequency",
    },
  },
  { additionalProperties: s.json() },
);
