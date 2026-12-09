import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IngestionJobS3Source = {
  /** The name or Amazon Resource Name (ARN) of the Amazon S3 bucket to ingest data from. */
  bucket?: string;
  /** The Amazon Web Services account ID that owns the Amazon S3 bucket. */
  bucketOwnerAccountId?: string;
  /**
   * A key prefix that limits ingestion to objects in the Amazon S3 bucket whose keys begin with the
   * prefix.
   */
  keyPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionJobS3SourceSchema: Schema<IngestionJobS3Source> = s.object<IngestionJobS3Source>(
  {
    bucket: s.optional(s.string()),
    bucketOwnerAccountId: s.optional(s.string()),
    keyPrefix: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
