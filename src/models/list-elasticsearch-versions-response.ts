import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListElasticsearchVersionsResponse = {
  elasticsearchVersions?: string[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listElasticsearchVersionsResponseSchema: Schema<ListElasticsearchVersionsResponse> =
  s.object<ListElasticsearchVersionsResponse>(
    {
      elasticsearchVersions: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        elasticsearchVersions: "ElasticsearchVersions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
