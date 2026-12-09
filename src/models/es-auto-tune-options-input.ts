import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  desiredStateVariantUpvjhqSchema,
  type DesiredStateVariantUpvjhq,
} from "./desired-state-variant-upvjhq.js";
import {
  esAutoTuneMaintenanceScheduleSchema,
  type EsAutoTuneMaintenanceSchedule,
} from "./es-auto-tune-maintenance-schedule.js";

export type EsAutoTuneOptionsInput = {
  /** Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. */
  desiredState?: DesiredStateVariantUpvjhq;
  /** Specifies list of maitenance schedules. See the Developer Guide for more information. */
  maintenanceSchedules?: EsAutoTuneMaintenanceSchedule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esAutoTuneOptionsInputSchema: Schema<EsAutoTuneOptionsInput> = s.object<EsAutoTuneOptionsInput>(
  {
    desiredState: s.optional(s.lazy(() => desiredStateVariantUpvjhqSchema)),
    maintenanceSchedules: s.optional(s.array(s.lazy(() => esAutoTuneMaintenanceScheduleSchema))),
    _keysMap: {
      desiredState: "DesiredState",
      maintenanceSchedules: "MaintenanceSchedules",
    },
  },
  { additionalProperties: s.json() },
);
