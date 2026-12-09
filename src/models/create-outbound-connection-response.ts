import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionModeSchema, type ConnectionMode } from "./connection-mode.js";
import { connectionPropertiesSchema, type ConnectionProperties } from "./connection-properties.js";
import {
  domainInformationContainerSchema,
  type DomainInformationContainer,
} from "./domain-information-container.js";
import {
  outboundConnectionStatusSchema,
  type OutboundConnectionStatus,
} from "./outbound-connection-status.js";

export type CreateOutboundConnectionResponse = {
  localDomainInfo?: DomainInformationContainer;
  remoteDomainInfo?: DomainInformationContainer;
  /** Name of the connection. */
  connectionAlias?: string;
  connectionStatus?: OutboundConnectionStatus;
  /**
   * The unique identifier for the created outbound connection, which is used for subsequent
   * operations on the connection.
   */
  connectionId?: string;
  /** The connection mode. */
  connectionMode?: ConnectionMode;
  connectionProperties?: ConnectionProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createOutboundConnectionResponseSchema: Schema<CreateOutboundConnectionResponse> =
  s.object<CreateOutboundConnectionResponse>(
    {
      localDomainInfo: s.optional(s.lazy(() => domainInformationContainerSchema)),
      remoteDomainInfo: s.optional(s.lazy(() => domainInformationContainerSchema)),
      connectionAlias: s.optional(s.string()),
      connectionStatus: s.optional(s.lazy(() => outboundConnectionStatusSchema)),
      connectionId: s.optional(s.string()),
      connectionMode: s.optional(s.lazy(() => connectionModeSchema)),
      connectionProperties: s.optional(s.lazy(() => connectionPropertiesSchema)),
      _keysMap: {
        localDomainInfo: "LocalDomainInfo",
        remoteDomainInfo: "RemoteDomainInfo",
        connectionAlias: "ConnectionAlias",
        connectionStatus: "ConnectionStatus",
        connectionId: "ConnectionId",
        connectionMode: "ConnectionMode",
        connectionProperties: "ConnectionProperties",
      },
    },
    { additionalProperties: s.json() },
  );
