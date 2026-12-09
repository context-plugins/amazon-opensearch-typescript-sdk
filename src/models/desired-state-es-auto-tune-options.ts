import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. */
export const DesiredStateEsAutoTuneOptions = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type DesiredStateEsAutoTuneOptions =
  | (typeof DesiredStateEsAutoTuneOptions)[keyof typeof DesiredStateEsAutoTuneOptions]
  | (string & {});

export const desiredStateEsAutoTuneOptionsSchema: EnumSchema<DesiredStateEsAutoTuneOptions> =
  s.enumOf<DesiredStateEsAutoTuneOptions>(DesiredStateEsAutoTuneOptions);
