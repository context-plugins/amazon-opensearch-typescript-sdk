import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OcuLimitExceededException = {
  /** Description of the error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ocuLimitExceededExceptionSchema: Schema<OcuLimitExceededException> =
  s.object<OcuLimitExceededException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
