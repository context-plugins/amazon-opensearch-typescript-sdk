import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies Auto-Tune type. Valid value is SCHEDULED_ACTION. */
export const AutoTuneTypeEsAutoTune = {
  ScheduledAction: "SCHEDULED_ACTION",
} as const;
export type AutoTuneTypeEsAutoTune =
  | (typeof AutoTuneTypeEsAutoTune)[keyof typeof AutoTuneTypeEsAutoTune]
  | (string & {});

export const autoTuneTypeEsAutoTuneSchema: EnumSchema<AutoTuneTypeEsAutoTune> =
  s.enumOf<AutoTuneTypeEsAutoTune>(AutoTuneTypeEsAutoTune);
