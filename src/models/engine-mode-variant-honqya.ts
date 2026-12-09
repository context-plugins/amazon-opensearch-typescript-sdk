import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The engine mode for the domain. For valid values and requirements, see DomainEngineMode. */
export const EngineModeVariantHonqya = {
  General: "GENERAL",
  Optimized: "OPTIMIZED",
} as const;
export type EngineModeVariantHonqya =
  | (typeof EngineModeVariantHonqya)[keyof typeof EngineModeVariantHonqya]
  | (string & {});

export const engineModeVariantHonqyaSchema: EnumSchema<EngineModeVariantHonqya> =
  s.enumOf<EngineModeVariantHonqya>(EngineModeVariantHonqya);
