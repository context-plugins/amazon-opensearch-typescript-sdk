import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the replication relationship. This is SWITCHING_OVER while the promotion is in
 * progress.
 */
export const StatusSwitchoverReplicationResponse = {
  PendingSetup: "PENDING_SETUP",
  Active: "ACTIVE",
  SwitchingOver: "SWITCHING_OVER",
  FailingOver: "FAILING_OVER",
  PendingRemoval: "PENDING_REMOVAL",
  Detached: "DETACHED",
  Ejected: "EJECTED",
  Failed: "FAILED",
} as const;
export type StatusSwitchoverReplicationResponse =
  | (typeof StatusSwitchoverReplicationResponse)[keyof typeof StatusSwitchoverReplicationResponse]
  | (string & {});

export const statusSwitchoverReplicationResponseSchema: EnumSchema<StatusSwitchoverReplicationResponse> =
  s.enumOf<StatusSwitchoverReplicationResponse>(StatusSwitchoverReplicationResponse);
