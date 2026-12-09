import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsEncryptionAtRestOptions = {
  /** Specifies the option to enable Encryption At Rest. */
  enabled?: boolean;
  /** Specifies the KMS Key ID for Encryption At Rest options. */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esEncryptionAtRestOptionsSchema: Schema<EsEncryptionAtRestOptions> =
  s.object<EsEncryptionAtRestOptions>(
    {
      enabled: s.optional(s.boolean()),
      kmsKeyId: s.optional(s.string()),
      _keysMap: {
        enabled: "Enabled",
        kmsKeyId: "KmsKeyId",
      },
    },
    { additionalProperties: s.json() },
  );
