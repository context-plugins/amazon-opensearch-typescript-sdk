import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { packageConfigurationSchema, type PackageConfiguration } from "./package-configuration.js";
import { pluginPropertiesSchema, type PluginProperties } from "./plugin-properties.js";

export type PackageVersionHistory = {
  /** The package version. */
  packageVersion?: string;
  /** A message associated with the package version when it was uploaded. */
  commitMessage?: string;
  /** The date and time when the package was created. */
  createdAt?: Date;
  pluginProperties?: PluginProperties;
  packageConfiguration?: PackageConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageVersionHistorySchema: Schema<PackageVersionHistory> = s.object<PackageVersionHistory>(
  {
    packageVersion: s.optional(s.string()),
    commitMessage: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    pluginProperties: s.optional(s.lazy(() => pluginPropertiesSchema)),
    packageConfiguration: s.optional(s.lazy(() => packageConfigurationSchema)),
    _keysMap: {
      packageVersion: "PackageVersion",
      commitMessage: "CommitMessage",
      createdAt: "CreatedAt",
      pluginProperties: "PluginProperties",
      packageConfiguration: "PackageConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
