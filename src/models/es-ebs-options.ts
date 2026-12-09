import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeTypeEsEbsOptionsSchema, type VolumeTypeEsEbsOptions } from "./volume-type-es-ebs-options.js";

export type EsEbsOptions = {
  /** Specifies whether EBS-based storage is enabled. */
  ebsEnabled?: boolean;
  /** Specifies the volume type for EBS-based storage. */
  volumeType?: VolumeTypeEsEbsOptions;
  /** Integer to specify the size of an EBS volume. */
  volumeSize?: number;
  /** Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD). */
  iops?: number;
  /** Specifies the Throughput for GP3 EBS volume (SSD). */
  throughput?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esEbsOptionsSchema: Schema<EsEbsOptions> = s.object<EsEbsOptions>(
  {
    ebsEnabled: s.optional(s.boolean()),
    volumeType: s.optional(s.lazy(() => volumeTypeEsEbsOptionsSchema)),
    volumeSize: s.optional(s.int()),
    iops: s.optional(s.int()),
    throughput: s.optional(s.int()),
    _keysMap: {
      ebsEnabled: "EBSEnabled",
      volumeType: "VolumeType",
      volumeSize: "VolumeSize",
      iops: "Iops",
      throughput: "Throughput",
    },
  },
  { additionalProperties: s.json() },
);
