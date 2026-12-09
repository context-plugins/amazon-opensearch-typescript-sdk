import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The engine mode for the domain. For valid values and requirements, see DomainEngineMode. */
export const EngineModeEsDomainConfig201511Request = {
  General: "GENERAL",
  Optimized: "OPTIMIZED",
} as const;
export type EngineModeEsDomainConfig201511Request =
  | (typeof EngineModeEsDomainConfig201511Request)[keyof typeof EngineModeEsDomainConfig201511Request]
  | (string & {});

export const engineModeEsDomainConfig201511RequestSchema: EnumSchema<EngineModeEsDomainConfig201511Request> =
  s.enumOf<EngineModeEsDomainConfig201511Request>(EngineModeEsDomainConfig201511Request);
