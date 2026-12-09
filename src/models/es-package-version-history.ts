import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsPackageVersionHistory = {
  /** Version of the package. */
  packageVersion?: string;
  /** A message associated with the version. */
  commitMessage?: string;
  /** Timestamp which tells creation time of the package version. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esPackageVersionHistorySchema: Schema<EsPackageVersionHistory> =
  s.object<EsPackageVersionHistory>(
    {
      packageVersion: s.optional(s.string()),
      commitMessage: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      _keysMap: {
        packageVersion: "PackageVersion",
        commitMessage: "CommitMessage",
        createdAt: "CreatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
