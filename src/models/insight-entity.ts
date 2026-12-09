import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeInsightEntitySchema, type TypeInsightEntity } from "./type-insight-entity.js";

export type InsightEntity = {
  /** The type of the entity. Possible values are Account and DomainName. */
  type: TypeInsightEntity;
  /**
   * The value of the entity. For DomainName, this is the domain name. For Account, this is the
   * Amazon Web Services account ID.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightEntitySchema: Schema<InsightEntity> = s.object<InsightEntity>(
  {
    type: typeInsightEntitySchema,
    value: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
