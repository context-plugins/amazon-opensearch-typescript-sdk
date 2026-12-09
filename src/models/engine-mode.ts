import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The engine mode for the domain. The engine mode can't be changed after the domain is created. For
 * valid values, see EngineMode.
 */
export const EngineMode = {
  General: "GENERAL",
  Optimized: "OPTIMIZED",
} as const;
export type EngineMode = (typeof EngineMode)[keyof typeof EngineMode] | (string & {});

export const engineModeSchema: EnumSchema<EngineMode> = s.enumOf<EngineMode>(EngineMode);
