import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  outboundCrossClusterSearchConnectionSchema,
  type OutboundCrossClusterSearchConnection,
} from "./outbound-cross-cluster-search-connection.js";

export type DeleteOutboundCrossClusterSearchConnectionResponse = {
  crossClusterSearchConnection?: OutboundCrossClusterSearchConnection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteOutboundCrossClusterSearchConnectionResponseSchema: Schema<DeleteOutboundCrossClusterSearchConnectionResponse> =
  s.object<DeleteOutboundCrossClusterSearchConnectionResponse>(
    {
      crossClusterSearchConnection: s.optional(s.lazy(() => outboundCrossClusterSearchConnectionSchema)),
      _keysMap: {
        crossClusterSearchConnection: "CrossClusterSearchConnection",
      },
    },
    { additionalProperties: s.json() },
  );
