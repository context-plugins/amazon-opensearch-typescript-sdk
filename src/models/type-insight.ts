import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the insight. Possible values are EVENT and RECOMMENDATION. */
export const TypeInsight = {
  Event: "EVENT",
  Recommendation: "RECOMMENDATION",
} as const;
export type TypeInsight = (typeof TypeInsight)[keyof typeof TypeInsight] | (string & {});

export const typeInsightSchema: EnumSchema<TypeInsight> = s.enumOf<TypeInsight>(TypeInsight);
