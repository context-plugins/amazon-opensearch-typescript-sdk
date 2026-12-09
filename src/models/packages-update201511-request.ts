import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esPackageSourceSchema, type EsPackageSource } from "./es-package-source.js";

export type PackagesUpdate201511Request = {
  /** Unique identifier for the package. */
  packageId: string;
  packageSource: EsPackageSource;
  /** New description of the package. */
  packageDescription?: string;
  /**
   * An info message for the new version which will be shown as part of
   * GetPackageVersionHistoryResponse.
   */
  commitMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packagesUpdate201511RequestSchema: Schema<PackagesUpdate201511Request> =
  s.object<PackagesUpdate201511Request>(
    {
      packageId: s.string(),
      packageSource: esPackageSourceSchema,
      packageDescription: s.optional(s.string()),
      commitMessage: s.optional(s.string()),
      _keysMap: {
        packageId: "PackageID",
        packageSource: "PackageSource",
        packageDescription: "PackageDescription",
        commitMessage: "CommitMessage",
      },
    },
    { additionalProperties: s.json() },
  );
