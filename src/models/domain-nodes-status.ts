import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceTypeDomainNodesStatusSchema,
  type InstanceTypeDomainNodesStatus,
} from "./instance-type-domain-nodes-status.js";
import { nodeStatusSchema, type NodeStatus } from "./node-status.js";
import {
  nodeTypeDomainNodesStatusSchema,
  type NodeTypeDomainNodesStatus,
} from "./node-type-domain-nodes-status.js";
import { storageVolumeTypeSchema, type StorageVolumeType } from "./storage-volume-type.js";

export type DomainNodesStatus = {
  /** The ID of the node. */
  nodeId?: string;
  /** Indicates whether the nodes is a data, master, or UltraWarm node. */
  nodeType?: NodeTypeDomainNodesStatus;
  /** The Availability Zone of the node. */
  availabilityZone?: string;
  /** The instance type information of the node. */
  instanceType?: InstanceTypeDomainNodesStatus;
  /** Indicates if the node is active or in standby. */
  nodeStatus?: NodeStatus;
  /** Indicates if the node has EBS or instance storage. */
  storageType?: string;
  /**
   * If the nodes has EBS storage, indicates if the volume type is gp2 or gp3. Only applicable for
   * data nodes.
   */
  storageVolumeType?: StorageVolumeType;
  /** The storage size of the node, in GiB. */
  storageSize?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainNodesStatusSchema: Schema<DomainNodesStatus> = s.object<DomainNodesStatus>(
  {
    nodeId: s.optional(s.string()),
    nodeType: s.optional(s.lazy(() => nodeTypeDomainNodesStatusSchema)),
    availabilityZone: s.optional(s.string()),
    instanceType: s.optional(s.lazy(() => instanceTypeDomainNodesStatusSchema)),
    nodeStatus: s.optional(s.lazy(() => nodeStatusSchema)),
    storageType: s.optional(s.string()),
    storageVolumeType: s.optional(s.lazy(() => storageVolumeTypeSchema)),
    storageSize: s.optional(s.string()),
    _keysMap: {
      nodeId: "NodeId",
      nodeType: "NodeType",
      availabilityZone: "AvailabilityZone",
      instanceType: "InstanceType",
      nodeStatus: "NodeStatus",
      storageType: "StorageType",
      storageVolumeType: "StorageVolumeType",
      storageSize: "StorageSize",
    },
  },
  { additionalProperties: s.json() },
);
