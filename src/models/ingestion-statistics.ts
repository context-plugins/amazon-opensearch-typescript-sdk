import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3StatisticsSchema, type S3Statistics } from "./s3-statistics.js";

export type IngestionStatistics = {
  s3?: S3Statistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionStatisticsSchema: Schema<IngestionStatistics> = s.object<IngestionStatistics>(
  {
    s3: s.optional(s.lazy(() => s3StatisticsSchema)),
  },
  { additionalProperties: s.json() },
);
