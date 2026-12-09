import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current state of the package. Values are COPYING/COPY_FAILED/AVAILABLE/DELETING/DELETE_FAILED */
export const PackageStatusEsPackageDetails = {
  Copying: "COPYING",
  CopyFailed: "COPY_FAILED",
  Validating: "VALIDATING",
  ValidationFailed: "VALIDATION_FAILED",
  Available: "AVAILABLE",
  Deleting: "DELETING",
  Deleted: "DELETED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type PackageStatusEsPackageDetails =
  | (typeof PackageStatusEsPackageDetails)[keyof typeof PackageStatusEsPackageDetails]
  | (string & {});

export const packageStatusEsPackageDetailsSchema: EnumSchema<PackageStatusEsPackageDetails> =
  s.enumOf<PackageStatusEsPackageDetails>(PackageStatusEsPackageDetails);
