import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The license requirements for the package. */
export const LicenseRequirement = {
  Required: "REQUIRED",
  Optional: "OPTIONAL",
  None: "NONE",
} as const;
export type LicenseRequirement = (typeof LicenseRequirement)[keyof typeof LicenseRequirement] | (string & {});

export const licenseRequirementSchema: EnumSchema<LicenseRequirement> =
  s.enumOf<LicenseRequirement>(LicenseRequirement);
