import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamBucketConfigSchema, type StreamBucketConfig } from "./stream-bucket-config.js";

export type IngestionStreamS3Source = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon SQS queue that receives Amazon S3 event
   * notifications for the source buckets.
   */
  sqsArn: string;
  /** The configuration for each Amazon S3 bucket that the ingestion stream ingests data from. */
  buckets?: StreamBucketConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionStreamS3SourceSchema: Schema<IngestionStreamS3Source> =
  s.object<IngestionStreamS3Source>(
    {
      sqsArn: s.string(),
      buckets: s.optional(s.array(s.lazy(() => streamBucketConfigSchema))),
    },
    { additionalProperties: s.json() },
  );
