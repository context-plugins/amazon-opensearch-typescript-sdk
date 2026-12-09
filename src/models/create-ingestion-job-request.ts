import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aossTagSchema, type AossTag } from "./aoss-tag.js";
import { ingestionJobSourceSchema, type IngestionJobSource } from "./ingestion-job-source.js";

export type CreateIngestionJobRequest = {
  /** The unique identifier of the collection to ingest data into. */
  collectionId: string;
  /** The name of the ingestion job. The name must be unique within the collection. */
  ingestionJobName: string;
  /** The name of the index to ingest documents into. */
  indexName: string;
  /** The name of the index where documents that fail to be ingested are recorded. */
  failureIndexName?: string;
  source: IngestionJobSource;
  /** An arbitrary set of tags (key–value pairs) to associate with the ingestion job. */
  tags?: AossTag[];
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIngestionJobRequestSchema: Schema<CreateIngestionJobRequest> =
  s.object<CreateIngestionJobRequest>(
    {
      collectionId: s.string(),
      ingestionJobName: s.string(),
      indexName: s.string(),
      failureIndexName: s.optional(s.string()),
      source: ingestionJobSourceSchema,
      tags: s.optional(s.array(s.lazy(() => aossTagSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
