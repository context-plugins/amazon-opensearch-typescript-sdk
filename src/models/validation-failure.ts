import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severitySchema, type Severity } from "./severity.js";

export type ValidationFailure = {
  /** The error code of the failure. */
  code?: string;
  /** A message corresponding to the failure. */
  message?: string;
  /** The severity of the validation failure. */
  severity?: Severity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationFailureSchema: Schema<ValidationFailure> = s.object<ValidationFailure>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
    severity: s.optional(s.lazy(() => severitySchema)),
    _keysMap: {
      code: "Code",
      message: "Message",
      severity: "Severity",
    },
  },
  { additionalProperties: s.json() },
);
