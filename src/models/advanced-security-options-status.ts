import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedSecurityOptionsSchema, type AdvancedSecurityOptions } from "./advanced-security-options.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type AdvancedSecurityOptionsStatus = {
  options: AdvancedSecurityOptions;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedSecurityOptionsStatusSchema: Schema<AdvancedSecurityOptionsStatus> =
  s.object<AdvancedSecurityOptionsStatus>(
    {
      options: advancedSecurityOptionsSchema,
      status: optionStatusSchema,
      _keysMap: {
        options: "Options",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
