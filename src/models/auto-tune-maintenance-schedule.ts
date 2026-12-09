import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { durationSchema, type Duration } from "./duration.js";

export type AutoTuneMaintenanceSchedule = {
  /** The Epoch timestamp at which the Auto-Tune maintenance schedule starts. */
  startAt?: Date;
  duration?: Duration;
  /**
   * A cron expression for a recurring maintenance schedule during which Auto-Tune can deploy
   * changes.
   */
  cronExpressionForRecurrence?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoTuneMaintenanceScheduleSchema: Schema<AutoTuneMaintenanceSchedule> =
  s.object<AutoTuneMaintenanceSchedule>(
    {
      startAt: s.optional(s.dateTime()),
      duration: s.optional(s.lazy(() => durationSchema)),
      cronExpressionForRecurrence: s.optional(s.string()),
      _keysMap: {
        startAt: "StartAt",
        duration: "Duration",
        cronExpressionForRecurrence: "CronExpressionForRecurrence",
      },
    },
    { additionalProperties: s.json() },
  );
