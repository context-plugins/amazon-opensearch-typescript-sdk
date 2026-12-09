import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether Auto-Tune is enabled or disabled. */
export const DesiredStateAutoTuneOptions = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type DesiredStateAutoTuneOptions =
  | (typeof DesiredStateAutoTuneOptions)[keyof typeof DesiredStateAutoTuneOptions]
  | (string & {});

export const desiredStateAutoTuneOptionsSchema: EnumSchema<DesiredStateAutoTuneOptions> =
  s.enumOf<DesiredStateAutoTuneOptions>(DesiredStateAutoTuneOptions);
