import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the type of EBS volumes attached to data nodes. */
export const VolumeTypeEbsOptions = {
  Standard: "standard",
  Gp2: "gp2",
  Io1: "io1",
  Gp3: "gp3",
} as const;
export type VolumeTypeEbsOptions =
  | (typeof VolumeTypeEbsOptions)[keyof typeof VolumeTypeEbsOptions]
  | (string & {});

export const volumeTypeEbsOptionsSchema: EnumSchema<VolumeTypeEbsOptions> =
  s.enumOf<VolumeTypeEbsOptions>(VolumeTypeEbsOptions);
