import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainInformationSchema, type DomainInformation } from "./domain-information.js";
import {
  outboundCrossClusterSearchConnectionStatusSchema,
  type OutboundCrossClusterSearchConnectionStatus,
} from "./outbound-cross-cluster-search-connection-status.js";

export type OutboundCrossClusterSearchConnection = {
  sourceDomainInfo?: DomainInformation;
  destinationDomainInfo?: DomainInformation;
  /** Specifies the connection id for the outbound cross-cluster search connection. */
  crossClusterSearchConnectionId?: string;
  /** Specifies the connection alias for the outbound cross-cluster search connection. */
  connectionAlias?: string;
  connectionStatus?: OutboundCrossClusterSearchConnectionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundCrossClusterSearchConnectionSchema: Schema<OutboundCrossClusterSearchConnection> =
  s.object<OutboundCrossClusterSearchConnection>(
    {
      sourceDomainInfo: s.optional(s.lazy(() => domainInformationSchema)),
      destinationDomainInfo: s.optional(s.lazy(() => domainInformationSchema)),
      crossClusterSearchConnectionId: s.optional(s.string()),
      connectionAlias: s.optional(s.string()),
      connectionStatus: s.optional(s.lazy(() => outboundCrossClusterSearchConnectionStatusSchema)),
      _keysMap: {
        sourceDomainInfo: "SourceDomainInfo",
        destinationDomainInfo: "DestinationDomainInfo",
        crossClusterSearchConnectionId: "CrossClusterSearchConnectionId",
        connectionAlias: "ConnectionAlias",
        connectionStatus: "ConnectionStatus",
      },
    },
    { additionalProperties: s.json() },
  );
