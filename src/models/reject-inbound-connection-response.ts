import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inboundConnectionSchema, type InboundConnection } from "./inbound-connection.js";

export type RejectInboundConnectionResponse = {
  connection?: InboundConnection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectInboundConnectionResponseSchema: Schema<RejectInboundConnectionResponse> =
  s.object<RejectInboundConnectionResponse>(
    {
      connection: s.optional(s.lazy(() => inboundConnectionSchema)),
      _keysMap: {
        connection: "Connection",
      },
    },
    { additionalProperties: s.json() },
  );
