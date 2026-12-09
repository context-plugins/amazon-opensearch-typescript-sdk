import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InsightTimeRange = {
  /** The start of the time range, in epoch milliseconds. */
  from: number;
  /** The end of the time range, in epoch milliseconds. */
  to: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightTimeRangeSchema: Schema<InsightTimeRange> = s.object<InsightTimeRange>(
  {
    from: s.int(),
    to: s.int(),
    _keysMap: {
      from: "From",
      to: "To",
    },
  },
  { additionalProperties: s.json() },
);
