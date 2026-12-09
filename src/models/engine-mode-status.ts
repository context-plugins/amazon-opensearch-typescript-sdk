import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";
import { optionsEngineModeStatusSchema, type OptionsEngineModeStatus } from "./options-engine-mode-status.js";

export type EngineModeStatus = {
  /** The engine mode configured for the domain. */
  options: OptionsEngineModeStatus;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const engineModeStatusSchema: Schema<EngineModeStatus> = s.object<EngineModeStatus>(
  {
    options: optionsEngineModeStatusSchema,
    status: optionStatusSchema,
    _keysMap: {
      options: "Options",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
