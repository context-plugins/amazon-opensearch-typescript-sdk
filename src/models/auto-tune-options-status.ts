import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoTuneOptionsSchema, type AutoTuneOptions } from "./auto-tune-options.js";
import { autoTuneStatusSchema, type AutoTuneStatus } from "./auto-tune-status.js";

export type AutoTuneOptionsStatus = {
  options?: AutoTuneOptions;
  status?: AutoTuneStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoTuneOptionsStatusSchema: Schema<AutoTuneOptionsStatus> = s.object<AutoTuneOptionsStatus>(
  {
    options: s.optional(s.lazy(() => autoTuneOptionsSchema)),
    status: s.optional(s.lazy(() => autoTuneStatusSchema)),
    _keysMap: {
      options: "Options",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
