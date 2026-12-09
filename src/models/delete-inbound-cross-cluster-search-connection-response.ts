import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inboundCrossClusterSearchConnectionSchema,
  type InboundCrossClusterSearchConnection,
} from "./inbound-cross-cluster-search-connection.js";

export type DeleteInboundCrossClusterSearchConnectionResponse = {
  crossClusterSearchConnection?: InboundCrossClusterSearchConnection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInboundCrossClusterSearchConnectionResponseSchema: Schema<DeleteInboundCrossClusterSearchConnectionResponse> =
  s.object<DeleteInboundCrossClusterSearchConnectionResponse>(
    {
      crossClusterSearchConnection: s.optional(s.lazy(() => inboundCrossClusterSearchConnectionSchema)),
      _keysMap: {
        crossClusterSearchConnection: "CrossClusterSearchConnection",
      },
    },
    { additionalProperties: s.json() },
  );
