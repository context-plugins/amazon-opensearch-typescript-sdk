import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The engine mode for the domain. For valid values and requirements, see EngineMode. */
export const EngineModeOpensearchDomain202111Request = {
  General: "GENERAL",
  Optimized: "OPTIMIZED",
} as const;
export type EngineModeOpensearchDomain202111Request =
  | (typeof EngineModeOpensearchDomain202111Request)[keyof typeof EngineModeOpensearchDomain202111Request]
  | (string & {});

export const engineModeOpensearchDomain202111RequestSchema: EnumSchema<EngineModeOpensearchDomain202111Request> =
  s.enumOf<EngineModeOpensearchDomain202111Request>(EngineModeOpensearchDomain202111Request);
