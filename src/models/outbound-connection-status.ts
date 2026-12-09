import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCodeAmazonOpenSearchServiceOpenSearchApiSchema,
  type StatusCodeAmazonOpenSearchServiceOpenSearchApi,
} from "./status-code-amazon-open-search-service-open-search-api.js";

export type OutboundConnectionStatus = {
  /**
   * The status code for the outbound connection. Can be one of the following: VALIDATING - The
   * outbound connection request is being validated. VALIDATION_FAILED - Validation failed for the
   * connection request. PENDING_ACCEPTANCE: Outbound connection request is validated and is not yet
   * accepted by the remote domain owner. APPROVED - Outbound connection has been approved by the
   * remote domain owner for getting provisioned. PROVISIONING - Outbound connection request is in
   * process. ACTIVE - Outbound connection is active and ready to use. REJECTING - Outbound
   * connection rejection by remote domain owner i
   */
  statusCode?: StatusCodeAmazonOpenSearchServiceOpenSearchApi;
  /** Verbose information for the outbound connection. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundConnectionStatusSchema: Schema<OutboundConnectionStatus> =
  s.object<OutboundConnectionStatus>(
    {
      statusCode: s.optional(s.lazy(() => statusCodeAmazonOpenSearchServiceOpenSearchApiSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        statusCode: "StatusCode",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
