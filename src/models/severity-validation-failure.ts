import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The severity of the validation failure. */
export const SeverityValidationFailure = {
  Critical: "Critical",
  Warning: "Warning",
} as const;
export type SeverityValidationFailure =
  | (typeof SeverityValidationFailure)[keyof typeof SeverityValidationFailure]
  | (string & {});

export const severityValidationFailureSchema: EnumSchema<SeverityValidationFailure> =
  s.enumOf<SeverityValidationFailure>(SeverityValidationFailure);
