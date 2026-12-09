import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When disabling Auto-Tune, specify NO_ROLLBACK to retain all prior Auto-Tune settings or
 * DEFAULT_ROLLBACK to revert to the OpenSearch Service defaults. If you specify DEFAULT_ROLLBACK,
 * you must include a MaintenanceSchedule in the request. Otherwise, OpenSearch Service is unable to
 * perform the rollback.
 */
export const RollbackOnDisable = {
  NoRollback: "NO_ROLLBACK",
  DefaultRollback: "DEFAULT_ROLLBACK",
} as const;
export type RollbackOnDisable = (typeof RollbackOnDisable)[keyof typeof RollbackOnDisable] | (string & {});

export const rollbackOnDisableSchema: EnumSchema<RollbackOnDisable> =
  s.enumOf<RollbackOnDisable>(RollbackOnDisable);
