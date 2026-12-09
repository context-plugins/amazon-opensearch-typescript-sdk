import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIngestionStreamRequest = {
  /** The unique identifier of the collection that the ingestion stream belongs to. */
  collectionId: string;
  /** The unique identifier of the ingestion stream to delete. */
  ingestionStreamId: string;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIngestionStreamRequestSchema: Schema<DeleteIngestionStreamRequest> =
  s.object<DeleteIngestionStreamRequest>(
    {
      collectionId: s.string(),
      ingestionStreamId: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
