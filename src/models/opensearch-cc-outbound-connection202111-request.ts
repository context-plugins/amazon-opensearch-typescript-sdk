import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionModeSchema, type ConnectionMode } from "./connection-mode.js";
import { connectionPropertiesSchema, type ConnectionProperties } from "./connection-properties.js";
import {
  domainInformationContainerSchema,
  type DomainInformationContainer,
} from "./domain-information-container.js";

export type OpensearchCcOutboundConnection202111Request = {
  localDomainInfo: DomainInformationContainer;
  remoteDomainInfo: DomainInformationContainer;
  /** Name of the connection. */
  connectionAlias: string;
  /** The connection mode. */
  connectionMode?: ConnectionMode;
  connectionProperties?: ConnectionProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchCcOutboundConnection202111RequestSchema: Schema<OpensearchCcOutboundConnection202111Request> =
  s.object<OpensearchCcOutboundConnection202111Request>(
    {
      localDomainInfo: domainInformationContainerSchema,
      remoteDomainInfo: domainInformationContainerSchema,
      connectionAlias: s.string(),
      connectionMode: s.optional(s.lazy(() => connectionModeSchema)),
      connectionProperties: s.optional(s.lazy(() => connectionPropertiesSchema)),
      _keysMap: {
        localDomainInfo: "LocalDomainInfo",
        remoteDomainInfo: "RemoteDomainInfo",
        connectionAlias: "ConnectionAlias",
        connectionMode: "ConnectionMode",
        connectionProperties: "ConnectionProperties",
      },
    },
    { additionalProperties: s.json() },
  );
