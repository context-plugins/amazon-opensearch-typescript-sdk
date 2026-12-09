import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of package. */
export const PackageType = {
  TxtDictionary: "TXT-DICTIONARY",
  ZipPlugin: "ZIP-PLUGIN",
  PackageLicense: "PACKAGE-LICENSE",
  PackageConfig: "PACKAGE-CONFIG",
} as const;
export type PackageType = (typeof PackageType)[keyof typeof PackageType] | (string & {});

export const packageTypeSchema: EnumSchema<PackageType> = s.enumOf<PackageType>(PackageType);
