import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StreamBucketConfig = {
  /** The name or Amazon Resource Name (ARN) of the Amazon S3 bucket to ingest data from. */
  bucket: string;
  /**
   * The AWS account ID that owns the S3 bucket. Optional. If omitted, the control plane derives it
   * from the account segment of sqsArn.
   */
  bucketOwnerAccountId?: string;
  /**
   * Specifies whether to perform a one-time scan of the objects that already exist in the bucket
   * before the stream begins processing Amazon S3 event notifications. If DISABLED, only new
   * objects are ingested.
   */
  initialScan?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamBucketConfigSchema: Schema<StreamBucketConfig> = s.object<StreamBucketConfig>(
  {
    bucket: s.string(),
    bucketOwnerAccountId: s.optional(s.string()),
    initialScan: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
