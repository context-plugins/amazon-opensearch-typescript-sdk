import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the insight field. Possible values are text and metric. */
export const TypeInsightField = {
  Text: "text",
  Metric: "metric",
} as const;
export type TypeInsightField = (typeof TypeInsightField)[keyof typeof TypeInsightField] | (string & {});

export const typeInsightFieldSchema: EnumSchema<TypeInsightField> =
  s.enumOf<TypeInsightField>(TypeInsightField);
