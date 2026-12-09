import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aossTagSchema, type AossTag } from "./aoss-tag.js";
import { ingestionStreamSourceSchema, type IngestionStreamSource } from "./ingestion-stream-source.js";

export type CreateIngestionStreamRequest = {
  /** The unique identifier of the collection to ingest data into. */
  collectionId: string;
  /** The name of the ingestion stream. The name must be unique within the collection. */
  ingestionStreamName: string;
  /** The name of the index to ingest documents into. */
  indexName: string;
  /** The name of the index where documents that fail to be ingested are recorded. */
  failureIndexName?: string;
  source: IngestionStreamSource;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that OpenSearch Serverless assumes to read data
   * from the source. The role must be in the same account as the collection.
   */
  roleArn: string;
  /** An arbitrary set of tags (key–value pairs) to associate with the ingestion stream. */
  tags?: AossTag[];
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIngestionStreamRequestSchema: Schema<CreateIngestionStreamRequest> =
  s.object<CreateIngestionStreamRequest>(
    {
      collectionId: s.string(),
      ingestionStreamName: s.string(),
      indexName: s.string(),
      failureIndexName: s.optional(s.string()),
      source: ingestionStreamSourceSchema,
      roleArn: s.string(),
      tags: s.optional(s.array(s.lazy(() => aossTagSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
