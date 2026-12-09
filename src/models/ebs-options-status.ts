import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsOptionsSchema, type EbsOptions } from "./ebs-options.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type EbsOptionsStatus = {
  options: EbsOptions;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsOptionsStatusSchema: Schema<EbsOptionsStatus> = s.object<EbsOptionsStatus>(
  {
    options: ebsOptionsSchema,
    status: optionStatusSchema,
    _keysMap: {
      options: "Options",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
