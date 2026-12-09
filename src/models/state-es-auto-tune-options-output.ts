import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the AutoTuneState for the Elasticsearch domain. */
export const StateEsAutoTuneOptionsOutput = {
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
export type StateEsAutoTuneOptionsOutput =
  | (typeof StateEsAutoTuneOptionsOutput)[keyof typeof StateEsAutoTuneOptionsOutput]
  | (string & {});

export const stateEsAutoTuneOptionsOutputSchema: EnumSchema<StateEsAutoTuneOptionsOutput> =
  s.enumOf<StateEsAutoTuneOptionsOutput>(StateEsAutoTuneOptionsOutput);
