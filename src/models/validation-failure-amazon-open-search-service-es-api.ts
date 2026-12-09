import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  severityValidationFailureSchema,
  type SeverityValidationFailure,
} from "./severity-validation-failure.js";

export type ValidationFailureAmazonOpenSearchServiceEsApi = {
  /** The error code of the failure. */
  code?: string;
  /** A message corresponding to the failure. */
  message?: string;
  /** The severity of the validation failure. */
  severity?: SeverityValidationFailure;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationFailureAmazonOpenSearchServiceEsApiSchema: Schema<ValidationFailureAmazonOpenSearchServiceEsApi> =
  s.object<ValidationFailureAmazonOpenSearchServiceEsApi>(
    {
      code: s.optional(s.string()),
      message: s.optional(s.string()),
      severity: s.optional(s.lazy(() => severityValidationFailureSchema)),
      _keysMap: {
        code: "Code",
        message: "Message",
        severity: "Severity",
      },
    },
    { additionalProperties: s.json() },
  );
