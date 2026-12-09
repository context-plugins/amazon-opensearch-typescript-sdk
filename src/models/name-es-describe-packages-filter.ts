import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Any field from PackageDetails. */
export const NameEsDescribePackagesFilter = {
  PackageId: "PackageID",
  PackageName: "PackageName",
  PackageStatus: "PackageStatus",
} as const;
export type NameEsDescribePackagesFilter =
  | (typeof NameEsDescribePackagesFilter)[keyof typeof NameEsDescribePackagesFilter]
  | (string & {});

export const nameEsDescribePackagesFilterSchema: EnumSchema<NameEsDescribePackagesFilter> =
  s.enumOf<NameEsDescribePackagesFilter>(NameEsDescribePackagesFilter);
