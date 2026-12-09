import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state code for inbound connection. This can be one of the following: PENDING_ACCEPTANCE:
 * Inbound connection is not yet accepted by destination domain owner. APPROVED: Inbound connection
 * is pending acceptance by destination domain owner. REJECTING: Inbound connection rejection is in
 * process. REJECTED: Inbound connection is rejected. DELETING: Inbound connection deletion is in
 * progress. DELETED: Inbound connection is deleted and cannot be used further.
 */
export const StatusCodeInboundCrossClusterSearchConnectionStatus = {
  PendingAcceptance: "PENDING_ACCEPTANCE",
  Approved: "APPROVED",
  Rejecting: "REJECTING",
  Rejected: "REJECTED",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type StatusCodeInboundCrossClusterSearchConnectionStatus =
  | (typeof StatusCodeInboundCrossClusterSearchConnectionStatus)[keyof typeof StatusCodeInboundCrossClusterSearchConnectionStatus]
  | (string & {});

export const statusCodeInboundCrossClusterSearchConnectionStatusSchema: EnumSchema<StatusCodeInboundCrossClusterSearchConnectionStatus> =
  s.enumOf<StatusCodeInboundCrossClusterSearchConnectionStatus>(
    StatusCodeInboundCrossClusterSearchConnectionStatus,
  );
