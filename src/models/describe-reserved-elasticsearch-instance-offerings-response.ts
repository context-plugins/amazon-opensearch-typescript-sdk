import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservedElasticsearchInstanceOfferingSchema,
  type ReservedElasticsearchInstanceOffering,
} from "./reserved-elasticsearch-instance-offering.js";

export type DescribeReservedElasticsearchInstanceOfferingsResponse = {
  /** Provides an identifier to allow retrieval of paginated results. */
  nextToken?: string;
  /** List of reserved Elasticsearch instance offerings */
  reservedElasticsearchInstanceOfferings?: ReservedElasticsearchInstanceOffering[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReservedElasticsearchInstanceOfferingsResponseSchema: Schema<DescribeReservedElasticsearchInstanceOfferingsResponse> =
  s.object<DescribeReservedElasticsearchInstanceOfferingsResponse>(
    {
      nextToken: s.optional(s.string()),
      reservedElasticsearchInstanceOfferings: s.optional(
        s.array(s.lazy(() => reservedElasticsearchInstanceOfferingSchema)),
      ),
      _keysMap: {
        nextToken: "NextToken",
        reservedElasticsearchInstanceOfferings: "ReservedElasticsearchInstanceOfferings",
      },
    },
    { additionalProperties: s.json() },
  );
