import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for
 * data instances.
 */
export const InstanceTypeElasticsearchClusterConfig = {
  M3MediumElasticsearch: "m3.medium.elasticsearch",
  M3LargeElasticsearch: "m3.large.elasticsearch",
  M3XlargeElasticsearch: "m3.xlarge.elasticsearch",
  M32XlargeElasticsearch: "m3.2xlarge.elasticsearch",
  M4LargeElasticsearch: "m4.large.elasticsearch",
  M4XlargeElasticsearch: "m4.xlarge.elasticsearch",
  M42XlargeElasticsearch: "m4.2xlarge.elasticsearch",
  M44XlargeElasticsearch: "m4.4xlarge.elasticsearch",
  M410XlargeElasticsearch: "m4.10xlarge.elasticsearch",
  M5LargeElasticsearch: "m5.large.elasticsearch",
  M5XlargeElasticsearch: "m5.xlarge.elasticsearch",
  M52XlargeElasticsearch: "m5.2xlarge.elasticsearch",
  M54XlargeElasticsearch: "m5.4xlarge.elasticsearch",
  M512XlargeElasticsearch: "m5.12xlarge.elasticsearch",
  R5LargeElasticsearch: "r5.large.elasticsearch",
  R5XlargeElasticsearch: "r5.xlarge.elasticsearch",
  R52XlargeElasticsearch: "r5.2xlarge.elasticsearch",
  R54XlargeElasticsearch: "r5.4xlarge.elasticsearch",
  R512XlargeElasticsearch: "r5.12xlarge.elasticsearch",
  C5LargeElasticsearch: "c5.large.elasticsearch",
  C5XlargeElasticsearch: "c5.xlarge.elasticsearch",
  C52XlargeElasticsearch: "c5.2xlarge.elasticsearch",
  C54XlargeElasticsearch: "c5.4xlarge.elasticsearch",
  C59XlargeElasticsearch: "c5.9xlarge.elasticsearch",
  C518XlargeElasticsearch: "c5.18xlarge.elasticsearch",
  Ultrawarm1MediumElasticsearch: "ultrawarm1.medium.elasticsearch",
  Ultrawarm1LargeElasticsearch: "ultrawarm1.large.elasticsearch",
  T2MicroElasticsearch: "t2.micro.elasticsearch",
  T2SmallElasticsearch: "t2.small.elasticsearch",
  T2MediumElasticsearch: "t2.medium.elasticsearch",
  R3LargeElasticsearch: "r3.large.elasticsearch",
  R3XlargeElasticsearch: "r3.xlarge.elasticsearch",
  R32XlargeElasticsearch: "r3.2xlarge.elasticsearch",
  R34XlargeElasticsearch: "r3.4xlarge.elasticsearch",
  R38XlargeElasticsearch: "r3.8xlarge.elasticsearch",
  I2XlargeElasticsearch: "i2.xlarge.elasticsearch",
  I22XlargeElasticsearch: "i2.2xlarge.elasticsearch",
  D2XlargeElasticsearch: "d2.xlarge.elasticsearch",
  D22XlargeElasticsearch: "d2.2xlarge.elasticsearch",
  D24XlargeElasticsearch: "d2.4xlarge.elasticsearch",
  D28XlargeElasticsearch: "d2.8xlarge.elasticsearch",
  C4LargeElasticsearch: "c4.large.elasticsearch",
  C4XlargeElasticsearch: "c4.xlarge.elasticsearch",
  C42XlargeElasticsearch: "c4.2xlarge.elasticsearch",
  C44XlargeElasticsearch: "c4.4xlarge.elasticsearch",
  C48XlargeElasticsearch: "c4.8xlarge.elasticsearch",
  R4LargeElasticsearch: "r4.large.elasticsearch",
  R4XlargeElasticsearch: "r4.xlarge.elasticsearch",
  R42XlargeElasticsearch: "r4.2xlarge.elasticsearch",
  R44XlargeElasticsearch: "r4.4xlarge.elasticsearch",
  R48XlargeElasticsearch: "r4.8xlarge.elasticsearch",
  R416XlargeElasticsearch: "r4.16xlarge.elasticsearch",
  I3LargeElasticsearch: "i3.large.elasticsearch",
  I3XlargeElasticsearch: "i3.xlarge.elasticsearch",
  I32XlargeElasticsearch: "i3.2xlarge.elasticsearch",
  I34XlargeElasticsearch: "i3.4xlarge.elasticsearch",
  I38XlargeElasticsearch: "i3.8xlarge.elasticsearch",
  I316XlargeElasticsearch: "i3.16xlarge.elasticsearch",
} as const;
export type InstanceTypeElasticsearchClusterConfig =
  | (typeof InstanceTypeElasticsearchClusterConfig)[keyof typeof InstanceTypeElasticsearchClusterConfig]
  | (string & {});

export const instanceTypeElasticsearchClusterConfigSchema: EnumSchema<InstanceTypeElasticsearchClusterConfig> =
  s.enumOf<InstanceTypeElasticsearchClusterConfig>(InstanceTypeElasticsearchClusterConfig);
