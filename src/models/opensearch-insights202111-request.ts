import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightEntitySchema, type InsightEntity } from "./insight-entity.js";
import { insightTimeRangeSchema, type InsightTimeRange } from "./insight-time-range.js";
import { sortOrderSchema, type SortOrder } from "./sort-order.js";

export type OpensearchInsights202111Request = {
  entity: InsightEntity;
  timeRange?: InsightTimeRange;
  /** The sort order for the results. Possible values are ASC (ascending) and DESC (descending). */
  sortOrder?: SortOrder;
  /**
   * An optional parameter that specifies the maximum number of results to return. You can use
   * NextToken to get the next page of results. Valid values are 1 to 500.
   */
  maxResults?: number;
  /**
   * If your initial ListInsights operation returns a NextToken, include the returned NextToken in
   * subsequent ListInsights operations to retrieve the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchInsights202111RequestSchema: Schema<OpensearchInsights202111Request> =
  s.object<OpensearchInsights202111Request>(
    {
      entity: insightEntitySchema,
      timeRange: s.optional(s.lazy(() => insightTimeRangeSchema)),
      sortOrder: s.optional(s.lazy(() => sortOrderSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        entity: "Entity",
        timeRange: "TimeRange",
        sortOrder: "SortOrder",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
