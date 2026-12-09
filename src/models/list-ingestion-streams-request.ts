import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListIngestionStreamsRequest = {
  /** The unique identifier of the collection to list ingestion streams for. */
  collectionId: string;
  /**
   * If your initial ListIngestionStreams operation returns a nextToken, you can include the
   * returned nextToken in subsequent ListIngestionStreams operations, which returns results in the
   * next page.
   */
  nextToken?: string;
  /**
   * The maximum number of results to return. Valid values are 1–100. If you don't specify a value,
   * the default is 100. You can use nextToken to get the next page of results. A response can
   * contain fewer results than maxResults, or no results, and still include a nextToken. To
   * retrieve all results, continue to make the call with the returned nextToken until no nextToken
   * is returned.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIngestionStreamsRequestSchema: Schema<ListIngestionStreamsRequest> =
  s.object<ListIngestionStreamsRequest>(
    {
      collectionId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
