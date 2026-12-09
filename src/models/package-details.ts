import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import { packageConfigurationSchema, type PackageConfiguration } from "./package-configuration.js";
import {
  packageEncryptionOptionsSchema,
  type PackageEncryptionOptions,
} from "./package-encryption-options.js";
import { packageStatusSchema, type PackageStatus } from "./package-status.js";
import { packageTypeSchema, type PackageType } from "./package-type.js";
import { packageVendingOptionsSchema, type PackageVendingOptions } from "./package-vending-options.js";
import { pluginPropertiesSchema, type PluginProperties } from "./plugin-properties.js";

export type PackageDetails = {
  /** The unique identifier of the package. */
  packageId?: string;
  /** The user-specified name of the package. */
  packageName?: string;
  /** The type of package. */
  packageType?: PackageType;
  /** User-specified description of the package. */
  packageDescription?: string;
  /**
   * The current status of the package. The available options are AVAILABLE, COPYING, COPY_FAILED,
   * VALIDATNG, VALIDATION_FAILED, DELETING, and DELETE_FAILED.
   */
  packageStatus?: PackageStatus;
  /** The timestamp when the package was created. */
  createdAt?: Date;
  /** Date and time when the package was last updated. */
  lastUpdatedAt?: Date;
  /** The package version. */
  availablePackageVersion?: string;
  errorDetails?: ErrorDetails;
  /**
   * Version of OpenSearch or Elasticsearch, in the format Elasticsearch_X.Y or OpenSearch_X.Y.
   * Defaults to the latest version of OpenSearch.
   */
  engineVersion?: string;
  availablePluginProperties?: PluginProperties;
  availablePackageConfiguration?: PackageConfiguration;
  /**
   * A list of users who are allowed to view and associate the package. This field is only visible
   * to the owner of a package.
   */
  allowListedUserList?: string[];
  /**
   * The owner of the package who is allowed to create and update a package and add users to the
   * package scope.
   */
  packageOwner?: string;
  packageVendingOptions?: PackageVendingOptions;
  packageEncryptionOptions?: PackageEncryptionOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageDetailsSchema: Schema<PackageDetails> = s.object<PackageDetails>(
  {
    packageId: s.optional(s.string()),
    packageName: s.optional(s.string()),
    packageType: s.optional(s.lazy(() => packageTypeSchema)),
    packageDescription: s.optional(s.string()),
    packageStatus: s.optional(s.lazy(() => packageStatusSchema)),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    availablePackageVersion: s.optional(s.string()),
    errorDetails: s.optional(s.lazy(() => errorDetailsSchema)),
    engineVersion: s.optional(s.string()),
    availablePluginProperties: s.optional(s.lazy(() => pluginPropertiesSchema)),
    availablePackageConfiguration: s.optional(s.lazy(() => packageConfigurationSchema)),
    allowListedUserList: s.optional(s.array(s.string())),
    packageOwner: s.optional(s.string()),
    packageVendingOptions: s.optional(s.lazy(() => packageVendingOptionsSchema)),
    packageEncryptionOptions: s.optional(s.lazy(() => packageEncryptionOptionsSchema)),
    _keysMap: {
      packageId: "PackageID",
      packageName: "PackageName",
      packageType: "PackageType",
      packageDescription: "PackageDescription",
      packageStatus: "PackageStatus",
      createdAt: "CreatedAt",
      lastUpdatedAt: "LastUpdatedAt",
      availablePackageVersion: "AvailablePackageVersion",
      errorDetails: "ErrorDetails",
      engineVersion: "EngineVersion",
      availablePluginProperties: "AvailablePluginProperties",
      availablePackageConfiguration: "AvailablePackageConfiguration",
      allowListedUserList: "AllowListedUserList",
      packageOwner: "PackageOwner",
      packageVendingOptions: "PackageVendingOptions",
      packageEncryptionOptions: "PackageEncryptionOptions",
    },
  },
  { additionalProperties: s.json() },
);
