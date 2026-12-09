import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";
import { optionsUseCaseStatusSchema, type OptionsUseCaseStatus } from "./options-use-case-status.js";

export type UseCaseStatus = {
  /** The use case configured for the domain. */
  options: OptionsUseCaseStatus;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const useCaseStatusSchema: Schema<UseCaseStatus> = s.object<UseCaseStatus>(
  {
    options: optionsUseCaseStatusSchema,
    status: optionStatusSchema,
    _keysMap: {
      options: "Options",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
