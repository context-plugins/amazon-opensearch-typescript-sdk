import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCodeInboundConnectionStatusSchema,
  type StatusCodeInboundConnectionStatus,
} from "./status-code-inbound-connection-status.js";

export type InboundConnectionStatus = {
  /**
   * The status code for the connection. Can be one of the following: PENDING_ACCEPTANCE - Inbound
   * connection is not yet accepted by the remote domain owner. APPROVED: Inbound connection is
   * pending acceptance by the remote domain owner. PROVISIONING: Inbound connection is being
   * provisioned. ACTIVE: Inbound connection is active and ready to use. REJECTING: Inbound
   * connection rejection is in process. REJECTED: Inbound connection is rejected. DELETING: Inbound
   * connection deletion is in progress. DELETED: Inbound connection is deleted and can no longer be
   * used.
   */
  statusCode?: StatusCodeInboundConnectionStatus;
  /** Information about the connection. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inboundConnectionStatusSchema: Schema<InboundConnectionStatus> =
  s.object<InboundConnectionStatus>(
    {
      statusCode: s.optional(s.lazy(() => statusCodeInboundConnectionStatusSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        statusCode: "StatusCode",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
