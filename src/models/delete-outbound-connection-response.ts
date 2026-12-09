import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outboundConnectionSchema, type OutboundConnection } from "./outbound-connection.js";

export type DeleteOutboundConnectionResponse = {
  connection?: OutboundConnection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteOutboundConnectionResponseSchema: Schema<DeleteOutboundConnectionResponse> =
  s.object<DeleteOutboundConnectionResponse>(
    {
      connection: s.optional(s.lazy(() => outboundConnectionSchema)),
      _keysMap: {
        connection: "Connection",
      },
    },
    { additionalProperties: s.json() },
  );
