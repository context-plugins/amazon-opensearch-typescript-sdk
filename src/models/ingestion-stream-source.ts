import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestionStreamS3SourceSchema, type IngestionStreamS3Source } from "./ingestion-stream-s3-source.js";

export type IngestionStreamSource = {
  s3: IngestionStreamS3Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionStreamSourceSchema: Schema<IngestionStreamSource> = s.object<IngestionStreamSource>(
  {
    s3: ingestionStreamS3SourceSchema,
  },
  { additionalProperties: s.json() },
);
