import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoTuneDetailsSchema, type AutoTuneDetails } from "./auto-tune-details.js";
import { autoTuneTypeSchema, type AutoTuneType } from "./auto-tune-type.js";

export type AutoTune = {
  /** The type of Auto-Tune action. */
  autoTuneType?: AutoTuneType;
  autoTuneDetails?: AutoTuneDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoTuneSchema: Schema<AutoTune> = s.object<AutoTune>(
  {
    autoTuneType: s.optional(s.lazy(() => autoTuneTypeSchema)),
    autoTuneDetails: s.optional(s.lazy(() => autoTuneDetailsSchema)),
    _keysMap: {
      autoTuneType: "AutoTuneType",
      autoTuneDetails: "AutoTuneDetails",
    },
  },
  { additionalProperties: s.json() },
);
