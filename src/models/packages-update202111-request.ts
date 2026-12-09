import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { packageConfigurationSchema, type PackageConfiguration } from "./package-configuration.js";
import {
  packageEncryptionOptionsSchema,
  type PackageEncryptionOptions,
} from "./package-encryption-options.js";
import { packageSourceSchema, type PackageSource } from "./package-source.js";

export type PackagesUpdate202111Request = {
  /** The unique identifier for the package. */
  packageId: string;
  packageSource: PackageSource;
  /** A new description of the package. */
  packageDescription?: string;
  /**
   * Commit message for the updated file, which is shown as part of
   * GetPackageVersionHistoryResponse.
   */
  commitMessage?: string;
  packageConfiguration?: PackageConfiguration;
  packageEncryptionOptions?: PackageEncryptionOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packagesUpdate202111RequestSchema: Schema<PackagesUpdate202111Request> =
  s.object<PackagesUpdate202111Request>(
    {
      packageId: s.string(),
      packageSource: packageSourceSchema,
      packageDescription: s.optional(s.string()),
      commitMessage: s.optional(s.string()),
      packageConfiguration: s.optional(s.lazy(() => packageConfigurationSchema)),
      packageEncryptionOptions: s.optional(s.lazy(() => packageEncryptionOptionsSchema)),
      _keysMap: {
        packageId: "PackageID",
        packageSource: "PackageSource",
        packageDescription: "PackageDescription",
        commitMessage: "CommitMessage",
        packageConfiguration: "PackageConfiguration",
        packageEncryptionOptions: "PackageEncryptionOptions",
      },
    },
    { additionalProperties: s.json() },
  );
