import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestionJobSummarySchema, type IngestionJobSummary } from "./ingestion-job-summary.js";

export type ListIngestionJobsResponse = {
  /** Summary information about each ingestion job. */
  ingestionJobSummaries?: IngestionJobSummary[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Make the call again using the returned token to retrieve
   * the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIngestionJobsResponseSchema: Schema<ListIngestionJobsResponse> =
  s.object<ListIngestionJobsResponse>(
    {
      ingestionJobSummaries: s.optional(s.array(s.lazy(() => ingestionJobSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
