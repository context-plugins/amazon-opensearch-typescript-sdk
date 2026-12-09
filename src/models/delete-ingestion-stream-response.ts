import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIngestionStreamResponse = {
  /** The unique identifier of the deleted ingestion stream. */
  ingestionStreamId?: string;
  /** The unique identifier of the collection that the ingestion stream belonged to. */
  collectionId?: string;
  /** The name of the deleted ingestion stream. */
  ingestionStreamName?: string;
  /** The current status of the ingestion stream. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIngestionStreamResponseSchema: Schema<DeleteIngestionStreamResponse> =
  s.object<DeleteIngestionStreamResponse>(
    {
      ingestionStreamId: s.optional(s.string()),
      collectionId: s.optional(s.string()),
      ingestionStreamName: s.optional(s.string()),
      status: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
