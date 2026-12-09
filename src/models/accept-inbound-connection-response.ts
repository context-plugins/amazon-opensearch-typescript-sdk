import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inboundConnectionSchema, type InboundConnection } from "./inbound-connection.js";

export type AcceptInboundConnectionResponse = {
  connection?: InboundConnection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptInboundConnectionResponseSchema: Schema<AcceptInboundConnectionResponse> =
  s.object<AcceptInboundConnectionResponse>(
    {
      connection: s.optional(s.lazy(() => inboundConnectionSchema)),
      _keysMap: {
        connection: "Connection",
      },
    },
    { additionalProperties: s.json() },
  );
