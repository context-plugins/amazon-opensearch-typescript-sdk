import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCodeInboundCrossClusterSearchConnectionStatusSchema,
  type StatusCodeInboundCrossClusterSearchConnectionStatus,
} from "./status-code-inbound-cross-cluster-search-connection-status.js";

export type InboundCrossClusterSearchConnectionStatusAmazonOpenSearchServiceOperationsApi = {
  /**
   * The state code for inbound connection. This can be one of the following: PENDING_ACCEPTANCE:
   * Inbound connection is not yet accepted by destination domain owner. APPROVED: Inbound
   * connection is pending acceptance by destination domain owner. REJECTING: Inbound connection
   * rejection is in process. REJECTED: Inbound connection is rejected. DELETING: Inbound connection
   * deletion is in progress. DELETED: Inbound connection is deleted and cannot be used further.
   */
  statusCode?: StatusCodeInboundCrossClusterSearchConnectionStatus;
  /** Specifies verbose information for the inbound connection status. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inboundCrossClusterSearchConnectionStatusAmazonOpenSearchServiceOperationsApiSchema: Schema<InboundCrossClusterSearchConnectionStatusAmazonOpenSearchServiceOperationsApi> =
  s.object<InboundCrossClusterSearchConnectionStatusAmazonOpenSearchServiceOperationsApi>(
    {
      statusCode: s.optional(s.lazy(() => statusCodeInboundCrossClusterSearchConnectionStatusSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        statusCode: "StatusCode",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
