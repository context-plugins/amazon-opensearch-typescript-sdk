import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IngestionFailureReason = {
  /** The code that identifies the reason for the failure. */
  code?: string;
  /** A description of the reason for the failure. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionFailureReasonSchema: Schema<IngestionFailureReason> = s.object<IngestionFailureReason>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
