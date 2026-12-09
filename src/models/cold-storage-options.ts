import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ColdStorageOptions = {
  /**
   * Whether to enable or disable cold storage on the domain. You must enable UltraWarm storage to
   * enable cold storage.
   */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coldStorageOptionsSchema: Schema<ColdStorageOptions> = s.object<ColdStorageOptions>(
  {
    enabled: s.boolean(),
    _keysMap: {
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);
