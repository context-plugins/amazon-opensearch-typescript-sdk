import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightEntitySchema, type InsightEntity } from "./insight-entity.js";

export type OpensearchInsightDetails202111Request = {
  entity: InsightEntity;
  /** The unique identifier of the insight to describe. */
  insightId: string;
  /** Specifies whether to show response with HTML content in response or not. */
  showHtmlContent?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchInsightDetails202111RequestSchema: Schema<OpensearchInsightDetails202111Request> =
  s.object<OpensearchInsightDetails202111Request>(
    {
      entity: insightEntitySchema,
      insightId: s.string(),
      showHtmlContent: s.optional(s.boolean()),
      _keysMap: {
        entity: "Entity",
        insightId: "InsightId",
        showHtmlContent: "ShowHtmlContent",
      },
    },
    { additionalProperties: s.json() },
  );
