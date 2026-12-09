import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EncryptionConfig = {
  /** Indicates whether to use an Amazon Web Services-owned key for encryption. */
  aWsOwnedKey?: boolean;
  /**
   * The ARN of the Amazon Web Services Key Management Service key used to encrypt the collection.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionConfigSchema: Schema<EncryptionConfig> = s.object<EncryptionConfig>(
  {
    aWsOwnedKey: s.optional(s.boolean()),
    kmsKeyArn: s.optional(s.string()),
    _keysMap: {
      aWsOwnedKey: "aWSOwnedKey",
    },
  },
  { additionalProperties: s.json() },
);
