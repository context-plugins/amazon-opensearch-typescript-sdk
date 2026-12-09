import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainPackageStatusSchema, type DomainPackageStatus } from "./domain-package-status.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import {
  packageAssociationConfigurationSchema,
  type PackageAssociationConfiguration,
} from "./package-association-configuration.js";
import { packageTypeSchema, type PackageType } from "./package-type.js";

export type DomainPackageDetails = {
  /** Internal ID of the package. */
  packageId?: string;
  /** User-specified name of the package. */
  packageName?: string;
  /** The type of package. */
  packageType?: PackageType;
  /** Timestamp of the most recent update to the package association status. */
  lastUpdated?: Date;
  /** Name of the domain that the package is associated with. */
  domainName?: string;
  /** State of the association. */
  domainPackageStatus?: DomainPackageStatus;
  /** The current version of the package. */
  packageVersion?: string;
  /**
   * A list of package IDs that must be associated with the domain before or with the package can be
   * associated.
   */
  prerequisitePackageIdList?: string[];
  /**
   * The relative path of the package on the OpenSearch Service cluster nodes. This is synonym_path
   * when the package is for synonym files.
   */
  referencePath?: string;
  errorDetails?: ErrorDetails;
  associationConfiguration?: PackageAssociationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainPackageDetailsSchema: Schema<DomainPackageDetails> = s.object<DomainPackageDetails>(
  {
    packageId: s.optional(s.string()),
    packageName: s.optional(s.string()),
    packageType: s.optional(s.lazy(() => packageTypeSchema)),
    lastUpdated: s.optional(s.dateTime()),
    domainName: s.optional(s.string()),
    domainPackageStatus: s.optional(s.lazy(() => domainPackageStatusSchema)),
    packageVersion: s.optional(s.string()),
    prerequisitePackageIdList: s.optional(s.array(s.string())),
    referencePath: s.optional(s.string()),
    errorDetails: s.optional(s.lazy(() => errorDetailsSchema)),
    associationConfiguration: s.optional(s.lazy(() => packageAssociationConfigurationSchema)),
    _keysMap: {
      packageId: "PackageID",
      packageName: "PackageName",
      packageType: "PackageType",
      lastUpdated: "LastUpdated",
      domainName: "DomainName",
      domainPackageStatus: "DomainPackageStatus",
      packageVersion: "PackageVersion",
      prerequisitePackageIdList: "PrerequisitePackageIDList",
      referencePath: "ReferencePath",
      errorDetails: "ErrorDetails",
      associationConfiguration: "AssociationConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
