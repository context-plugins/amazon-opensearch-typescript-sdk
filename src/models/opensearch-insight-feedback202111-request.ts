import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightFeedbackEntitySchema, type InsightFeedbackEntity } from "./insight-feedback-entity.js";
import { thumbsSchema, type Thumbs } from "./thumbs.js";

export type OpensearchInsightFeedback202111Request = {
  entity: InsightFeedbackEntity;
  /** The unique identifier of the insight for which to submit feedback. */
  insightId: string;
  /** The thumbs up or thumbs down feedback for the insight. Possible values are Up and Down. */
  thumbs: Thumbs;
  /**
   * Optional text feedback providing additional details about the insight. Maximum length is 1000
   * characters.
   */
  feedbackText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchInsightFeedback202111RequestSchema: Schema<OpensearchInsightFeedback202111Request> =
  s.object<OpensearchInsightFeedback202111Request>(
    {
      entity: insightFeedbackEntitySchema,
      insightId: s.string(),
      thumbs: thumbsSchema,
      feedbackText: s.optional(s.string()),
      _keysMap: {
        entity: "Entity",
        insightId: "InsightId",
        thumbs: "Thumbs",
        feedbackText: "FeedbackText",
      },
    },
    { additionalProperties: s.json() },
  );
