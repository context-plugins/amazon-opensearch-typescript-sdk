import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainInformationSchema, type DomainInformation } from "./domain-information.js";
import {
  inboundCrossClusterSearchConnectionStatusSchema,
  type InboundCrossClusterSearchConnectionStatus,
} from "./inbound-cross-cluster-search-connection-status.js";

export type InboundCrossClusterSearchConnection = {
  sourceDomainInfo?: DomainInformation;
  destinationDomainInfo?: DomainInformation;
  /** Specifies the connection id for the inbound cross-cluster search connection. */
  crossClusterSearchConnectionId?: string;
  connectionStatus?: InboundCrossClusterSearchConnectionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inboundCrossClusterSearchConnectionSchema: Schema<InboundCrossClusterSearchConnection> =
  s.object<InboundCrossClusterSearchConnection>(
    {
      sourceDomainInfo: s.optional(s.lazy(() => domainInformationSchema)),
      destinationDomainInfo: s.optional(s.lazy(() => domainInformationSchema)),
      crossClusterSearchConnectionId: s.optional(s.string()),
      connectionStatus: s.optional(s.lazy(() => inboundCrossClusterSearchConnectionStatusSchema)),
      _keysMap: {
        sourceDomainInfo: "SourceDomainInfo",
        destinationDomainInfo: "DestinationDomainInfo",
        crossClusterSearchConnectionId: "CrossClusterSearchConnectionId",
        connectionStatus: "ConnectionStatus",
      },
    },
    { additionalProperties: s.json() },
  );
