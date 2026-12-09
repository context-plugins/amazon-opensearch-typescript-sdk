import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetIngestionStreamRequest = {
  /** The unique identifier of the collection that the ingestion stream belongs to. */
  collectionId: string;
  /** The unique identifier of the ingestion stream to retrieve. */
  ingestionStreamId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIngestionStreamRequestSchema: Schema<GetIngestionStreamRequest> =
  s.object<GetIngestionStreamRequest>(
    {
      collectionId: s.string(),
      ingestionStreamId: s.string(),
    },
    { additionalProperties: s.json() },
  );
