import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetIngestionJobRequest = {
  /** The unique identifier of the collection that the ingestion job belongs to. */
  collectionId: string;
  /** The unique identifier of the ingestion job to retrieve. */
  ingestionJobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIngestionJobRequestSchema: Schema<GetIngestionJobRequest> = s.object<GetIngestionJobRequest>(
  {
    collectionId: s.string(),
    ingestionJobId: s.string(),
  },
  { additionalProperties: s.json() },
);
