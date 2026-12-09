import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state code for outbound connection. This can be one of the following: VALIDATING: The
 * outbound connection request is being validated. VALIDATION_FAILED: Validation failed for the
 * connection request. PENDING_ACCEPTANCE: Outbound connection request is validated and is not yet
 * accepted by destination domain owner. PROVISIONING: Outbound connection request is in process.
 * ACTIVE: Outbound connection is active and ready to use. REJECTED: Outbound connection request is
 * rejected by destination domain owner. DELETING: Outbound connection deletion is in progress.
 * DELETED: Outbound connection is dele
 */
export const StatusCodeOutboundCrossClusterSearchConnectionStatus = {
  PendingAcceptance: "PENDING_ACCEPTANCE",
  Validating: "VALIDATING",
  ValidationFailed: "VALIDATION_FAILED",
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Rejected: "REJECTED",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type StatusCodeOutboundCrossClusterSearchConnectionStatus =
  | (typeof StatusCodeOutboundCrossClusterSearchConnectionStatus)[keyof typeof StatusCodeOutboundCrossClusterSearchConnectionStatus]
  | (string & {});

export const statusCodeOutboundCrossClusterSearchConnectionStatusSchema: EnumSchema<StatusCodeOutboundCrossClusterSearchConnectionStatus> =
  s.enumOf<StatusCodeOutboundCrossClusterSearchConnectionStatus>(
    StatusCodeOutboundCrossClusterSearchConnectionStatus,
  );
