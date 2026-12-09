import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inboundConnectionSchema, type InboundConnection } from "./inbound-connection.js";

export type DeleteInboundConnectionResponse = {
  connection?: InboundConnection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInboundConnectionResponseSchema: Schema<DeleteInboundConnectionResponse> =
  s.object<DeleteInboundConnectionResponse>(
    {
      connection: s.optional(s.lazy(() => inboundConnectionSchema)),
      _keysMap: {
        connection: "Connection",
      },
    },
    { additionalProperties: s.json() },
  );
