import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurationRequirementSchema,
  type ConfigurationRequirement,
} from "./configuration-requirement.js";
import { licenseRequirementSchema, type LicenseRequirement } from "./license-requirement.js";

export type PackageConfiguration = {
  /** The license requirements for the package. */
  licenseRequirement: LicenseRequirement;
  /** The relative file path for the license associated with the package. */
  licenseFilepath?: string;
  /** The configuration requirements for the package. */
  configurationRequirement: ConfigurationRequirement;
  /**
   * This indicates whether a B/G deployment is required for updating the configuration that the
   * plugin is prerequisite for.
   */
  requiresRestartForConfigurationUpdate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageConfigurationSchema: Schema<PackageConfiguration> = s.object<PackageConfiguration>(
  {
    licenseRequirement: licenseRequirementSchema,
    licenseFilepath: s.optional(s.string()),
    configurationRequirement: configurationRequirementSchema,
    requiresRestartForConfigurationUpdate: s.optional(s.boolean()),
    _keysMap: {
      licenseRequirement: "LicenseRequirement",
      licenseFilepath: "LicenseFilepath",
      configurationRequirement: "ConfigurationRequirement",
      requiresRestartForConfigurationUpdate: "RequiresRestartForConfigurationUpdate",
    },
  },
  { additionalProperties: s.json() },
);
