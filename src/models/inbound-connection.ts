import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionModeSchema, type ConnectionMode } from "./connection-mode.js";
import {
  domainInformationContainerSchema,
  type DomainInformationContainer,
} from "./domain-information-container.js";
import { inboundConnectionStatusSchema, type InboundConnectionStatus } from "./inbound-connection-status.js";

export type InboundConnection = {
  localDomainInfo?: DomainInformationContainer;
  remoteDomainInfo?: DomainInformationContainer;
  /** The unique identifier of the connection. */
  connectionId?: string;
  connectionStatus?: InboundConnectionStatus;
  /** The connection mode. */
  connectionMode?: ConnectionMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inboundConnectionSchema: Schema<InboundConnection> = s.object<InboundConnection>(
  {
    localDomainInfo: s.optional(s.lazy(() => domainInformationContainerSchema)),
    remoteDomainInfo: s.optional(s.lazy(() => domainInformationContainerSchema)),
    connectionId: s.optional(s.string()),
    connectionStatus: s.optional(s.lazy(() => inboundConnectionStatusSchema)),
    connectionMode: s.optional(s.lazy(() => connectionModeSchema)),
    _keysMap: {
      localDomainInfo: "LocalDomainInfo",
      remoteDomainInfo: "RemoteDomainInfo",
      connectionId: "ConnectionId",
      connectionStatus: "ConnectionStatus",
      connectionMode: "ConnectionMode",
    },
  },
  { additionalProperties: s.json() },
);
