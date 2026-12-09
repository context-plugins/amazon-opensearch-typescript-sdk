import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyStoreAccessOption = {
  /** Role ARN to access the KeyStore Key */
  keyAccessRoleArn?: string;
  /** This indicates whether Key Store access is enabled */
  keyStoreAccessEnabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyStoreAccessOptionSchema: Schema<KeyStoreAccessOption> = s.object<KeyStoreAccessOption>(
  {
    keyAccessRoleArn: s.optional(s.string()),
    keyStoreAccessEnabled: s.boolean(),
    _keysMap: {
      keyAccessRoleArn: "KeyAccessRoleArn",
      keyStoreAccessEnabled: "KeyStoreAccessEnabled",
    },
  },
  { additionalProperties: s.json() },
);
