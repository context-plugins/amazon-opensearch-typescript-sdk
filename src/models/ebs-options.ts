import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeTypeSchema, type VolumeType } from "./volume-type.js";

export type EbsOptions = {
  /** Indicates whether EBS volumes are attached to data nodes in an OpenSearch Service domain. */
  ebsEnabled?: boolean;
  /** Specifies the type of EBS volumes attached to data nodes. */
  volumeType?: VolumeType;
  /** Specifies the size (in GiB) of EBS volumes attached to data nodes. */
  volumeSize?: number;
  /**
   * Specifies the baseline input/output (I/O) performance of EBS volumes attached to data nodes.
   * Applicable only for the gp3 and provisioned IOPS EBS volume types.
   */
  iops?: number;
  /**
   * Specifies the throughput (in MiB/s) of the EBS volumes attached to data nodes. Applicable only
   * for the gp3 volume type.
   */
  throughput?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsOptionsSchema: Schema<EbsOptions> = s.object<EbsOptions>(
  {
    ebsEnabled: s.optional(s.boolean()),
    volumeType: s.optional(s.lazy(() => volumeTypeSchema)),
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
