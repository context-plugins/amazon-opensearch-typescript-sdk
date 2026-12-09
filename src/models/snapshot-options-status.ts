import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";
import { snapshotOptionsSchema, type SnapshotOptions } from "./snapshot-options.js";

export type SnapshotOptionsStatus = {
  options: SnapshotOptions;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotOptionsStatusSchema: Schema<SnapshotOptionsStatus> = s.object<SnapshotOptionsStatus>(
  {
    options: snapshotOptionsSchema,
    status: optionStatusSchema,
    _keysMap: {
      options: "Options",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
