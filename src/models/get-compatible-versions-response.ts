import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { compatibleVersionsMapSchema, type CompatibleVersionsMap } from "./compatible-versions-map.js";

export type GetCompatibleVersionsResponse = {
  /** A map of OpenSearch or Elasticsearch versions and the versions you can upgrade them to. */
  compatibleVersions?: CompatibleVersionsMap[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCompatibleVersionsResponseSchema: Schema<GetCompatibleVersionsResponse> =
  s.object<GetCompatibleVersionsResponse>(
    {
      compatibleVersions: s.optional(s.array(s.lazy(() => compatibleVersionsMapSchema))),
      _keysMap: {
        compatibleVersions: "CompatibleVersions",
      },
    },
    { additionalProperties: s.json() },
  );
