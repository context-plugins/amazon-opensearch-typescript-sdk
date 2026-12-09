import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PackageEncryptionOptions = {
  /** KMS key ID for encrypting the package. */
  kmsKeyIdentifier?: string;
  /** Whether encryption is enabled for the package. */
  encryptionEnabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageEncryptionOptionsSchema: Schema<PackageEncryptionOptions> =
  s.object<PackageEncryptionOptions>(
    {
      kmsKeyIdentifier: s.optional(s.string()),
      encryptionEnabled: s.boolean(),
      _keysMap: {
        kmsKeyIdentifier: "KmsKeyIdentifier",
        encryptionEnabled: "EncryptionEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
