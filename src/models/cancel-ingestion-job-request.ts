import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelIngestionJobRequest = {
  /** The unique identifier of the collection that the ingestion job belongs to. */
  collectionId: string;
  /** The unique identifier of the ingestion job to cancel. */
  ingestionJobId: string;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelIngestionJobRequestSchema: Schema<CancelIngestionJobRequest> =
  s.object<CancelIngestionJobRequest>(
    {
      collectionId: s.string(),
      ingestionJobId: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
