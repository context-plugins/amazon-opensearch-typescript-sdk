import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InsightFeedbackEntity = {
  /** The type of the entity. Possible values are DomainName. @default "DomainName" */
  type?: "DomainName";
  /** The value of the entity, such as a domain name. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightFeedbackEntitySchema: Schema<InsightFeedbackEntity> = s.object<InsightFeedbackEntity>(
  {
    type: s.defaulted(s.literal("DomainName"), "DomainName"),
    value: s.string(),
    _keysMap: {
      type: "Type",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
