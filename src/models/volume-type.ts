import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the type of EBS volumes attached to data nodes. */
export const VolumeType = {
  Standard: "standard",
  Gp2: "gp2",
  Io1: "io1",
  Gp3: "gp3",
} as const;
export type VolumeType = (typeof VolumeType)[keyof typeof VolumeType] | (string & {});

export const volumeTypeSchema: EnumSchema<VolumeType> = s.enumOf<VolumeType>(VolumeType);
