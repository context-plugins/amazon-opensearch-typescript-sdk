import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The severity of the action. */
export const SeverityScheduledAction = {
  High: "HIGH",
  Medium: "MEDIUM",
  Low: "LOW",
} as const;
export type SeverityScheduledAction =
  | (typeof SeverityScheduledAction)[keyof typeof SeverityScheduledAction]
  | (string & {});

export const severityScheduledActionSchema: EnumSchema<SeverityScheduledAction> =
  s.enumOf<SeverityScheduledAction>(SeverityScheduledAction);
