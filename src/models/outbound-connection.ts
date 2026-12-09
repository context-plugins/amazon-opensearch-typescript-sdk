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

export type OutboundConnection = {
  localDomainInfo?: DomainInformationContainer;
  remoteDomainInfo?: DomainInformationContainer;
  /** Unique identifier of the connection. */
  connectionId?: string;
  /** Name of the connection. */
  connectionAlias?: string;
  connectionStatus?: OutboundConnectionStatus;
  /** The connection mode. */
  connectionMode?: ConnectionMode;
  connectionProperties?: ConnectionProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundConnectionSchema: Schema<OutboundConnection> = s.object<OutboundConnection>(
  {
    localDomainInfo: s.optional(s.lazy(() => domainInformationContainerSchema)),
    remoteDomainInfo: s.optional(s.lazy(() => domainInformationContainerSchema)),
    connectionId: s.optional(s.string()),
    connectionAlias: s.optional(s.string()),
    connectionStatus: s.optional(s.lazy(() => outboundConnectionStatusSchema)),
    connectionMode: s.optional(s.lazy(() => connectionModeSchema)),
    connectionProperties: s.optional(s.lazy(() => connectionPropertiesSchema)),
    _keysMap: {
      localDomainInfo: "LocalDomainInfo",
      remoteDomainInfo: "RemoteDomainInfo",
      connectionId: "ConnectionId",
      connectionAlias: "ConnectionAlias",
      connectionStatus: "ConnectionStatus",
      connectionMode: "ConnectionMode",
      connectionProperties: "ConnectionProperties",
    },
  },
  { additionalProperties: s.json() },
);
