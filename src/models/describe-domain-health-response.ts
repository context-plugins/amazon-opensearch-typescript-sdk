import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterHealthSchema, type ClusterHealth } from "./cluster-health.js";
import { domainStateSchema, type DomainState } from "./domain-state.js";
import { environmentInfoSchema, type EnvironmentInfo } from "./environment-info.js";
import { masterNodeSchema, type MasterNode } from "./master-node.js";

export type DescribeDomainHealthResponse = {
  /**
   * The current state of the domain. Processing - The domain has updates in progress. Active -
   * Requested changes have been processed and deployed to the domain.
   */
  domainState?: DomainState;
  /**
   * The number of Availability Zones configured for the domain. If the service is unable to fetch
   * this information, it will return NotAvailable.
   */
  availabilityZoneCount?: string;
  /**
   * The number of active Availability Zones configured for the domain. If the service is unable to
   * fetch this information, it will return NotAvailable.
   */
  activeAvailabilityZoneCount?: string;
  /**
   * The number of standby Availability Zones configured for the domain. If the service is unable to
   * fetch this information, it will return NotAvailable.
   */
  standByAvailabilityZoneCount?: string;
  /**
   * The number of data nodes configured for the domain. If the service is unable to fetch this
   * information, it will return NotAvailable.
   */
  dataNodeCount?: string;
  /** A boolean that indicates if dedicated master nodes are activated for the domain. */
  dedicatedMaster?: boolean;
  /**
   * The number of nodes that can be elected as a master node. If dedicated master nodes is turned
   * on, this value is the number of dedicated master nodes configured for the domain. If the
   * service is unable to fetch this information, it will return NotAvailable.
   */
  masterEligibleNodeCount?: string;
  /** The number of warm nodes configured for the domain. */
  warmNodeCount?: string;
  /**
   * Indicates whether the domain has an elected master node. Available - The domain has an elected
   * master node. UnAvailable - The master node hasn't yet been elected, and a quorum to elect a new
   * master node hasn't been reached.
   */
  masterNode?: MasterNode;
  /**
   * The current health status of your cluster. Red - At least one primary shard is not allocated to
   * any node. Yellow - All primary shards are allocated to nodes, but some replicas aren’t. Green -
   * All primary shards and their replicas are allocated to nodes. NotAvailable - Unable to retrieve
   * cluster health.
   */
  clusterHealth?: ClusterHealth;
  /** The total number of primary and replica shards for the domain. */
  totalShards?: string;
  /**
   * The total number of primary and replica shards not allocated to any of the nodes for the
   * cluster.
   */
  totalUnAssignedShards?: string;
  /** A list of EnvironmentInfo for the domain. */
  environmentInformation?: EnvironmentInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDomainHealthResponseSchema: Schema<DescribeDomainHealthResponse> =
  s.object<DescribeDomainHealthResponse>(
    {
      domainState: s.optional(s.lazy(() => domainStateSchema)),
      availabilityZoneCount: s.optional(s.string()),
      activeAvailabilityZoneCount: s.optional(s.string()),
      standByAvailabilityZoneCount: s.optional(s.string()),
      dataNodeCount: s.optional(s.string()),
      dedicatedMaster: s.optional(s.boolean()),
      masterEligibleNodeCount: s.optional(s.string()),
      warmNodeCount: s.optional(s.string()),
      masterNode: s.optional(s.lazy(() => masterNodeSchema)),
      clusterHealth: s.optional(s.lazy(() => clusterHealthSchema)),
      totalShards: s.optional(s.string()),
      totalUnAssignedShards: s.optional(s.string()),
      environmentInformation: s.optional(s.array(s.lazy(() => environmentInfoSchema))),
      _keysMap: {
        domainState: "DomainState",
        availabilityZoneCount: "AvailabilityZoneCount",
        activeAvailabilityZoneCount: "ActiveAvailabilityZoneCount",
        standByAvailabilityZoneCount: "StandByAvailabilityZoneCount",
        dataNodeCount: "DataNodeCount",
        dedicatedMaster: "DedicatedMaster",
        masterEligibleNodeCount: "MasterEligibleNodeCount",
        warmNodeCount: "WarmNodeCount",
        masterNode: "MasterNode",
        clusterHealth: "ClusterHealth",
        totalShards: "TotalShards",
        totalUnAssignedShards: "TotalUnAssignedShards",
        environmentInformation: "EnvironmentInformation",
      },
    },
    { additionalProperties: s.json() },
  );
