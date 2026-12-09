import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";
import { optionsSchema, type Options } from "./options.js";

export type IpAddressTypeStatus = {
  /** The IP address options for the domain. */
  options: Options;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipAddressTypeStatusSchema: Schema<IpAddressTypeStatus> = s.object<IpAddressTypeStatus>(
  {
    options: optionsSchema,
    status: optionStatusSchema,
    _keysMap: {
      options: "Options",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
