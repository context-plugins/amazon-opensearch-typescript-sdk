import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  elasticsearchInstanceTypeListElasticsearchInstanceTypesResponseSchema,
  type ElasticsearchInstanceTypeListElasticsearchInstanceTypesResponse,
} from "./elasticsearch-instance-type-list-elasticsearch-instance-types-response.js";

export type ListElasticsearchInstanceTypesResponse = {
  /**
   * List of instance types supported by Amazon Elasticsearch service for given ElasticsearchVersion
   */
  elasticsearchInstanceTypes?: ElasticsearchInstanceTypeListElasticsearchInstanceTypesResponse[];
  /**
   * In case if there are more results available NextToken would be present, make further request to
   * the same API with received NextToken to paginate remaining results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listElasticsearchInstanceTypesResponseSchema: Schema<ListElasticsearchInstanceTypesResponse> =
  s.object<ListElasticsearchInstanceTypesResponse>(
    {
      elasticsearchInstanceTypes: s.optional(
        s.array(s.lazy(() => elasticsearchInstanceTypeListElasticsearchInstanceTypesResponseSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        elasticsearchInstanceTypes: "ElasticsearchInstanceTypes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
