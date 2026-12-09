import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeInsightFieldSchema, type TypeInsightField } from "./type-insight-field.js";

export type InsightField = {
  /** The name of the insight field. */
  name: string;
  /** The type of the insight field. Possible values are text and metric. */
  type: TypeInsightField;
  /** The value of the insight field. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightFieldSchema: Schema<InsightField> = s.object<InsightField>(
  {
    name: s.string(),
    type: typeInsightFieldSchema,
    value: s.string(),
    _keysMap: {
      name: "Name",
      type: "Type",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
