import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the volume type for EBS-based storage. */
export const VolumeTypeEsEbsOptions = {
  Standard: "standard",
  Gp2: "gp2",
  Io1: "io1",
  Gp3: "gp3",
} as const;
export type VolumeTypeEsEbsOptions =
  | (typeof VolumeTypeEsEbsOptions)[keyof typeof VolumeTypeEsEbsOptions]
  | (string & {});

export const volumeTypeEsEbsOptionsSchema: EnumSchema<VolumeTypeEsEbsOptions> =
  s.enumOf<VolumeTypeEsEbsOptions>(VolumeTypeEsEbsOptions);
