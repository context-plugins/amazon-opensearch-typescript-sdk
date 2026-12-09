import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status code for the outbound connection. Can be one of the following: VALIDATING - The
 * outbound connection request is being validated. VALIDATION_FAILED - Validation failed for the
 * connection request. PENDING_ACCEPTANCE: Outbound connection request is validated and is not yet
 * accepted by the remote domain owner. APPROVED - Outbound connection has been approved by the
 * remote domain owner for getting provisioned. PROVISIONING - Outbound connection request is in
 * process. ACTIVE - Outbound connection is active and ready to use. REJECTING - Outbound connection
 * rejection by remote domain owner i
 */
export const StatusCodeAmazonOpenSearchServiceOpenSearchApi = {
  Validating: "VALIDATING",
  ValidationFailed: "VALIDATION_FAILED",
  PendingAcceptance: "PENDING_ACCEPTANCE",
  Approved: "APPROVED",
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Rejecting: "REJECTING",
  Rejected: "REJECTED",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type StatusCodeAmazonOpenSearchServiceOpenSearchApi =
  | (typeof StatusCodeAmazonOpenSearchServiceOpenSearchApi)[keyof typeof StatusCodeAmazonOpenSearchServiceOpenSearchApi]
  | (string & {});

export const statusCodeAmazonOpenSearchServiceOpenSearchApiSchema: EnumSchema<StatusCodeAmazonOpenSearchServiceOpenSearchApi> =
  s.enumOf<StatusCodeAmazonOpenSearchServiceOpenSearchApi>(StatusCodeAmazonOpenSearchServiceOpenSearchApi);
