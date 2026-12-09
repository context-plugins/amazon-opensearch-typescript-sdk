import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offPeakWindowOptionsSchema, type OffPeakWindowOptions } from "./off-peak-window-options.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type OffPeakWindowOptionsStatus = {
  options?: OffPeakWindowOptions;
  status?: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offPeakWindowOptionsStatusSchema: Schema<OffPeakWindowOptionsStatus> =
  s.object<OffPeakWindowOptionsStatus>(
    {
      options: s.optional(s.lazy(() => offPeakWindowOptionsSchema)),
      status: s.optional(s.lazy(() => optionStatusSchema)),
      _keysMap: {
        options: "Options",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
