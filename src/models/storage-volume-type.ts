import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the nodes has EBS storage, indicates if the volume type is gp2 or gp3. Only applicable for
 * data nodes.
 */
export const StorageVolumeType = {
  Standard: "standard",
  Gp2: "gp2",
  Io1: "io1",
  Gp3: "gp3",
} as const;
export type StorageVolumeType = (typeof StorageVolumeType)[keyof typeof StorageVolumeType] | (string & {});

export const storageVolumeTypeSchema: EnumSchema<StorageVolumeType> =
  s.enumOf<StorageVolumeType>(StorageVolumeType);
