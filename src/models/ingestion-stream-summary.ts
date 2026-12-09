import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IngestionStreamSummary = {
  /** The unique identifier of the ingestion stream. */
  ingestionStreamId?: string;
  /** The Amazon Resource Name (ARN) of the ingestion stream. */
  arn?: string;
  /** The name of the ingestion stream. */
  ingestionStreamName?: string;
  /** The name of the index that documents are ingested into. */
  indexName?: string;
  /** The current lifecycle status of the ingestion stream. */
  status?: string;
  /** The date and time when the ingestion stream was created. */
  createdAt?: string;
  /** The date and time when the ingestion stream was last updated. */
  updatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionStreamSummarySchema: Schema<IngestionStreamSummary> = s.object<IngestionStreamSummary>(
  {
    ingestionStreamId: s.optional(s.string()),
    arn: s.optional(s.string()),
    ingestionStreamName: s.optional(s.string()),
    indexName: s.optional(s.string()),
    status: s.optional(s.string()),
    createdAt: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
