import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoTuneMaintenanceScheduleSchema,
  type AutoTuneMaintenanceSchedule,
} from "./auto-tune-maintenance-schedule.js";
import {
  desiredStateAutoTuneOptionsInputSchema,
  type DesiredStateAutoTuneOptionsInput,
} from "./desired-state-auto-tune-options-input.js";

export type AutoTuneOptionsInput = {
  /** Whether Auto-Tune is enabled or disabled. */
  desiredState?: DesiredStateAutoTuneOptionsInput;
  /**
   * A list of maintenance schedules during which Auto-Tune can deploy changes. Maintenance windows
   * are deprecated and have been replaced with off-peak windows.
   */
  maintenanceSchedules?: AutoTuneMaintenanceSchedule[];
  /**
   * Whether to schedule Auto-Tune optimizations that require blue/green deployments during the
   * domain's configured daily off-peak window.
   */
  useOffPeakWindow?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoTuneOptionsInputSchema: Schema<AutoTuneOptionsInput> = s.object<AutoTuneOptionsInput>(
  {
    desiredState: s.optional(s.lazy(() => desiredStateAutoTuneOptionsInputSchema)),
    maintenanceSchedules: s.optional(s.array(s.lazy(() => autoTuneMaintenanceScheduleSchema))),
    useOffPeakWindow: s.optional(s.boolean()),
    _keysMap: {
      desiredState: "DesiredState",
      maintenanceSchedules: "MaintenanceSchedules",
      useOffPeakWindow: "UseOffPeakWindow",
    },
  },
  { additionalProperties: s.json() },
);
