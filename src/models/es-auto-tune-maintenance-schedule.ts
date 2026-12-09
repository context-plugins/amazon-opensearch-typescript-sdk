import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esDurationSchema, type EsDuration } from "./es-duration.js";

export type EsAutoTuneMaintenanceSchedule = {
  /** Specifies timestamp at which Auto-Tune maintenance schedule start. */
  startAt?: Date;
  duration?: EsDuration;
  /**
   * Specifies cron expression for a recurring maintenance schedule. See the Developer Guide for
   * more information.
   */
  cronExpressionForRecurrence?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esAutoTuneMaintenanceScheduleSchema: Schema<EsAutoTuneMaintenanceSchedule> =
  s.object<EsAutoTuneMaintenanceSchedule>(
    {
      startAt: s.optional(s.dateTime()),
      duration: s.optional(s.lazy(() => esDurationSchema)),
      cronExpressionForRecurrence: s.optional(s.string()),
      _keysMap: {
        startAt: "StartAt",
        duration: "Duration",
        cronExpressionForRecurrence: "CronExpressionForRecurrence",
      },
    },
    { additionalProperties: s.json() },
  );
