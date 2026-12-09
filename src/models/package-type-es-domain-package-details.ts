import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Currently supports only TXT-DICTIONARY. */
export const PackageTypeEsDomainPackageDetails = {
  TxtDictionary: "TXT-DICTIONARY",
} as const;
export type PackageTypeEsDomainPackageDetails =
  | (typeof PackageTypeEsDomainPackageDetails)[keyof typeof PackageTypeEsDomainPackageDetails]
  | (string & {});

export const packageTypeEsDomainPackageDetailsSchema: EnumSchema<PackageTypeEsDomainPackageDetails> =
  s.enumOf<PackageTypeEsDomainPackageDetails>(PackageTypeEsDomainPackageDetails);
