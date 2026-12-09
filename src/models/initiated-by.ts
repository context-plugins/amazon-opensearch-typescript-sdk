import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IAM principal who initiated the configuration change. */
export const InitiatedBy = {
  Customer: "CUSTOMER",
  Service: "SERVICE",
} as const;
export type InitiatedBy = (typeof InitiatedBy)[keyof typeof InitiatedBy] | (string & {});

export const initiatedBySchema: EnumSchema<InitiatedBy> = s.enumOf<InitiatedBy>(InitiatedBy);
