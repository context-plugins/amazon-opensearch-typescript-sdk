import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusTrafficSplitOptionsSchema,
  type StatusTrafficSplitOptions,
} from "./status-traffic-split-options.js";
import { trafficPercentsSchema, type TrafficPercents } from "./traffic-percents.js";

export type TrafficSplitOptions = {
  current: TrafficPercents;
  target: TrafficPercents;
  /** The status of the traffic shift. */
  status: StatusTrafficSplitOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficSplitOptionsSchema: Schema<TrafficSplitOptions> = s.object<TrafficSplitOptions>(
  {
    current: trafficPercentsSchema,
    target: trafficPercentsSchema,
    status: statusTrafficSplitOptionsSchema,
    _keysMap: {
      current: "Current",
      target: "Target",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
