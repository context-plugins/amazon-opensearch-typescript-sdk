import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduledAutoTuneDetailsSchema,
  type ScheduledAutoTuneDetails,
} from "./scheduled-auto-tune-details.js";

export type AutoTuneDetails = {
  scheduledAutoTuneDetails?: ScheduledAutoTuneDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoTuneDetailsSchema: Schema<AutoTuneDetails> = s.object<AutoTuneDetails>(
  {
    scheduledAutoTuneDetails: s.optional(s.lazy(() => scheduledAutoTuneDetailsSchema)),
    _keysMap: {
      scheduledAutoTuneDetails: "ScheduledAutoTuneDetails",
    },
  },
  { additionalProperties: s.json() },
);
