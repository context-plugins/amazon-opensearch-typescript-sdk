import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { packageConfigurationSchema, type PackageConfiguration } from "./package-configuration.js";
import {
  packageEncryptionOptionsSchema,
  type PackageEncryptionOptions,
} from "./package-encryption-options.js";
import { packageSourceSchema, type PackageSource } from "./package-source.js";
import { packageTypeSchema, type PackageType } from "./package-type.js";
import { packageVendingOptionsSchema, type PackageVendingOptions } from "./package-vending-options.js";

export type Packages202111Request = {
  /** Unique name for the package. */
  packageName: string;
  /** The type of package. */
  packageType: PackageType;
  /** Description of the package. */
  packageDescription?: string;
  packageSource: PackageSource;
  packageConfiguration?: PackageConfiguration;
  /**
   * The version of the Amazon OpenSearch Service engine for which is compatible with the package.
   * This can only be specified for package type ZIP-PLUGIN
   */
  engineVersion?: string;
  packageVendingOptions?: PackageVendingOptions;
  packageEncryptionOptions?: PackageEncryptionOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packages202111RequestSchema: Schema<Packages202111Request> = s.object<Packages202111Request>(
  {
    packageName: s.string(),
    packageType: packageTypeSchema,
    packageDescription: s.optional(s.string()),
    packageSource: packageSourceSchema,
    packageConfiguration: s.optional(s.lazy(() => packageConfigurationSchema)),
    engineVersion: s.optional(s.string()),
    packageVendingOptions: s.optional(s.lazy(() => packageVendingOptionsSchema)),
    packageEncryptionOptions: s.optional(s.lazy(() => packageEncryptionOptionsSchema)),
    _keysMap: {
      packageName: "PackageName",
      packageType: "PackageType",
      packageDescription: "PackageDescription",
      packageSource: "PackageSource",
      packageConfiguration: "PackageConfiguration",
      engineVersion: "EngineVersion",
      packageVendingOptions: "PackageVendingOptions",
      packageEncryptionOptions: "PackageEncryptionOptions",
    },
  },
  { additionalProperties: s.json() },
);
