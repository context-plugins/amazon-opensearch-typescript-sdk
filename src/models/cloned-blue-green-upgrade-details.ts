import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clonedBlueGreenScheduledActionSchema,
  type ClonedBlueGreenScheduledAction,
} from "./cloned-blue-green-scheduled-action.js";
import { trafficPercentsSchema, type TrafficPercents } from "./traffic-percents.js";

export type ClonedBlueGreenUpgradeDetails = {
  trafficSplit?: TrafficPercents;
  scheduledAction?: ClonedBlueGreenScheduledAction;
  /** The retention period, in hours, for the cluster that you cut over from. */
  retentionInHours?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clonedBlueGreenUpgradeDetailsSchema: Schema<ClonedBlueGreenUpgradeDetails> =
  s.object<ClonedBlueGreenUpgradeDetails>(
    {
      trafficSplit: s.optional(s.lazy(() => trafficPercentsSchema)),
      scheduledAction: s.optional(s.lazy(() => clonedBlueGreenScheduledActionSchema)),
      retentionInHours: s.optional(s.int()),
      _keysMap: {
        trafficSplit: "TrafficSplit",
        scheduledAction: "ScheduledAction",
        retentionInHours: "RetentionInHours",
      },
    },
    { additionalProperties: s.json() },
  );
