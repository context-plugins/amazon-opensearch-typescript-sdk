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
import {
  rollbackOnDisableEsAutoTuneOptionsSchema,
  type RollbackOnDisableEsAutoTuneOptions,
} from "./rollback-on-disable-es-auto-tune-options.js";

export type EsAutoTuneOptionsAmazonOpenSearchServiceEsApi = {
  /** Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. */
  desiredState?: DesiredStateVariantUpvjhq;
  /**
   * Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are
   * NO_ROLLBACK, DEFAULT_ROLLBACK.
   */
  rollbackOnDisable?: RollbackOnDisableEsAutoTuneOptions;
  /** Specifies list of maitenance schedules. See the Developer Guide for more information. */
  maintenanceSchedules?: EsAutoTuneMaintenanceSchedule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esAutoTuneOptionsAmazonOpenSearchServiceEsApiSchema: Schema<EsAutoTuneOptionsAmazonOpenSearchServiceEsApi> =
  s.object<EsAutoTuneOptionsAmazonOpenSearchServiceEsApi>(
    {
      desiredState: s.optional(s.lazy(() => desiredStateVariantUpvjhqSchema)),
      rollbackOnDisable: s.optional(s.lazy(() => rollbackOnDisableEsAutoTuneOptionsSchema)),
      maintenanceSchedules: s.optional(s.array(s.lazy(() => esAutoTuneMaintenanceScheduleSchema))),
      _keysMap: {
        desiredState: "DesiredState",
        rollbackOnDisable: "RollbackOnDisable",
        maintenanceSchedules: "MaintenanceSchedules",
      },
    },
    { additionalProperties: s.json() },
  );
