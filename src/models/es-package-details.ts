import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esErrorDetailsSchema, type EsErrorDetails } from "./es-error-details.js";
import {
  packageStatusEsPackageDetailsSchema,
  type PackageStatusEsPackageDetails,
} from "./package-status-es-package-details.js";
import {
  packageTypeWithoutZippluginSchema,
  type PackageTypeWithoutZipplugin,
} from "./package-type-without-zipplugin.js";

export type EsPackageDetails = {
  /** Internal ID of the package. */
  packageId?: string;
  /** User specified name of the package. */
  packageName?: string;
  /** Currently supports only TXT-DICTIONARY. */
  packageType?: PackageTypeWithoutZipplugin;
  /** User-specified description of the package. */
  packageDescription?: string;
  /**
   * Current state of the package. Values are COPYING/COPY_FAILED/AVAILABLE/DELETING/DELETE_FAILED
   */
  packageStatus?: PackageStatusEsPackageDetails;
  /** Timestamp which tells creation date of the package. */
  createdAt?: Date;
  lastUpdatedAt?: Date;
  availablePackageVersion?: string;
  errorDetails?: EsErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esPackageDetailsSchema: Schema<EsPackageDetails> = s.object<EsPackageDetails>(
  {
    packageId: s.optional(s.string()),
    packageName: s.optional(s.string()),
    packageType: s.optional(s.lazy(() => packageTypeWithoutZippluginSchema)),
    packageDescription: s.optional(s.string()),
    packageStatus: s.optional(s.lazy(() => packageStatusEsPackageDetailsSchema)),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    availablePackageVersion: s.optional(s.string()),
    errorDetails: s.optional(s.lazy(() => esErrorDetailsSchema)),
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
    },
  },
  { additionalProperties: s.json() },
);
