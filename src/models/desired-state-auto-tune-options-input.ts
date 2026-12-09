import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether Auto-Tune is enabled or disabled. */
export const DesiredStateAutoTuneOptionsInput = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type DesiredStateAutoTuneOptionsInput =
  | (typeof DesiredStateAutoTuneOptionsInput)[keyof typeof DesiredStateAutoTuneOptionsInput]
  | (string & {});

export const desiredStateAutoTuneOptionsInputSchema: EnumSchema<DesiredStateAutoTuneOptionsInput> =
  s.enumOf<DesiredStateAutoTuneOptionsInput>(DesiredStateAutoTuneOptionsInput);
