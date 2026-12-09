import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AossConflictException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aossConflictExceptionSchema: Schema<AossConflictException> = s.object<AossConflictException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
