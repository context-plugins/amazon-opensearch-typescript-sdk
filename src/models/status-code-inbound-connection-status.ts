import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status code for the connection. Can be one of the following: PENDING_ACCEPTANCE - Inbound
 * connection is not yet accepted by the remote domain owner. APPROVED: Inbound connection is
 * pending acceptance by the remote domain owner. PROVISIONING: Inbound connection is being
 * provisioned. ACTIVE: Inbound connection is active and ready to use. REJECTING: Inbound connection
 * rejection is in process. REJECTED: Inbound connection is rejected. DELETING: Inbound connection
 * deletion is in progress. DELETED: Inbound connection is deleted and can no longer be used.
 */
export const StatusCodeInboundConnectionStatus = {
  PendingAcceptance: "PENDING_ACCEPTANCE",
  Approved: "APPROVED",
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Rejecting: "REJECTING",
  Rejected: "REJECTED",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type StatusCodeInboundConnectionStatus =
  | (typeof StatusCodeInboundConnectionStatus)[keyof typeof StatusCodeInboundConnectionStatus]
  | (string & {});

export const statusCodeInboundConnectionStatusSchema: EnumSchema<StatusCodeInboundConnectionStatus> =
  s.enumOf<StatusCodeInboundConnectionStatus>(StatusCodeInboundConnectionStatus);
