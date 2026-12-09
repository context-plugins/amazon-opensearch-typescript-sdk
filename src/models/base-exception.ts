import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BaseException = {
  /** A description of the error. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const baseExceptionSchema: Schema<BaseException> = s.object<BaseException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
