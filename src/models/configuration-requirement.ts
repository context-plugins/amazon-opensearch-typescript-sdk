import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The configuration requirements for the package. */
export const ConfigurationRequirement = {
  Required: "REQUIRED",
  Optional: "OPTIONAL",
  None: "NONE",
} as const;
export type ConfigurationRequirement =
  | (typeof ConfigurationRequirement)[keyof typeof ConfigurationRequirement]
  | (string & {});

export const configurationRequirementSchema: EnumSchema<ConfigurationRequirement> =
  s.enumOf<ConfigurationRequirement>(ConfigurationRequirement);
