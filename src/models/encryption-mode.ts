import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of encryption at rest applied to the domain's data. Valid values are DISK and NATIVE.
 * DISK is the default and uses volume-level encryption. NATIVE uses engine-native, index-level
 * encryption and requires encryption at rest to be enabled and OpenSearch version 3.3 or later.
 * After the mode is set to NATIVE, it can't be changed back to DISK.
 */
export const EncryptionMode = {
  Disk: "DISK",
  Native: "NATIVE",
} as const;
export type EncryptionMode = (typeof EncryptionMode)[keyof typeof EncryptionMode] | (string & {});

export const encryptionModeSchema: EnumSchema<EncryptionMode> = s.enumOf<EncryptionMode>(EncryptionMode);
