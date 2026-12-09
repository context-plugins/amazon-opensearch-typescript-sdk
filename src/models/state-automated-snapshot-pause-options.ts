import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the automated snapshot pause. Valid values are Active, Completed, Scheduled,
 * and Disabled.
 */
export const StateAutomatedSnapshotPauseOptions = {
  Active: "Active",
  Completed: "Completed",
  Scheduled: "Scheduled",
  Disabled: "Disabled",
} as const;
export type StateAutomatedSnapshotPauseOptions =
  | (typeof StateAutomatedSnapshotPauseOptions)[keyof typeof StateAutomatedSnapshotPauseOptions]
  | (string & {});

export const stateAutomatedSnapshotPauseOptionsSchema: EnumSchema<StateAutomatedSnapshotPauseOptions> =
  s.enumOf<StateAutomatedSnapshotPauseOptions>(StateAutomatedSnapshotPauseOptions);
