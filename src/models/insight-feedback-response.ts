import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusInsightFeedbackResponseSchema,
  type StatusInsightFeedbackResponse,
} from "./status-insight-feedback-response.js";

export type InsightFeedbackResponse = {
  /** The status of the feedback submission. Possible values are SUCCESS and ERROR. */
  status?: StatusInsightFeedbackResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightFeedbackResponseSchema: Schema<InsightFeedbackResponse> =
  s.object<InsightFeedbackResponse>(
    {
      status: s.optional(s.lazy(() => statusInsightFeedbackResponseSchema)),
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
