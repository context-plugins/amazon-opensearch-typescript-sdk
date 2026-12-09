import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestionJobDetailSchema, type IngestionJobDetail } from "./ingestion-job-detail.js";

export type GetIngestionJobResponse = {
  ingestionJobDetail?: IngestionJobDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIngestionJobResponseSchema: Schema<GetIngestionJobResponse> =
  s.object<GetIngestionJobResponse>(
    {
      ingestionJobDetail: s.optional(s.lazy(() => ingestionJobDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
