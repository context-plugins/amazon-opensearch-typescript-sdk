import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IngestionJobSummary = {
  /** The unique identifier of the ingestion job. */
  ingestionJobId?: string;
  /** The Amazon Resource Name (ARN) of the ingestion job. */
  arn?: string;
  /** The name of the ingestion job. */
  ingestionJobName?: string;
  /** The name of the index that documents are ingested into. */
  indexName?: string;
  /** The current lifecycle status of the ingestion job. */
  status?: string;
  /** The date and time when the ingestion job was created. */
  createdAt?: string;
  /** The date and time when the ingestion job was last updated. */
  updatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionJobSummarySchema: Schema<IngestionJobSummary> = s.object<IngestionJobSummary>(
  {
    ingestionJobId: s.optional(s.string()),
    arn: s.optional(s.string()),
    ingestionJobName: s.optional(s.string()),
    indexName: s.optional(s.string()),
    status: s.optional(s.string()),
    createdAt: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
