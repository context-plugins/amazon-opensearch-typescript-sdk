import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coldStorageOptionsSchema, type ColdStorageOptions } from "./cold-storage-options.js";
import { dedicatedMasterTypeSchema, type DedicatedMasterType } from "./dedicated-master-type.js";
import { instanceTypeSchema, type InstanceType } from "./instance-type.js";
import { nodeOptionSchema, type NodeOption } from "./node-option.js";
import { warmTypeSchema, type WarmType } from "./warm-type.js";
import { zoneAwarenessConfigSchema, type ZoneAwarenessConfig } from "./zone-awareness-config.js";

export type ClusterConfig = {
  /** Instance type of data nodes in the cluster. */
  instanceType?: InstanceType;
  /**
   * Number of data nodes in the cluster. This number must be greater than 1, otherwise you receive
   * a validation exception.
   */
  instanceCount?: number;
  /**
   * Indicates whether dedicated master nodes are enabled for the cluster.True if the cluster will
   * use a dedicated master node.False if the cluster will not.
   */
  dedicatedMasterEnabled?: boolean;
  /**
   * Indicates whether multiple Availability Zones are enabled. For more information, see
   * Configuring a multi-AZ domain in Amazon OpenSearch Service.
   */
  zoneAwarenessEnabled?: boolean;
  zoneAwarenessConfig?: ZoneAwarenessConfig;
  /** OpenSearch Service instance type of the dedicated master nodes in the cluster. */
  dedicatedMasterType?: DedicatedMasterType;
  /**
   * Number of dedicated master nodes in the cluster. This number must be greater than 2 and not 4,
   * otherwise you receive a validation exception.
   */
  dedicatedMasterCount?: number;
  /** Whether to enable warm storage for the cluster. */
  warmEnabled?: boolean;
  /** The instance type for the cluster's warm nodes. */
  warmType?: WarmType;
  /** The number of warm nodes in the cluster. */
  warmCount?: number;
  coldStorageOptions?: ColdStorageOptions;
  /**
   * A boolean that indicates whether a multi-AZ domain is turned on with a standby AZ. For more
   * information, see Configuring a multi-AZ domain in Amazon OpenSearch Service.
   */
  multiAzWithStandbyEnabled?: boolean;
  /** List of node options for the domain. */
  nodeOptions?: NodeOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterConfigSchema: Schema<ClusterConfig> = s.object<ClusterConfig>(
  {
    instanceType: s.optional(s.lazy(() => instanceTypeSchema)),
    instanceCount: s.optional(s.int()),
    dedicatedMasterEnabled: s.optional(s.boolean()),
    zoneAwarenessEnabled: s.optional(s.boolean()),
    zoneAwarenessConfig: s.optional(s.lazy(() => zoneAwarenessConfigSchema)),
    dedicatedMasterType: s.optional(s.lazy(() => dedicatedMasterTypeSchema)),
    dedicatedMasterCount: s.optional(s.int()),
    warmEnabled: s.optional(s.boolean()),
    warmType: s.optional(s.lazy(() => warmTypeSchema)),
    warmCount: s.optional(s.int()),
    coldStorageOptions: s.optional(s.lazy(() => coldStorageOptionsSchema)),
    multiAzWithStandbyEnabled: s.optional(s.boolean()),
    nodeOptions: s.optional(s.array(s.lazy(() => nodeOptionSchema))),
    _keysMap: {
      instanceType: "InstanceType",
      instanceCount: "InstanceCount",
      dedicatedMasterEnabled: "DedicatedMasterEnabled",
      zoneAwarenessEnabled: "ZoneAwarenessEnabled",
      zoneAwarenessConfig: "ZoneAwarenessConfig",
      dedicatedMasterType: "DedicatedMasterType",
      dedicatedMasterCount: "DedicatedMasterCount",
      warmEnabled: "WarmEnabled",
      warmType: "WarmType",
      warmCount: "WarmCount",
      coldStorageOptions: "ColdStorageOptions",
      multiAzWithStandbyEnabled: "MultiAZWithStandbyEnabled",
      nodeOptions: "NodeOptions",
    },
  },
  { additionalProperties: s.json() },
);
