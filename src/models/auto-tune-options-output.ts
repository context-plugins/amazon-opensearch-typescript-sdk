import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateAutoTuneStatusSchema, type StateAutoTuneStatus } from "./state-auto-tune-status.js";

export type AutoTuneOptionsOutput = {
  /** The current state of Auto-Tune on the domain. */
  state?: StateAutoTuneStatus;
  /** Any errors that occurred while enabling or disabling Auto-Tune. */
  errorMessage?: string;
  /**
   * Whether the domain's off-peak window will be used to deploy Auto-Tune changes rather than a
   * maintenance schedule.
   */
  useOffPeakWindow?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoTuneOptionsOutputSchema: Schema<AutoTuneOptionsOutput> = s.object<AutoTuneOptionsOutput>(
  {
    state: s.optional(s.lazy(() => stateAutoTuneStatusSchema)),
    errorMessage: s.optional(s.string()),
    useOffPeakWindow: s.optional(s.boolean()),
    _keysMap: {
      state: "State",
      errorMessage: "ErrorMessage",
      useOffPeakWindow: "UseOffPeakWindow",
    },
  },
  { additionalProperties: s.json() },
);
