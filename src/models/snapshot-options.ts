import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SnapshotOptions = {
  /**
   * The time, in UTC format, when OpenSearch Service takes a daily automated snapshot of the
   * specified domain. Default is 0 hours.
   */
  automatedSnapshotStartHour?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotOptionsSchema: Schema<SnapshotOptions> = s.object<SnapshotOptions>(
  {
    automatedSnapshotStartHour: s.optional(s.int()),
    _keysMap: {
      automatedSnapshotStartHour: "AutomatedSnapshotStartHour",
    },
  },
  { additionalProperties: s.json() },
);
