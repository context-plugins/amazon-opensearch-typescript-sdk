import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the package. The available options are AVAILABLE, COPYING, COPY_FAILED,
 * VALIDATNG, VALIDATION_FAILED, DELETING, and DELETE_FAILED.
 */
export const PackageStatus = {
  Copying: "COPYING",
  CopyFailed: "COPY_FAILED",
  Validating: "VALIDATING",
  ValidationFailed: "VALIDATION_FAILED",
  Available: "AVAILABLE",
  Deleting: "DELETING",
  Deleted: "DELETED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type PackageStatus = (typeof PackageStatus)[keyof typeof PackageStatus] | (string & {});

export const packageStatusSchema: EnumSchema<PackageStatus> = s.enumOf<PackageStatus>(PackageStatus);
