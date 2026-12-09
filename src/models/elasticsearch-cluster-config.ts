import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dedicatedMasterTypeElasticsearchClusterConfigSchema,
  type DedicatedMasterTypeElasticsearchClusterConfig,
} from "./dedicated-master-type-elasticsearch-cluster-config.js";
import { esColdStorageOptionsSchema, type EsColdStorageOptions } from "./es-cold-storage-options.js";
import { esZoneAwarenessConfigSchema, type EsZoneAwarenessConfig } from "./es-zone-awareness-config.js";
import {
  instanceTypeElasticsearchClusterConfigSchema,
  type InstanceTypeElasticsearchClusterConfig,
} from "./instance-type-elasticsearch-cluster-config.js";
import {
  warmTypeElasticsearchClusterConfigSchema,
  type WarmTypeElasticsearchClusterConfig,
} from "./warm-type-elasticsearch-cluster-config.js";

export type ElasticsearchClusterConfig = {
  /**
   * The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for
   * data instances.
   */
  instanceType?: InstanceTypeElasticsearchClusterConfig;
  /** The number of instances in the specified domain cluster. */
  instanceCount?: number;
  /**
   * A boolean value to indicate whether a dedicated master node is enabled. See About Dedicated
   * Master Nodes for more information.
   */
  dedicatedMasterEnabled?: boolean;
  /**
   * A boolean value to indicate whether zone awareness is enabled. See About Zone Awareness for
   * more information.
   */
  zoneAwarenessEnabled?: boolean;
  zoneAwarenessConfig?: EsZoneAwarenessConfig;
  /** The instance type for a dedicated master node. */
  dedicatedMasterType?: DedicatedMasterTypeElasticsearchClusterConfig;
  /** Total number of dedicated master nodes, active and on standby, for the cluster. */
  dedicatedMasterCount?: number;
  /** True to enable warm storage. */
  warmEnabled?: boolean;
  /** The instance type for the Elasticsearch cluster's warm nodes. */
  warmType?: WarmTypeElasticsearchClusterConfig;
  /** The number of warm nodes in the cluster. */
  warmCount?: number;
  coldStorageOptions?: EsColdStorageOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticsearchClusterConfigSchema: Schema<ElasticsearchClusterConfig> =
  s.object<ElasticsearchClusterConfig>(
    {
      instanceType: s.optional(s.lazy(() => instanceTypeElasticsearchClusterConfigSchema)),
      instanceCount: s.optional(s.int()),
      dedicatedMasterEnabled: s.optional(s.boolean()),
      zoneAwarenessEnabled: s.optional(s.boolean()),
      zoneAwarenessConfig: s.optional(s.lazy(() => esZoneAwarenessConfigSchema)),
      dedicatedMasterType: s.optional(s.lazy(() => dedicatedMasterTypeElasticsearchClusterConfigSchema)),
      dedicatedMasterCount: s.optional(s.int()),
      warmEnabled: s.optional(s.boolean()),
      warmType: s.optional(s.lazy(() => warmTypeElasticsearchClusterConfigSchema)),
      warmCount: s.optional(s.int()),
      coldStorageOptions: s.optional(s.lazy(() => esColdStorageOptionsSchema)),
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
      },
    },
    { additionalProperties: s.json() },
  );
