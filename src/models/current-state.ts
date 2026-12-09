import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the natural language query generation feature, indicating completion, in
 * progress, or failure.
 */
export const CurrentState = {
  NotEnabled: "NOT_ENABLED",
  EnableComplete: "ENABLE_COMPLETE",
  EnableInProgress: "ENABLE_IN_PROGRESS",
  EnableFailed: "ENABLE_FAILED",
  DisableComplete: "DISABLE_COMPLETE",
  DisableInProgress: "DISABLE_IN_PROGRESS",
  DisableFailed: "DISABLE_FAILED",
} as const;
export type CurrentState = (typeof CurrentState)[keyof typeof CurrentState] | (string & {});

export const currentStateSchema: EnumSchema<CurrentState> = s.enumOf<CurrentState>(CurrentState);
