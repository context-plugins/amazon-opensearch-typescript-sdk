import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateAutoTuneStatusSchema, type StateAutoTuneStatus } from "./state-auto-tune-status.js";

export type AutoTuneStatus = {
  /** Date and time when Auto-Tune was enabled for the domain. */
  creationDate: Date;
  /** Date and time when the Auto-Tune options were last updated for the domain. */
  updateDate: Date;
  /** The latest version of the Auto-Tune options. */
  updateVersion?: number;
  /** The current state of Auto-Tune on the domain. */
  state: StateAutoTuneStatus;
  /** Any errors that occurred while enabling or disabling Auto-Tune. */
  errorMessage?: string;
  /** Indicates whether the domain is being deleted. */
  pendingDeletion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoTuneStatusSchema: Schema<AutoTuneStatus> = s.object<AutoTuneStatus>(
  {
    creationDate: s.dateTime(),
    updateDate: s.dateTime(),
    updateVersion: s.optional(s.int()),
    state: stateAutoTuneStatusSchema,
    errorMessage: s.optional(s.string()),
    pendingDeletion: s.optional(s.boolean()),
    _keysMap: {
      creationDate: "CreationDate",
      updateDate: "UpdateDate",
      updateVersion: "UpdateVersion",
      state: "State",
      errorMessage: "ErrorMessage",
      pendingDeletion: "PendingDeletion",
    },
  },
  { additionalProperties: s.json() },
);
