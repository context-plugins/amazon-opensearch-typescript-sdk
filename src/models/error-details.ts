import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorDetails = {
  /** The type of error that occurred. */
  errorType?: string;
  /** A message describing the error. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorDetailsSchema: Schema<ErrorDetails> = s.object<ErrorDetails>(
  {
    errorType: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    _keysMap: {
      errorType: "ErrorType",
      errorMessage: "ErrorMessage",
    },
  },
  { additionalProperties: s.json() },
);
