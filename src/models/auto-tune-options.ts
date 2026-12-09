import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoTuneMaintenanceScheduleSchema,
  type AutoTuneMaintenanceSchedule,
} from "./auto-tune-maintenance-schedule.js";
import {
  desiredStateAutoTuneOptionsSchema,
  type DesiredStateAutoTuneOptions,
} from "./desired-state-auto-tune-options.js";
import { rollbackOnDisableSchema, type RollbackOnDisable } from "./rollback-on-disable.js";

export type AutoTuneOptions = {
  /** Whether Auto-Tune is enabled or disabled. */
  desiredState?: DesiredStateAutoTuneOptions;
  /**
   * When disabling Auto-Tune, specify NO_ROLLBACK to retain all prior Auto-Tune settings or
   * DEFAULT_ROLLBACK to revert to the OpenSearch Service defaults. If you specify DEFAULT_ROLLBACK,
   * you must include a MaintenanceSchedule in the request. Otherwise, OpenSearch Service is unable
   * to perform the rollback.
   */
  rollbackOnDisable?: RollbackOnDisable;
  /**
   * DEPRECATED. Use off-peak window instead. A list of maintenance schedules during which Auto-Tune
   * can deploy changes.
   */
  maintenanceSchedules?: AutoTuneMaintenanceSchedule[];
  /**
   * Whether to use the domain's off-peak window to deploy configuration changes on the domain
   * rather than a maintenance schedule.
   */
  useOffPeakWindow?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoTuneOptionsSchema: Schema<AutoTuneOptions> = s.object<AutoTuneOptions>(
  {
    desiredState: s.optional(s.lazy(() => desiredStateAutoTuneOptionsSchema)),
    rollbackOnDisable: s.optional(s.lazy(() => rollbackOnDisableSchema)),
    maintenanceSchedules: s.optional(s.array(s.lazy(() => autoTuneMaintenanceScheduleSchema))),
    useOffPeakWindow: s.optional(s.boolean()),
    _keysMap: {
      desiredState: "DesiredState",
      rollbackOnDisable: "RollbackOnDisable",
      maintenanceSchedules: "MaintenanceSchedules",
      useOffPeakWindow: "UseOffPeakWindow",
    },
  },
  { additionalProperties: s.json() },
);
