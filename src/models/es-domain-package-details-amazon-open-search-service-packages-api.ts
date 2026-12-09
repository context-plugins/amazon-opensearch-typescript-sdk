import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  domainPackageStatusEsDomainPackageDetailsSchema,
  type DomainPackageStatusEsDomainPackageDetails,
} from "./domain-package-status-es-domain-package-details.js";
import { esErrorDetailsSchema, type EsErrorDetails } from "./es-error-details.js";
import {
  packageTypeWithoutZippluginSchema,
  type PackageTypeWithoutZipplugin,
} from "./package-type-without-zipplugin.js";

export type EsDomainPackageDetailsAmazonOpenSearchServicePackagesApi = {
  /** Internal ID of the package. */
  packageId?: string;
  /** User specified name of the package. */
  packageName?: string;
  /** Currently supports only TXT-DICTIONARY. */
  packageType?: PackageTypeWithoutZipplugin;
  /** Timestamp of the most-recent update to the association status. */
  lastUpdated?: Date;
  /** Name of the domain you've associated a package with. */
  domainName?: string;
  /**
   * State of the association. Values are
   * ASSOCIATING/ASSOCIATION_FAILED/ACTIVE/DISSOCIATING/DISSOCIATION_FAILED.
   */
  domainPackageStatus?: DomainPackageStatusEsDomainPackageDetails;
  packageVersion?: string;
  /**
   * The relative path on Amazon ES nodes, which can be used as synonym_path when the package is
   * synonym file.
   */
  referencePath?: string;
  errorDetails?: EsErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esDomainPackageDetailsAmazonOpenSearchServicePackagesApiSchema: Schema<EsDomainPackageDetailsAmazonOpenSearchServicePackagesApi> =
  s.object<EsDomainPackageDetailsAmazonOpenSearchServicePackagesApi>(
    {
      packageId: s.optional(s.string()),
      packageName: s.optional(s.string()),
      packageType: s.optional(s.lazy(() => packageTypeWithoutZippluginSchema)),
      lastUpdated: s.optional(s.dateTime()),
      domainName: s.optional(s.string()),
      domainPackageStatus: s.optional(s.lazy(() => domainPackageStatusEsDomainPackageDetailsSchema)),
      packageVersion: s.optional(s.string()),
      referencePath: s.optional(s.string()),
      errorDetails: s.optional(s.lazy(() => esErrorDetailsSchema)),
      _keysMap: {
        packageId: "PackageID",
        packageName: "PackageName",
        packageType: "PackageType",
        lastUpdated: "LastUpdated",
        domainName: "DomainName",
        domainPackageStatus: "DomainPackageStatus",
        packageVersion: "PackageVersion",
        referencePath: "ReferencePath",
        errorDetails: "ErrorDetails",
      },
    },
    { additionalProperties: s.json() },
  );
