import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsCompatibleVersionsMap = {
  /** The current version of Elasticsearch on which a domain is. */
  sourceVersion?: string;
  targetVersions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esCompatibleVersionsMapSchema: Schema<EsCompatibleVersionsMap> =
  s.object<EsCompatibleVersionsMap>(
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
