import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListCollectionGroupsRequest = {
  /**
   * If your initial ListCollectionGroups operation returns a nextToken, you can include the
   * returned nextToken in subsequent ListCollectionGroups operations, which returns results in the
   * next page.
   */
  nextToken?: string;
  /**
   * The maximum number of results to return. Default is 20. You can use nextToken to get the next
   * page of results.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCollectionGroupsRequestSchema: Schema<ListCollectionGroupsRequest> =
  s.object<ListCollectionGroupsRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
