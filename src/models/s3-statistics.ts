import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Statistics = {
  /** The number of Amazon S3 objects discovered for ingestion. */
  objectsDiscovered?: number;
  /** The number of Amazon S3 objects successfully ingested. */
  objectsIngested?: number;
  /** The number of Amazon S3 objects that failed to be ingested. */
  objectsFailed?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3StatisticsSchema: Schema<S3Statistics> = s.object<S3Statistics>(
  {
    objectsDiscovered: s.optional(s.int()),
    objectsIngested: s.optional(s.int()),
    objectsFailed: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
