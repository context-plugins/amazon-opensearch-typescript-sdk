import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Any field from PackageDetails. */
export const Name = {
  PackageId: "PackageID",
  PackageName: "PackageName",
  PackageStatus: "PackageStatus",
  PackageType: "PackageType",
  EngineVersion: "EngineVersion",
  PackageOwner: "PackageOwner",
} as const;
export type Name = (typeof Name)[keyof typeof Name] | (string & {});

export const nameSchema: EnumSchema<Name> = s.enumOf<Name>(Name);
