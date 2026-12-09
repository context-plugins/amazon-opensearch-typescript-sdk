import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of Auto-Tune action. */
export const AutoTuneType = {
  ScheduledAction: "SCHEDULED_ACTION",
} as const;
export type AutoTuneType = (typeof AutoTuneType)[keyof typeof AutoTuneType] | (string & {});

export const autoTuneTypeSchema: EnumSchema<AutoTuneType> = s.enumOf<AutoTuneType>(AutoTuneType);
