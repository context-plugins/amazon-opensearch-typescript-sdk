import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the replication relationship. This is PENDING_SETUP immediately after the request is
 * accepted.
 */
export const StatusAmazonOpenSearchServiceReplicationApi = {
  PendingSetup: "PENDING_SETUP",
  Active: "ACTIVE",
  SwitchingOver: "SWITCHING_OVER",
  FailingOver: "FAILING_OVER",
  PendingRemoval: "PENDING_REMOVAL",
  Detached: "DETACHED",
  Ejected: "EJECTED",
  Failed: "FAILED",
} as const;
export type StatusAmazonOpenSearchServiceReplicationApi =
  | (typeof StatusAmazonOpenSearchServiceReplicationApi)[keyof typeof StatusAmazonOpenSearchServiceReplicationApi]
  | (string & {});

export const statusAmazonOpenSearchServiceReplicationApiSchema: EnumSchema<StatusAmazonOpenSearchServiceReplicationApi> =
  s.enumOf<StatusAmazonOpenSearchServiceReplicationApi>(StatusAmazonOpenSearchServiceReplicationApi);
