import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type AdvancedOptionsStatus = {
  /** The status of advanced options for the specified domain. */
  options: Record<string, string>;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedOptionsStatusSchema: Schema<AdvancedOptionsStatus> = s.object<AdvancedOptionsStatus>(
  {
    options: s.record(s.string(), s.string()),
    status: optionStatusSchema,
    _keysMap: {
      options: "Options",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
