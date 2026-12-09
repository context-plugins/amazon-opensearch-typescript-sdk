import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the entity. Possible values are Account and DomainName. */
export const TypeInsightEntity = {
  Account: "Account",
  DomainName: "DomainName",
} as const;
export type TypeInsightEntity = (typeof TypeInsightEntity)[keyof typeof TypeInsightEntity] | (string & {});

export const typeInsightEntitySchema: EnumSchema<TypeInsightEntity> =
  s.enumOf<TypeInsightEntity>(TypeInsightEntity);
