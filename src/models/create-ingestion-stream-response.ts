import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestionStreamDetailSchema, type IngestionStreamDetail } from "./ingestion-stream-detail.js";

export type CreateIngestionStreamResponse = {
  ingestionStreamDetail?: IngestionStreamDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIngestionStreamResponseSchema: Schema<CreateIngestionStreamResponse> =
  s.object<CreateIngestionStreamResponse>(
    {
      ingestionStreamDetail: s.optional(s.lazy(() => ingestionStreamDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
