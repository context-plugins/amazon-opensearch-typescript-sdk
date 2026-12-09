import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the feedback submission. Possible values are SUCCESS and ERROR. */
export const StatusInsightFeedbackResponse = {
  Success: "SUCCESS",
  Error: "ERROR",
} as const;
export type StatusInsightFeedbackResponse =
  | (typeof StatusInsightFeedbackResponse)[keyof typeof StatusInsightFeedbackResponse]
  | (string & {});

export const statusInsightFeedbackResponseSchema: EnumSchema<StatusInsightFeedbackResponse> =
  s.enumOf<StatusInsightFeedbackResponse>(StatusInsightFeedbackResponse);
