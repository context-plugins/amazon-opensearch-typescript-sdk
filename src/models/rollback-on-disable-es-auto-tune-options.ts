import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are
 * NO_ROLLBACK, DEFAULT_ROLLBACK.
 */
export const RollbackOnDisableEsAutoTuneOptions = {
  NoRollback: "NO_ROLLBACK",
  DefaultRollback: "DEFAULT_ROLLBACK",
} as const;
export type RollbackOnDisableEsAutoTuneOptions =
  | (typeof RollbackOnDisableEsAutoTuneOptions)[keyof typeof RollbackOnDisableEsAutoTuneOptions]
  | (string & {});

export const rollbackOnDisableEsAutoTuneOptionsSchema: EnumSchema<RollbackOnDisableEsAutoTuneOptions> =
  s.enumOf<RollbackOnDisableEsAutoTuneOptions>(RollbackOnDisableEsAutoTuneOptions);
