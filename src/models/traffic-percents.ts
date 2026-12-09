import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrafficPercents = {
  /** The percentage of search traffic sent to the primary cluster. */
  primaryReadTrafficPercent: number;
  /** The percentage of search traffic sent to the cloned cluster. */
  cloneReadTrafficPercent: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficPercentsSchema: Schema<TrafficPercents> = s.object<TrafficPercents>(
  {
    primaryReadTrafficPercent: s.int(),
    cloneReadTrafficPercent: s.int(),
    _keysMap: {
      primaryReadTrafficPercent: "PrimaryReadTrafficPercent",
      cloneReadTrafficPercent: "CloneReadTrafficPercent",
    },
  },
  { additionalProperties: s.json() },
);
