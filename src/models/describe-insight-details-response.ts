import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightFieldSchema, type InsightField } from "./insight-field.js";

export type DescribeInsightDetailsResponse = {
  /** The list of fields that contain detailed information about the insight. */
  fields: InsightField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInsightDetailsResponseSchema: Schema<DescribeInsightDetailsResponse> =
  s.object<DescribeInsightDetailsResponse>(
    {
      fields: s.array(s.lazy(() => insightFieldSchema)),
      _keysMap: {
        fields: "Fields",
      },
    },
    { additionalProperties: s.json() },
  );
