import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsErrorDetails = {
  errorType?: string;
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esErrorDetailsSchema: Schema<EsErrorDetails> = s.object<EsErrorDetails>(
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
