import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAutomatedSnapshotPauseOptionsSchema,
  type StateAutomatedSnapshotPauseOptions,
} from "./state-automated-snapshot-pause-options.js";

export type AutomatedSnapshotPauseOptions = {
  /** Whether automated snapshot pause is enabled for the domain. */
  enabled: boolean;
  /** The timestamp at which the automated snapshot pause begins. */
  startTime?: Date;
  /** The timestamp at which the automated snapshot pause ends. */
  endTime?: Date;
  /**
   * The current state of the automated snapshot pause. Valid values are Active, Completed,
   * Scheduled, and Disabled.
   */
  state?: StateAutomatedSnapshotPauseOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedSnapshotPauseOptionsSchema: Schema<AutomatedSnapshotPauseOptions> =
  s.object<AutomatedSnapshotPauseOptions>(
    {
      enabled: s.boolean(),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      state: s.optional(s.lazy(() => stateAutomatedSnapshotPauseOptionsSchema)),
      _keysMap: {
        enabled: "Enabled",
        startTime: "StartTime",
        endTime: "EndTime",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
