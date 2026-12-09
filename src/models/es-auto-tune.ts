import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoTuneDetailsSchema, type AutoTuneDetails } from "./auto-tune-details.js";
import { autoTuneTypeEsAutoTuneSchema, type AutoTuneTypeEsAutoTune } from "./auto-tune-type-es-auto-tune.js";

export type EsAutoTune = {
  /** Specifies Auto-Tune type. Valid value is SCHEDULED_ACTION. */
  autoTuneType?: AutoTuneTypeEsAutoTune;
  autoTuneDetails?: AutoTuneDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esAutoTuneSchema: Schema<EsAutoTune> = s.object<EsAutoTune>(
  {
    autoTuneType: s.optional(s.lazy(() => autoTuneTypeEsAutoTuneSchema)),
    autoTuneDetails: s.optional(s.lazy(() => autoTuneDetailsSchema)),
    _keysMap: {
      autoTuneType: "AutoTuneType",
      autoTuneDetails: "AutoTuneDetails",
    },
  },
  { additionalProperties: s.json() },
);
