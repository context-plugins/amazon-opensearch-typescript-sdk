import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateEsAutoTuneOptionsOutputSchema,
  type StateEsAutoTuneOptionsOutput,
} from "./state-es-auto-tune-options-output.js";

export type EsAutoTuneOptionsOutput = {
  /** Specifies the AutoTuneState for the Elasticsearch domain. */
  state?: StateEsAutoTuneOptionsOutput;
  /** Specifies the error message while enabling or disabling the Auto-Tune. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esAutoTuneOptionsOutputSchema: Schema<EsAutoTuneOptionsOutput> =
  s.object<EsAutoTuneOptionsOutput>(
    {
      state: s.optional(s.lazy(() => stateEsAutoTuneOptionsOutputSchema)),
      errorMessage: s.optional(s.string()),
      _keysMap: {
        state: "State",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
