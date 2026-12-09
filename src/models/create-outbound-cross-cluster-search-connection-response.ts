import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainInformationSchema, type DomainInformation } from "./domain-information.js";
import {
  outboundCrossClusterSearchConnectionStatusSchema,
  type OutboundCrossClusterSearchConnectionStatus,
} from "./outbound-cross-cluster-search-connection-status.js";

export type CreateOutboundCrossClusterSearchConnectionResponse = {
  sourceDomainInfo?: DomainInformation;
  destinationDomainInfo?: DomainInformation;
  /** Specifies the connection alias provided during the create connection request. */
  connectionAlias?: string;
  connectionStatus?: OutboundCrossClusterSearchConnectionStatus;
  /**
   * Unique id for the created outbound connection, which is used for subsequent operations on
   * connection.
   */
  crossClusterSearchConnectionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createOutboundCrossClusterSearchConnectionResponseSchema: Schema<CreateOutboundCrossClusterSearchConnectionResponse> =
  s.object<CreateOutboundCrossClusterSearchConnectionResponse>(
    {
      sourceDomainInfo: s.optional(s.lazy(() => domainInformationSchema)),
      destinationDomainInfo: s.optional(s.lazy(() => domainInformationSchema)),
      connectionAlias: s.optional(s.string()),
      connectionStatus: s.optional(s.lazy(() => outboundCrossClusterSearchConnectionStatusSchema)),
      crossClusterSearchConnectionId: s.optional(s.string()),
      _keysMap: {
        sourceDomainInfo: "SourceDomainInfo",
        destinationDomainInfo: "DestinationDomainInfo",
        connectionAlias: "ConnectionAlias",
        connectionStatus: "ConnectionStatus",
        crossClusterSearchConnectionId: "CrossClusterSearchConnectionId",
      },
    },
    { additionalProperties: s.json() },
  );
