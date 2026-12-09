import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightSchema, type Insight } from "./insight.js";

export type ListInsightsResponse = {
  /** The list of insights returned for the specified entity. */
  insights?: Insight[];
  /**
   * When NextToken is returned, there are more results available. The value of NextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInsightsResponseSchema: Schema<ListInsightsResponse> = s.object<ListInsightsResponse>(
  {
    insights: s.optional(s.array(s.lazy(() => insightSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      insights: "Insights",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
