import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelIngestionJobResponse = {
  /** The unique identifier of the cancelled ingestion job. */
  ingestionJobId?: string;
  /** The unique identifier of the collection that the ingestion job belongs to. */
  collectionId?: string;
  /** The name of the cancelled ingestion job. */
  ingestionJobName?: string;
  /** The current status of the ingestion job. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelIngestionJobResponseSchema: Schema<CancelIngestionJobResponse> =
  s.object<CancelIngestionJobResponse>(
    {
      ingestionJobId: s.optional(s.string()),
      collectionId: s.optional(s.string()),
      ingestionJobName: s.optional(s.string()),
      status: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
