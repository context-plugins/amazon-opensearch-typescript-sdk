import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current health status of your cluster. Red - At least one primary shard is not allocated to
 * any node. Yellow - All primary shards are allocated to nodes, but some replicas aren’t. Green -
 * All primary shards and their replicas are allocated to nodes. NotAvailable - Unable to retrieve
 * cluster health.
 */
export const ClusterHealth = {
  Red: "Red",
  Yellow: "Yellow",
  Green: "Green",
  NotAvailable: "NotAvailable",
} as const;
export type ClusterHealth = (typeof ClusterHealth)[keyof typeof ClusterHealth] | (string & {});

export const clusterHealthSchema: EnumSchema<ClusterHealth> = s.enumOf<ClusterHealth>(ClusterHealth);
