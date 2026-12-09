import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OsisEncryptionAtRestOptions = {
  /**
   * The ARN of the KMS key used to encrypt buffer data. By default, data is encrypted using an
   * Amazon Web Services owned key.
   */
  kmsKeyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osisEncryptionAtRestOptionsSchema: Schema<OsisEncryptionAtRestOptions> =
  s.object<OsisEncryptionAtRestOptions>(
    {
      kmsKeyArn: s.string(),
      _keysMap: {
        kmsKeyArn: "KmsKeyArn",
      },
    },
    { additionalProperties: s.json() },
  );
