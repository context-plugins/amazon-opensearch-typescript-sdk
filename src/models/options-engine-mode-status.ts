import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The engine mode configured for the domain. */
export const OptionsEngineModeStatus = {
  General: "GENERAL",
  Optimized: "OPTIMIZED",
} as const;
export type OptionsEngineModeStatus =
  | (typeof OptionsEngineModeStatus)[keyof typeof OptionsEngineModeStatus]
  | (string & {});

export const optionsEngineModeStatusSchema: EnumSchema<OptionsEngineModeStatus> =
  s.enumOf<OptionsEngineModeStatus>(OptionsEngineModeStatus);
