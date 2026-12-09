import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedSnapshotPauseRequestOptions = {
  /** Whether to enable or disable automated snapshot pause for the domain. */
  enabled: boolean;
  /** The timestamp at which the automated snapshot pause should begin. */
  startTime?: Date;
  /**
   * The timestamp at which the automated snapshot pause should end. The maximum allowed duration
   * between StartTime and EndTime is 3 days.
   */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedSnapshotPauseRequestOptionsSchema: Schema<AutomatedSnapshotPauseRequestOptions> =
  s.object<AutomatedSnapshotPauseRequestOptions>(
    {
      enabled: s.boolean(),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      _keysMap: {
        enabled: "Enabled",
        startTime: "StartTime",
        endTime: "EndTime",
      },
    },
    { additionalProperties: s.json() },
  );
