import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type OpensearchCcOutboundConnectionSearch202111Request = {
  /** List of filter names and values that you can use for requests. */
  filters?: Filter[];
  /**
   * An optional parameter that specifies the maximum number of results to return. You can use
   * nextToken to get the next page of results.
   */
  maxResults?: number;
  /**
   * If your initial DescribeOutboundConnections operation returns a nextToken, you can include the
   * returned nextToken in subsequent DescribeOutboundConnections operations, which returns results
   * in the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchCcOutboundConnectionSearch202111RequestSchema: Schema<OpensearchCcOutboundConnectionSearch202111Request> =
  s.object<OpensearchCcOutboundConnectionSearch202111Request>(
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
