import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the insight. Possible values are ACTIVE, RESOLVED, and DISMISSED. */
export const StatusInsight = {
  Active: "ACTIVE",
  Resolved: "RESOLVED",
  Dismissed: "DISMISSED",
} as const;
export type StatusInsight = (typeof StatusInsight)[keyof typeof StatusInsight] | (string & {});

export const statusInsightSchema: EnumSchema<StatusInsight> = s.enumOf<StatusInsight>(StatusInsight);
