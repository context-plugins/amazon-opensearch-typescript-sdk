import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedSnapshotPauseOptionsSchema,
  type AutomatedSnapshotPauseOptions,
} from "./automated-snapshot-pause-options.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type AutomatedSnapshotPauseOptionsStatus = {
  options: AutomatedSnapshotPauseOptions;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedSnapshotPauseOptionsStatusSchema: Schema<AutomatedSnapshotPauseOptionsStatus> =
  s.object<AutomatedSnapshotPauseOptionsStatus>(
    {
      options: automatedSnapshotPauseOptionsSchema,
      status: optionStatusSchema,
      _keysMap: {
        options: "Options",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
