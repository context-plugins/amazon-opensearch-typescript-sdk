import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the traffic shift. */
export const StatusTrafficSplitOptions = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
} as const;
export type StatusTrafficSplitOptions =
  | (typeof StatusTrafficSplitOptions)[keyof typeof StatusTrafficSplitOptions]
  | (string & {});

export const statusTrafficSplitOptionsSchema: EnumSchema<StatusTrafficSplitOptions> =
  s.enumOf<StatusTrafficSplitOptions>(StatusTrafficSplitOptions);
