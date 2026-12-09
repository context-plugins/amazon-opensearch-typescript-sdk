import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AossResourceNotFoundException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aossResourceNotFoundExceptionSchema: Schema<AossResourceNotFoundException> =
  s.object<AossResourceNotFoundException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
