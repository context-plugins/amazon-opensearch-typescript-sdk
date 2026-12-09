import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IngestionAlert = {
  /** The code that identifies the alert. */
  code?: string;
  /** A description of the alert. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionAlertSchema: Schema<IngestionAlert> = s.object<IngestionAlert>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
