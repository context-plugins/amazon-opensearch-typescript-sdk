import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esCompatibleVersionsMapSchema, type EsCompatibleVersionsMap } from "./es-compatible-versions-map.js";

export type GetCompatibleElasticsearchVersionsResponse = {
  /**
   * A map of compatible Elasticsearch versions returned as part of the
   * GetCompatibleElasticsearchVersions operation.
   */
  compatibleElasticsearchVersions?: EsCompatibleVersionsMap[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCompatibleElasticsearchVersionsResponseSchema: Schema<GetCompatibleElasticsearchVersionsResponse> =
  s.object<GetCompatibleElasticsearchVersionsResponse>(
    {
      compatibleElasticsearchVersions: s.optional(s.array(s.lazy(() => esCompatibleVersionsMapSchema))),
      _keysMap: {
        compatibleElasticsearchVersions: "CompatibleElasticsearchVersions",
      },
    },
    { additionalProperties: s.json() },
  );
