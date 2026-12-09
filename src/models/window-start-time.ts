import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WindowStartTime = {
  /**
   * The start hour of the window in Coordinated Universal Time (UTC), using 24-hour time. For
   * example, 17 refers to 5:00 P.M. UTC.
   */
  hours: number;
  /** The start minute of the window, in UTC. */
  minutes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const windowStartTimeSchema: Schema<WindowStartTime> = s.object<WindowStartTime>(
  {
    hours: s.int(),
    minutes: s.int(),
    _keysMap: {
      hours: "Hours",
      minutes: "Minutes",
    },
  },
  { additionalProperties: s.json() },
);
