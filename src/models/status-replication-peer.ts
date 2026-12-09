import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the relationship: PENDING_SETUP - replication is being established. ACTIVE -
 * replication is running. SWITCHING_OVER - a planned promotion is in progress. FAILING_OVER - an
 * unplanned promotion is in progress. PENDING_REMOVAL - replication is being stopped. DETACHED -
 * the relationship has ended. EJECTED - a failover promoted the other domain. The former primary
 * keeps the data it had when it was ejected and stays read-only until you remove the peer, or
 * discard that data and pair again. FAILED - setup or teardown could not complete. You can still
 * remove the relationship. A relationshi
 */
export const StatusReplicationPeer = {
  PendingSetup: "PENDING_SETUP",
  Active: "ACTIVE",
  SwitchingOver: "SWITCHING_OVER",
  FailingOver: "FAILING_OVER",
  PendingRemoval: "PENDING_REMOVAL",
  Detached: "DETACHED",
  Ejected: "EJECTED",
  Failed: "FAILED",
} as const;
export type StatusReplicationPeer =
  | (typeof StatusReplicationPeer)[keyof typeof StatusReplicationPeer]
  | (string & {});

export const statusReplicationPeerSchema: EnumSchema<StatusReplicationPeer> =
  s.enumOf<StatusReplicationPeer>(StatusReplicationPeer);
