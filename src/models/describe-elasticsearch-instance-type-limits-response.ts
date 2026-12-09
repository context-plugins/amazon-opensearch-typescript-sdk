import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esLimitsSchema, type EsLimits } from "./es-limits.js";

export type DescribeElasticsearchInstanceTypeLimitsResponse = {
  limitsByRole?: Record<string, EsLimits>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeElasticsearchInstanceTypeLimitsResponseSchema: Schema<DescribeElasticsearchInstanceTypeLimitsResponse> =
  s.object<DescribeElasticsearchInstanceTypeLimitsResponse>(
    {
      limitsByRole: s.optional(
        s.record(
          s.string(),
          s.lazy(() => esLimitsSchema),
        ),
      ),
      _keysMap: {
        limitsByRole: "LimitsByRole",
      },
    },
    { additionalProperties: s.json() },
  );
