import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type OpensearchCcInboundConnectionSearch202111Request = {
  /** A list of filters used to match properties for inbound cross-cluster connections. */
  filters?: Filter[];
  /**
   * An optional parameter that specifies the maximum number of results to return. You can use
   * nextToken to get the next page of results.
   */
  maxResults?: number;
  /**
   * If your initial DescribeInboundConnections operation returns a nextToken, you can include the
   * returned nextToken in subsequent DescribeInboundConnections operations, which returns results
   * in the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchCcInboundConnectionSearch202111RequestSchema: Schema<OpensearchCcInboundConnectionSearch202111Request> =
  s.object<OpensearchCcInboundConnectionSearch202111Request>(
    {
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
