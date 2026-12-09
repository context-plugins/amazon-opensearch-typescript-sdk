import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservedElasticsearchInstanceSchema,
  type ReservedElasticsearchInstance,
} from "./reserved-elasticsearch-instance.js";

export type DescribeReservedElasticsearchInstancesResponse = {
  /** Provides an identifier to allow retrieval of paginated results. */
  nextToken?: string;
  /** List of reserved Elasticsearch instances. */
  reservedElasticsearchInstances?: ReservedElasticsearchInstance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReservedElasticsearchInstancesResponseSchema: Schema<DescribeReservedElasticsearchInstancesResponse> =
  s.object<DescribeReservedElasticsearchInstancesResponse>(
    {
      nextToken: s.optional(s.string()),
      reservedElasticsearchInstances: s.optional(s.array(s.lazy(() => reservedElasticsearchInstanceSchema))),
      _keysMap: {
        nextToken: "NextToken",
        reservedElasticsearchInstances: "ReservedElasticsearchInstances",
      },
    },
    { additionalProperties: s.json() },
  );
