import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CompatibleVersionsMap = {
  /** The current version that the OpenSearch Service domain is running. */
  sourceVersion?: string;
  /** The possible versions that you can upgrade the domain to. */
  targetVersions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compatibleVersionsMapSchema: Schema<CompatibleVersionsMap> = s.object<CompatibleVersionsMap>(
  {
    sourceVersion: s.optional(s.string()),
    targetVersions: s.optional(s.array(s.string())),
    _keysMap: {
      sourceVersion: "SourceVersion",
      targetVersions: "TargetVersions",
    },
  },
  { additionalProperties: s.json() },
);
