import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestionJobS3SourceSchema, type IngestionJobS3Source } from "./ingestion-job-s3-source.js";

export type IngestionJobSource = {
  s3: IngestionJobS3Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionJobSourceSchema: Schema<IngestionJobSource> = s.object<IngestionJobSource>(
  {
    s3: ingestionJobS3SourceSchema,
  },
  { additionalProperties: s.json() },
);
