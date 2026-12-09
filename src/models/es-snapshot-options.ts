import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsSnapshotOptions = {
  /**
   * Specifies the time, in UTC format, when the service takes a daily automated snapshot of the
   * specified Elasticsearch domain. Default value is 0 hours.
   */
  automatedSnapshotStartHour?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esSnapshotOptionsSchema: Schema<EsSnapshotOptions> = s.object<EsSnapshotOptions>(
  {
    automatedSnapshotStartHour: s.optional(s.int()),
    _keysMap: {
      automatedSnapshotStartHour: "AutomatedSnapshotStartHour",
    },
  },
  { additionalProperties: s.json() },
);
