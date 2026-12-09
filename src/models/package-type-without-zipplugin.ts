import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Currently supports only TXT-DICTIONARY. */
export const PackageTypeWithoutZipplugin = {
  TxtDictionary: "TXT-DICTIONARY",
} as const;
export type PackageTypeWithoutZipplugin =
  | (typeof PackageTypeWithoutZipplugin)[keyof typeof PackageTypeWithoutZipplugin]
  | (string & {});

export const packageTypeWithoutZippluginSchema: EnumSchema<PackageTypeWithoutZipplugin> =
  s.enumOf<PackageTypeWithoutZipplugin>(PackageTypeWithoutZipplugin);
