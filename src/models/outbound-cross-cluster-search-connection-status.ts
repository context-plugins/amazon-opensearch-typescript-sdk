import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCodeOutboundCrossClusterSearchConnectionStatusSchema,
  type StatusCodeOutboundCrossClusterSearchConnectionStatus,
} from "./status-code-outbound-cross-cluster-search-connection-status.js";

export type OutboundCrossClusterSearchConnectionStatus = {
  /**
   * The state code for outbound connection. This can be one of the following: VALIDATING: The
   * outbound connection request is being validated. VALIDATION_FAILED: Validation failed for the
   * connection request. PENDING_ACCEPTANCE: Outbound connection request is validated and is not yet
   * accepted by destination domain owner. PROVISIONING: Outbound connection request is in process.
   * ACTIVE: Outbound connection is active and ready to use. REJECTED: Outbound connection request
   * is rejected by destination domain owner. DELETING: Outbound connection deletion is in progress.
   * DELETED: Outbound connection is dele
   */
  statusCode?: StatusCodeOutboundCrossClusterSearchConnectionStatus;
  /** Specifies verbose information for the outbound connection status. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundCrossClusterSearchConnectionStatusSchema: Schema<OutboundCrossClusterSearchConnectionStatus> =
  s.object<OutboundCrossClusterSearchConnectionStatus>(
    {
      statusCode: s.optional(s.lazy(() => statusCodeOutboundCrossClusterSearchConnectionStatusSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        statusCode: "StatusCode",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
