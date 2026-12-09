import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionModeSchema, type EncryptionMode } from "./encryption-mode.js";

export type EncryptionAtRestOptions = {
  /** True to enable encryption at rest. */
  enabled?: boolean;
  /** The KMS key ID. Takes the form 1a2a3a4-1a2a-3a4a-5a6a-1a2a3a4a5a6a. */
  kmsKeyId?: string;
  /**
   * The type of encryption at rest applied to the domain's data. Valid values are DISK and NATIVE.
   * DISK is the default and uses volume-level encryption. NATIVE uses engine-native, index-level
   * encryption and requires encryption at rest to be enabled and OpenSearch version 3.3 or later.
   * After the mode is set to NATIVE, it can't be changed back to DISK.
   */
  encryptionMode?: EncryptionMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionAtRestOptionsSchema: Schema<EncryptionAtRestOptions> =
  s.object<EncryptionAtRestOptions>(
    {
      enabled: s.optional(s.boolean()),
      kmsKeyId: s.optional(s.string()),
      encryptionMode: s.optional(s.lazy(() => encryptionModeSchema)),
      _keysMap: {
        enabled: "Enabled",
        kmsKeyId: "KmsKeyId",
        encryptionMode: "EncryptionMode",
      },
    },
    { additionalProperties: s.json() },
  );
