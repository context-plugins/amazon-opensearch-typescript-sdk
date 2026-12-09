import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionAtRestOptionsSchema, type EncryptionAtRestOptions } from "./encryption-at-rest-options.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type EncryptionAtRestOptionsStatus = {
  options: EncryptionAtRestOptions;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionAtRestOptionsStatusSchema: Schema<EncryptionAtRestOptionsStatus> =
  s.object<EncryptionAtRestOptionsStatus>(
    {
      options: encryptionAtRestOptionsSchema,
      status: optionStatusSchema,
      _keysMap: {
        options: "Options",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
