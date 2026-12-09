import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrafficSplitRequestOptions = {
  /**
   * The traffic shifting strategy. The only valid value is ShiftReadTrafficPercent.
   *
   * @default "ShiftReadTrafficPercent"
   */
  strategy?: "ShiftReadTrafficPercent";
  /**
   * The percentage of search traffic, from 0 to 100, to send to the cloned cluster. The rest goes
   * to the primary cluster.
   */
  cloneReadTrafficPercent: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficSplitRequestOptionsSchema: Schema<TrafficSplitRequestOptions> =
  s.object<TrafficSplitRequestOptions>(
    {
      strategy: s.defaulted(s.literal("ShiftReadTrafficPercent"), "ShiftReadTrafficPercent"),
      cloneReadTrafficPercent: s.int(),
      _keysMap: {
        strategy: "Strategy",
        cloneReadTrafficPercent: "CloneReadTrafficPercent",
      },
    },
    { additionalProperties: s.json() },
  );
