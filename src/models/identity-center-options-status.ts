import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityCenterOptionsSchema, type IdentityCenterOptions } from "./identity-center-options.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type IdentityCenterOptionsStatus = {
  options: IdentityCenterOptions;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityCenterOptionsStatusSchema: Schema<IdentityCenterOptionsStatus> =
  s.object<IdentityCenterOptionsStatus>(
    {
      options: identityCenterOptionsSchema,
      status: optionStatusSchema,
      _keysMap: {
        options: "Options",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
