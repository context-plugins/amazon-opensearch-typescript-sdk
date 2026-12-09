import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the replication relationship. This is PENDING_REMOVAL while replication is being
 * stopped.
 */
export const StatusRemoveReplicationPeerResponse = {
  PendingSetup: "PENDING_SETUP",
  Active: "ACTIVE",
  SwitchingOver: "SWITCHING_OVER",
  FailingOver: "FAILING_OVER",
  PendingRemoval: "PENDING_REMOVAL",
  Detached: "DETACHED",
  Ejected: "EJECTED",
  Failed: "FAILED",
} as const;
export type StatusRemoveReplicationPeerResponse =
  | (typeof StatusRemoveReplicationPeerResponse)[keyof typeof StatusRemoveReplicationPeerResponse]
  | (string & {});

export const statusRemoveReplicationPeerResponseSchema: EnumSchema<StatusRemoveReplicationPeerResponse> =
  s.enumOf<StatusRemoveReplicationPeerResponse>(StatusRemoveReplicationPeerResponse);
