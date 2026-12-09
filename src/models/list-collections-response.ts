import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { collectionSummarySchema, type CollectionSummary } from "./collection-summary.js";

export type ListCollectionsResponse = {
  /** Details about each collection. */
  collectionSummaries?: CollectionSummary[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Make the call again using the returned token to retrieve
   * the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCollectionsResponseSchema: Schema<ListCollectionsResponse> =
  s.object<ListCollectionsResponse>(
    {
      collectionSummaries: s.optional(s.array(s.lazy(() => collectionSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
