import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestionStreamSummarySchema, type IngestionStreamSummary } from "./ingestion-stream-summary.js";

export type ListIngestionStreamsResponse = {
  /** Summary information about each ingestion stream. */
  ingestionStreamSummaries?: IngestionStreamSummary[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Make the call again using the returned token to retrieve
   * the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIngestionStreamsResponseSchema: Schema<ListIngestionStreamsResponse> =
  s.object<ListIngestionStreamsResponse>(
    {
      ingestionStreamSummaries: s.optional(s.array(s.lazy(() => ingestionStreamSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
