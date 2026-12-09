import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of Auto-Tune on the domain. */
export const StateAutoTuneStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  EnableInProgress: "ENABLE_IN_PROGRESS",
  DisableInProgress: "DISABLE_IN_PROGRESS",
  DisabledAndRollbackScheduled: "DISABLED_AND_ROLLBACK_SCHEDULED",
  DisabledAndRollbackInProgress: "DISABLED_AND_ROLLBACK_IN_PROGRESS",
  DisabledAndRollbackComplete: "DISABLED_AND_ROLLBACK_COMPLETE",
  DisabledAndRollbackError: "DISABLED_AND_ROLLBACK_ERROR",
  Error: "ERROR",
} as const;
export type StateAutoTuneStatus =
  | (typeof StateAutoTuneStatus)[keyof typeof StateAutoTuneStatus]
  | (string & {});

export const stateAutoTuneStatusSchema: EnumSchema<StateAutoTuneStatus> =
  s.enumOf<StateAutoTuneStatus>(StateAutoTuneStatus);
