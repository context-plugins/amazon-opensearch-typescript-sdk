import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { peerRoleSchema, type PeerRole } from "./peer-role.js";
import { statusReplicationPeerSchema, type StatusReplicationPeer } from "./status-replication-peer.js";

export type ReplicationPeer = {
  /** The Amazon Resource Name (ARN) of the peer domain. */
  peerDomainArn?: string;
  /** The peer's role in the relationship, either PRIMARY or SECONDARY. */
  peerRole?: PeerRole;
  /**
   * The state of the relationship: PENDING_SETUP - replication is being established. ACTIVE -
   * replication is running. SWITCHING_OVER - a planned promotion is in progress. FAILING_OVER - an
   * unplanned promotion is in progress. PENDING_REMOVAL - replication is being stopped. DETACHED -
   * the relationship has ended. EJECTED - a failover promoted the other domain. The former primary
   * keeps the data it had when it was ejected and stays read-only until you remove the peer, or
   * discard that data and pair again. FAILED - setup or teardown could not complete. You can still
   * remove the relationship. A relationshi
   */
  status?: StatusReplicationPeer;
  /**
   * An explanation of why the relationship is in its current state, when more detail is available.
   */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationPeerSchema: Schema<ReplicationPeer> = s.object<ReplicationPeer>(
  {
    peerDomainArn: s.optional(s.string()),
    peerRole: s.optional(s.lazy(() => peerRoleSchema)),
    status: s.optional(s.lazy(() => statusReplicationPeerSchema)),
    statusMessage: s.optional(s.string()),
    _keysMap: {
      peerDomainArn: "PeerDomainArn",
      peerRole: "PeerRole",
      status: "Status",
      statusMessage: "StatusMessage",
    },
  },
  { additionalProperties: s.json() },
);
