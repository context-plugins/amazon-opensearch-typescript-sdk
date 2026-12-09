import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the replication relationship. This is FAILING_OVER while the promotion is in
 * progress.
 */
export const StatusFailoverReplicationResponse = {
  PendingSetup: "PENDING_SETUP",
  Active: "ACTIVE",
  SwitchingOver: "SWITCHING_OVER",
  FailingOver: "FAILING_OVER",
  PendingRemoval: "PENDING_REMOVAL",
  Detached: "DETACHED",
  Ejected: "EJECTED",
  Failed: "FAILED",
} as const;
export type StatusFailoverReplicationResponse =
  | (typeof StatusFailoverReplicationResponse)[keyof typeof StatusFailoverReplicationResponse]
  | (string & {});

export const statusFailoverReplicationResponseSchema: EnumSchema<StatusFailoverReplicationResponse> =
  s.enumOf<StatusFailoverReplicationResponse>(StatusFailoverReplicationResponse);
