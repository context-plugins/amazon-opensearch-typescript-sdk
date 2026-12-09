import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidPaginationTokenExceptionError = {
  /** A description of the error. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidPaginationTokenExceptionErrorSchema: Schema<InvalidPaginationTokenExceptionError> =
  s.object<InvalidPaginationTokenExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
