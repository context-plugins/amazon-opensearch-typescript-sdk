import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esPackageSourceSchema, type EsPackageSource } from "./es-package-source.js";

export type Packages201511Request = {
  /** Unique identifier for the package. */
  packageName: string;
  /** Type of package. Currently supports only TXT-DICTIONARY. @default "TXT-DICTIONARY" */
  packageType?: "TXT-DICTIONARY";
  /** Description of the package. */
  packageDescription?: string;
  packageSource: EsPackageSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packages201511RequestSchema: Schema<Packages201511Request> = s.object<Packages201511Request>(
  {
    packageName: s.string(),
    packageType: s.defaulted(s.literal("TXT-DICTIONARY"), "TXT-DICTIONARY"),
    packageDescription: s.optional(s.string()),
    packageSource: esPackageSourceSchema,
    _keysMap: {
      packageName: "PackageName",
      packageType: "PackageType",
      packageDescription: "PackageDescription",
      packageSource: "PackageSource",
    },
  },
  { additionalProperties: s.json() },
);
