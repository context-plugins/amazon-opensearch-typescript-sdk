import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsColdStorageOptions = {
  /** Enable cold storage option. Accepted values true or false */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esColdStorageOptionsSchema: Schema<EsColdStorageOptions> = s.object<EsColdStorageOptions>(
  {
    enabled: s.boolean(),
    _keysMap: {
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);
