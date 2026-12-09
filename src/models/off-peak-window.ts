import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { windowStartTimeSchema, type WindowStartTime } from "./window-start-time.js";

export type OffPeakWindow = {
  windowStartTime?: WindowStartTime;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offPeakWindowSchema: Schema<OffPeakWindow> = s.object<OffPeakWindow>(
  {
    windowStartTime: s.optional(s.lazy(() => windowStartTimeSchema)),
    _keysMap: {
      windowStartTime: "WindowStartTime",
    },
  },
  { additionalProperties: s.json() },
);
